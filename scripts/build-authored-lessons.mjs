#!/usr/bin/env node
/**
 * Turns the hand-authored lesson sources in content/authored/*.mjs into lesson files
 * in content/lessons/ (the same format `npm run draft:lessons` produces), validates
 * them, and rebuilds content/lessons/index.json.
 *
 * Each source module exports `default` = an array of:
 *   { query, intro, rule, sections: [defs, notes, takeaways, practice], related: [3],
 *     quiz: [[question, [4 options], correctIndex, explanation, difficulty], ×3] }
 *
 * Lessons a teacher has already approved are never overwritten.
 * Usage: npm run lessons:build
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const AUTHORED_DIR = path.join(ROOT, 'content', 'authored');
const LESSON_DIR = path.join(ROOT, 'content', 'lessons');
const SECTION_TITLES = [
  '1. Core Definitions & Key Vocabulary',
  '2. Detailed Lesson Notes & Worked Examples',
  '3. Key Revision Takeaways',
  '4. Practice Exercises & Solutions',
];

const normalizeKey = (q) => q.trim().toLowerCase().replace(/\s+/g, ' ');
const slugify = (q) => normalizeKey(q).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function loadCurriculum() {
  const source = fs.readFileSync(path.join(ROOT, 'app/system/curriculum.ts'), 'utf8').replace(/^import [^\n]*\n/gm, '');
  const tmp = path.join(os.tmpdir(), `thinkbox-curriculum-${process.pid}.ts`);
  fs.writeFileSync(tmp, source);
  try {
    return (await import(pathToFileURL(tmp).href)).ACADEMIC_CURRICULUM;
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

function validate(src) {
  const problems = [];
  if (!/^Lesson Objectives:/.test(src.intro)) problems.push('intro must start with "Lesson Objectives:"');
  if (!src.rule) problems.push('missing key rule');
  if (!Array.isArray(src.sections) || src.sections.length !== 4) problems.push('needs 4 sections');
  else src.sections.forEach((s, i) => { if (!s || s.length < 120) problems.push(`section ${i + 1} too short`); });
  if (!Array.isArray(src.related) || src.related.length !== 3) problems.push('needs 3 related topics');
  if (!Array.isArray(src.quiz) || src.quiz.length !== 3) problems.push('needs 3 quiz questions');
  else src.quiz.forEach(([q, options, answer, why, level], i) => {
    if (!q || !why) problems.push(`quiz ${i + 1} missing question/explanation`);
    if (!Array.isArray(options) || options.length !== 4) problems.push(`quiz ${i + 1} needs 4 options`);
    if (!Number.isInteger(answer) || answer < 0 || answer > 3) problems.push(`quiz ${i + 1} bad answer index`);
    if (new Set(options.map((o) => String(o).toLowerCase().trim())).size !== 4) problems.push(`quiz ${i + 1} duplicate options`);
    if (!['easy', 'medium', 'hard'].includes(level)) problems.push(`quiz ${i + 1} bad difficulty`);
  });
  return problems;
}

async function main() {
  const curriculum = await loadCurriculum();
  const byKey = new Map();
  for (const grade of curriculum) for (const subject of grade.subjects) for (const lesson of subject.lessons) {
    byKey.set(normalizeKey(lesson.query), { grade, subject, lesson });
  }

  fs.mkdirSync(LESSON_DIR, { recursive: true });
  const files = fs.existsSync(AUTHORED_DIR) ? fs.readdirSync(AUTHORED_DIR).filter((f) => f.endsWith('.mjs')).sort() : [];
  let written = 0;
  let skipped = 0;
  let failed = 0;

  for (const file of files) {
    const lessons = (await import(pathToFileURL(path.join(AUTHORED_DIR, file)).href)).default;
    for (const src of lessons) {
      const key = normalizeKey(src.query);
      const meta = byKey.get(key);
      if (!meta) { console.log(`✗ ${file}: "${src.query}" is not in the curriculum`); failed++; continue; }
      const problems = validate(src);
      if (problems.length) { console.log(`✗ ${src.query}: ${problems.join('; ')}`); failed++; continue; }

      const outFile = path.join(LESSON_DIR, `${slugify(src.query)}.json`);
      if (fs.existsSync(outFile) && JSON.parse(fs.readFileSync(outFile, 'utf8')).status === 'approved') { skipped++; continue; }

      const shortGrade = meta.grade.label.replace(/^Grade \d+ \((.*)\)$/, '$1');
      const entry = {
        key,
        query: src.query,
        grade: meta.grade.grade,
        subject: meta.subject.name,
        lessonTitle: meta.lesson.title,
        status: 'draft',
        model: 'authored (Claude)',
        draftedAt: new Date().toISOString(),
        checks: { structure: [], quiz: [] },
        lesson: {
          title: `${meta.lesson.title} (${shortGrade} ${meta.subject.name})`,
          category: meta.subject.name,
          gradeLabel: meta.grade.label,
          isCurriculumNote: true,
          intro: src.intro,
          funFact: `📌 Key Memory Rule: ${src.rule}`,
          sections: src.sections.map((content, i) => ({ subtitle: SECTION_TITLES[i], content: content.trim() })),
          relatedTopics: src.related,
          quiz: src.quiz.map(([question, options, correctAnswer, explanation, difficulty]) => ({ question, options, correctAnswer, explanation, difficulty })),
          reviewStatus: 'review',
        },
      };
      fs.writeFileSync(outFile, JSON.stringify(entry, null, 2) + '\n');
      written++;
    }
  }

  // Rebuild the index the app bundles (approved + draft, never rejected).
  const index = {};
  for (const f of fs.readdirSync(LESSON_DIR)) {
    if (!f.endsWith('.json') || f === 'index.json') continue;
    const e = JSON.parse(fs.readFileSync(path.join(LESSON_DIR, f), 'utf8'));
    if (e.status !== 'rejected') index[e.key] = { status: e.status, lesson: e.lesson };
  }
  fs.writeFileSync(path.join(LESSON_DIR, 'index.json'), JSON.stringify(index, null, 2) + '\n');

  const missing = [...byKey.keys()].filter((k) => !index[k]);
  console.log(`Built ${written} lesson(s), kept ${skipped} approved, ${failed} failed. Index: ${Object.keys(index).length}.`);
  console.log(`Curriculum lessons without a drafted/authored file: ${missing.length} (14 of these have built-in notes).`);
  if (failed) process.exitCode = 1;
}

main().catch((e) => { console.error(e); process.exit(1); });
