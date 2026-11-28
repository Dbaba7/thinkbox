#!/usr/bin/env node
/**
 * Drafts ThinkBox school lesson notes with Gemini for every curriculum lesson that
 * still falls back to the generic template. Drafts are saved for TEACHER REVIEW:
 *
 *   content/lessons/<slug>.json   one file per lesson  { status: 'draft' | 'approved' | 'rejected', ... }
 *   content/lessons/index.json    what the app reads (approved + draft, never rejected)
 *
 * Each draft gets an independent second pass that answers the quiz "cold"; any
 * disagreement is recorded in `checks` so a reviewer looks at it first.
 *
 * Usage:
 *   npm run draft:lessons                      draft all missing lessons (resumable)
 *   npm run draft:lessons -- --limit 5         only the next 5
 *   npm run draft:lessons -- --only "primary 4"   lessons whose query contains this text
 *   npm run draft:lessons -- --force           redraft even if a draft exists (never touches approved)
 *   npm run draft:lessons -- --index-only      just rebuild content/lessons/index.json
 *
 * Needs GEMINI_API_KEY in .env.local (optional GEMINI_MODEL, default gemini-3.8-flash).
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { GoogleGenAI, Type } from '@google/genai';

const ROOT = process.cwd();
const LESSON_DIR = path.join(ROOT, 'content', 'lessons');
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
const TEMPLATE_SUFFIX = '— Academic Lesson Notes';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

const normalizeKey = (q) => q.trim().toLowerCase().replace(/\s+/g, ' ');
const slugify = (q) => normalizeKey(q).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Loads a TypeScript data module (type-only imports removed; Node strips the types). */
async function loadTsModule(relativePath) {
  const source = fs
    .readFileSync(path.join(ROOT, relativePath), 'utf8')
    .replace(/^import (\w+) from '[^']+\.json';\n/gm, 'const $1 = {};\n') // JSON data → empty stub
    .replace(/^import [^\n]*\n/gm, ''); // type-only imports
  const tmp = path.join(os.tmpdir(), `thinkbox-${path.basename(relativePath, '.ts')}-${process.pid}.ts`);
  fs.writeFileSync(tmp, source);
  try {
    return await import(pathToFileURL(tmp).href);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

export function rebuildLessonIndex() {
  fs.mkdirSync(LESSON_DIR, { recursive: true });
  const index = {};
  for (const file of fs.readdirSync(LESSON_DIR)) {
    if (!file.endsWith('.json') || file === 'index.json') continue;
    const entry = JSON.parse(fs.readFileSync(path.join(LESSON_DIR, file), 'utf8'));
    if (entry.status === 'rejected') continue;
    index[entry.key] = { status: entry.status, lesson: entry.lesson };
  }
  fs.writeFileSync(path.join(LESSON_DIR, 'index.json'), JSON.stringify(index, null, 2) + '\n');
  return Object.keys(index).length;
}

// ── Prompt ────────────────────────────────────────────────────────────────────
const AUDIENCE = {
  'Lower Basic': 'Primary 3 learners (about 8 years old). Very short sentences, everyday Nigerian examples (naira, market, farm, school), no jargon without explaining it.',
  'Middle Basic': 'Primary 4–6 learners (9–11 years old). Clear simple sentences, local Nigerian examples, build up step by step.',
  'Upper Basic': 'Junior Secondary (JSS 1–3, 11–14 years old). Precise definitions, worked examples, BECE-style practice.',
  'Senior Secondary': 'Senior Secondary (SS 1–3, 14–17 years old). Exam-ready notes for WAEC/NECO: correct formulas, units, step-by-step working.',
};

const SECTION_TITLES = [
  '1. Core Definitions & Key Vocabulary',
  '2. Detailed Lesson Notes & Worked Examples',
  '3. Key Revision Takeaways',
  '4. Practice Exercises & Solutions',
];

function buildPrompt({ grade, subject, lesson, example }) {
  return `You are an experienced Nigerian classroom teacher writing lesson notes for ThinkBox, a learning app.
Follow the Nigerian NERDC Basic Education / Senior Secondary curriculum.

LESSON
- Class: ${grade.label} (${grade.stage})
- Subject: ${subject.name}
- Lesson: ${lesson.title}
- Scope: ${lesson.description}
- Audience: ${AUDIENCE[grade.stage] || 'School learners.'}

WRITE (JSON only):
- title: "${lesson.title} (${grade.label.replace(/^Grade \d+ \((.*)\)$/, '$1')} ${subject.name})"
- intro: starts with "Lesson Objectives: At the end of this lesson, you will be able to ..." (2–4 measurable objectives).
- funFact: starts with "📌 Key Memory Rule:" — the one rule, formula or idea to remember.
- sections: exactly 4, with these subtitles in this order: ${SECTION_TITLES.map((s) => `"${s}"`).join(', ')}.
  Use "• " bullets and line breaks (\\n). Section 2 must contain at least 2 fully worked examples.
  Section 4 must contain 3 practice questions, each followed by "Solution:" with full working.
- relatedTopics: 3 short titles of neighbouring lessons in the same subject.
- quiz: exactly 3 multiple-choice questions, each with exactly 4 options, "correctAnswer" as the 0-based index,
  a one-sentence "explanation", and "difficulty" (easy|medium|hard). Exactly one option must be correct.

RULES
- Every fact, number and calculation must be correct. Double-check arithmetic.
- Age-appropriate, inclusive, no brand names, no unsafe content.
- Plain text only inside strings (no markdown headings, no HTML).

STYLE EXAMPLE (a real ThinkBox lesson, for format and tone only — do not copy its content):
${JSON.stringify(example)}`;
}

const LESSON_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    intro: { type: Type.STRING },
    funFact: { type: Type.STRING },
    sections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: { subtitle: { type: Type.STRING }, content: { type: Type.STRING } },
        required: ['subtitle', 'content'],
      },
    },
    relatedTopics: { type: Type.ARRAY, items: { type: Type.STRING } },
    quiz: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING } },
          correctAnswer: { type: Type.INTEGER },
          explanation: { type: Type.STRING },
          difficulty: { type: Type.STRING, enum: ['easy', 'medium', 'hard'] },
        },
        required: ['question', 'options', 'correctAnswer', 'explanation', 'difficulty'],
      },
    },
  },
  required: ['title', 'intro', 'funFact', 'sections', 'relatedTopics', 'quiz'],
};

