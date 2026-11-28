#!/usr/bin/env node
/**
 * Builds hand-authored encyclopedia articles (content/authored-articles/*.mjs) into
 * content/articles/<slug>.json — the same saved-article format the app serves instantly
 * from /api/system/generate. Existing AI-generated files for other topics are untouched.
 * Usage: npm run articles:build
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'content', 'authored-articles');
const OUT_DIR = path.join(ROOT, 'content', 'articles');
const slug = (t) => t.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 120);

const problems = (a) => {
  const p = [];
  if (!a.topic || !a.intro || !a.funFact) p.push('missing topic/intro/funFact');
  if (!Array.isArray(a.sections) || a.sections.length < 3) p.push('needs at least 3 sections');
  if (!Array.isArray(a.quiz) || a.quiz.length !== 3) p.push('needs 3 quiz questions');
  else a.quiz.forEach(([q, o, c, e, d], i) => {
    if (!q || !e || o?.length !== 4 || !Number.isInteger(c) || c < 0 || c > 3 || !['easy', 'medium', 'hard'].includes(d)) p.push(`quiz ${i + 1} invalid`);
  });
  return p;
};

fs.mkdirSync(OUT_DIR, { recursive: true });
let built = 0;
let failed = 0;
for (const file of fs.readdirSync(SRC_DIR).filter((f) => f.endsWith('.mjs'))) {
  const articles = (await import(pathToFileURL(path.join(SRC_DIR, file)).href)).default;
  for (const a of articles) {
    const issues = problems(a);
    if (issues.length) { console.log(`✗ ${a.topic}: ${issues.join('; ')}`); failed++; continue; }
    const article = {
      title: a.topic,
      category: a.category,
      intro: a.intro,
      funFact: a.funFact,
      sections: a.sections.map(([subtitle, content]) => ({ subtitle, content })),
      relatedTopics: a.related,
      quiz: a.quiz.map(([question, options, correctAnswer, explanation, difficulty]) => ({ question, options, correctAnswer, explanation, difficulty })),
    };
    const entry = { topic: a.topic, sourceName: 'Wikipedia', imageSeed: a.imageSeed || a.topic, text: JSON.stringify(article), savedAt: new Date().toISOString(), authored: true };
    fs.writeFileSync(path.join(OUT_DIR, `${slug(a.topic)}.json`), JSON.stringify(entry, null, 2) + '\n');
    built++;
  }
}
console.log(`Built ${built} article(s), ${failed} failed.`);
if (failed) process.exitCode = 1;