function validate(draft) {
  const problems = [];
  if (!/^Lesson Objectives:/i.test(draft.intro || '')) problems.push('intro does not start with "Lesson Objectives:"');
  if (!Array.isArray(draft.sections) || draft.sections.length !== 4) problems.push('needs exactly 4 sections');
  else draft.sections.forEach((s, i) => { if ((s.content || '').length < 120) problems.push(`section ${i + 1} is too short`); });
  if (!Array.isArray(draft.quiz) || draft.quiz.length !== 3) problems.push('needs exactly 3 quiz questions');
  else draft.quiz.forEach((q, i) => {
    if (!Array.isArray(q.options) || q.options.length !== 4) problems.push(`quiz ${i + 1} needs 4 options`);
    if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer > 3) problems.push(`quiz ${i + 1} has an invalid answer index`);
    if (new Set((q.options || []).map((o) => String(o).trim().toLowerCase())).size !== (q.options || []).length) problems.push(`quiz ${i + 1} has duplicate options`);
  });
  return problems;
}

async function withRetry(fn, label) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      return await fn();
    } catch (error) {
      const message = String(error?.message || error);
      const wait = /429|RESOURCE_EXHAUSTED|quota|rate/i.test(message) ? 30000 * attempt : 5000 * attempt;
      if (attempt === 4) throw error;
      console.warn(`  ${label}: attempt ${attempt} failed (${message.slice(0, 120)}). Retrying in ${wait / 1000}s…`);
      await sleep(wait);
    }
  }
}

async function draftLesson(ai, ctx) {
  const response = await withRetry(
    () => ai.models.generateContent({
      model: MODEL,
      contents: buildPrompt(ctx),
      config: { responseMimeType: 'application/json', responseSchema: LESSON_SCHEMA, temperature: 0.4 },
    }),
    'draft'
  );
  return JSON.parse(response.text);
}

/** Independent check: answer the quiz without seeing the key. */
async function crossCheckQuiz(ai, draft) {
  const questions = draft.quiz.map((q, i) => `Q${i + 1}. ${q.question}\n${q.options.map((o, j) => `  ${j}) ${o}`).join('\n')}`).join('\n\n');
  const response = await withRetry(
    () => ai.models.generateContent({
      model: MODEL,
      contents: `Answer each multiple-choice question. Work carefully. Return the 0-based index of the single correct option for each.\n\n${questions}`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: { type: Type.OBJECT, properties: { answers: { type: Type.ARRAY, items: { type: Type.INTEGER } } }, required: ['answers'] },
        temperature: 0,
      },
    }),
    'check'
  );
  const { answers } = JSON.parse(response.text);
  return draft.quiz
    .map((q, i) => (answers[i] === q.correctAnswer ? null : `Quiz ${i + 1}: key says option ${q.correctAnswer} ("${q.options[q.correctAnswer]}"), independent check chose ${answers[i]} ("${q.options[answers[i]] ?? '?'}")`))
    .filter(Boolean);
}

// ── Main ──────────────────────────────────────────────────────────────────────
async function main() {
  fs.mkdirSync(LESSON_DIR, { recursive: true });
  if (flag('--index-only')) {
    console.log(`Index rebuilt: ${rebuildLessonIndex()} lessons.`);
    return;
  }
  if (!process.env.GEMINI_API_KEY) {
    console.error('GEMINI_API_KEY is missing. Add it to .env.local.');
    process.exit(1);
  }

  const { ACADEMIC_CURRICULUM } = await loadTsModule('app/system/curriculum.ts');
  const notes = await loadTsModule('app/system/services/curriculumNotes.ts');
  const curated = notes.CURRICULUM_NOTES_MAP;
  const example = curated['primary 3 mathematics place value'];

  const only = option('--only')?.toLowerCase();
  const limit = Number(option('--limit')) || Infinity;
  const force = flag('--force');

  const todo = [];
  for (const grade of ACADEMIC_CURRICULUM) {
    for (const subject of grade.subjects) {
      for (const lesson of subject.lessons) {
        const key = normalizeKey(lesson.query);
        const existing = notes.getDynamicCurriculumNote(lesson.query);
        const isCurated = existing && !existing.title.endsWith(TEMPLATE_SUFFIX) && curated[key];
        if (isCurated || (existing && !existing.title.endsWith(TEMPLATE_SUFFIX))) continue; // already has real notes
        if (only && !key.includes(only)) continue;
        const file = path.join(LESSON_DIR, `${slugify(lesson.query)}.json`);
        if (fs.existsSync(file)) {
          const saved = JSON.parse(fs.readFileSync(file, 'utf8'));
          if (saved.status === 'approved' || !force) continue;
        }
        todo.push({ grade, subject, lesson, key, file });
      }
    }
  }

  const batch = todo.slice(0, limit);
  console.log(`${todo.length} lesson(s) need drafting; drafting ${batch.length} with ${MODEL}.`);
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  let done = 0;
  let flagged = 0;

  const draftOne = async (ctx, n) => {
    const prefix = `[${n}/${batch.length}] ${ctx.grade.label} · ${ctx.subject.name} · ${ctx.lesson.title}`;
    const started = Date.now();
    try {
      const draft = await draftLesson(ai, { ...ctx, example });
      const problems = validate(draft);
      const quizIssues = problems.length ? [] : await crossCheckQuiz(ai, draft);
      const lesson = {
        title: draft.title,
        category: ctx.subject.name,
        gradeLabel: ctx.grade.label,
        isCurriculumNote: true,
        intro: draft.intro,
        funFact: draft.funFact,
        sections: draft.sections.map((s, i) => ({ subtitle: SECTION_TITLES[i] || s.subtitle, content: s.content })),
        relatedTopics: draft.relatedTopics.slice(0, 3),
        quiz: draft.quiz.map((q) => ({ question: q.question, options: q.options, correctAnswer: q.correctAnswer, explanation: q.explanation, difficulty: q.difficulty })),
        reviewStatus: 'review',
      };
      const entry = {
        key: ctx.key,
        query: ctx.lesson.query,
        grade: ctx.grade.grade,
        subject: ctx.subject.name,
        lessonTitle: ctx.lesson.title,
        status: 'draft',
        model: MODEL,
        draftedAt: new Date().toISOString(),
        checks: { structure: problems, quiz: quizIssues },
        lesson,
      };
      fs.writeFileSync(ctx.file, JSON.stringify(entry, null, 2) + '\n');
      const issues = problems.length + quizIssues.length;
      if (issues) flagged++;
      const secs = Math.round((Date.now() - started) / 1000);
      console.log(`${prefix}: ${issues ? `drafted, ${issues} issue(s) flagged for review` : 'drafted, checks passed'} (${secs}s)`);
    } catch (error) {
      console.log(`${prefix}: FAILED ${String(error?.message || error).slice(0, 160)}`);
    }
    done++;
    rebuildLessonIndex();
  };

  // Draft several lessons at once (network latency dominates, not CPU).
  const concurrency = Math.max(1, Number(option('--concurrency')) || 6);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(concurrency, batch.length) }, async () => {
      while (next < batch.length) {
        const i = next++;
        await draftOne(batch[i], i + 1);
      }
    })
  );

  console.log(`\nDone. ${done} processed, ${flagged} flagged. Index: ${rebuildLessonIndex()} lesson(s).`);
  console.log('Review them at http://localhost:3000/admin/lessons (npm run dev).');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
