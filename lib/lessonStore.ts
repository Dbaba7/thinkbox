import fs from 'node:fs';
import path from 'node:path';
import type { Article } from '@/app/system/types';

/**
 * File-based store for drafted lesson notes (content/lessons/*.json).
 * Written by `npm run draft:lessons` and the /admin/lessons review page.
 */

export type LessonStatus = 'draft' | 'approved' | 'rejected';

export interface LessonEntry {
  key: string;
  query: string;
  grade: number;
  subject: string;
  lessonTitle: string;
  status: LessonStatus;
  model?: string;
  draftedAt?: string;
  reviewedAt?: string;
  reviewNote?: string;
  checks?: { structure: string[]; quiz: string[] };
  lesson: Article;
}

const LESSON_DIR = path.join(process.cwd(), 'content', 'lessons');
const slugify = (query: string) =>
  query.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function listLessons(): LessonEntry[] {
  if (!fs.existsSync(LESSON_DIR)) return [];
  return fs
    .readdirSync(LESSON_DIR)
    .filter((file) => file.endsWith('.json') && file !== 'index.json')
    .map((file) => JSON.parse(fs.readFileSync(path.join(LESSON_DIR, file), 'utf8')) as LessonEntry)
    .sort((a, b) => a.grade - b.grade || a.subject.localeCompare(b.subject) || a.lessonTitle.localeCompare(b.lessonTitle));
}

export function getLesson(key: string): LessonEntry | null {
  return listLessons().find((entry) => entry.key === key) || null;
}

export function saveLesson(entry: LessonEntry) {
  fs.mkdirSync(LESSON_DIR, { recursive: true });
  fs.writeFileSync(path.join(LESSON_DIR, `${slugify(entry.query)}.json`), JSON.stringify(entry, null, 2) + '\n');
  rebuildIndex();
}

/** content/lessons/index.json is what the app bundles: approved + draft, never rejected. */
export function rebuildIndex() {
  const index: Record<string, { status: LessonStatus; lesson: Article }> = {};
  for (const entry of listLessons()) {
    if (entry.status === 'rejected') continue;
    index[entry.key] = { status: entry.status, lesson: entry.lesson };
  }
  fs.writeFileSync(path.join(LESSON_DIR, 'index.json'), JSON.stringify(index, null, 2) + '\n');
}

/** Returns a list of problems; empty means the lesson is structurally sound. */
export function validateLesson(lesson: Article): string[] {
  const problems: string[] = [];
  if (!lesson.title?.trim()) problems.push('Title is empty.');
  if (!lesson.intro?.trim()) problems.push('Lesson objectives are empty.');
  if (!Array.isArray(lesson.sections) || lesson.sections.length === 0) problems.push('The lesson needs at least one section.');
  lesson.sections?.forEach((section, i) => {
    if (!section.content?.trim()) problems.push(`Section ${i + 1} is empty.`);
  });
  lesson.quiz?.forEach((q, i) => {
    if (!q.question?.trim()) problems.push(`Quiz question ${i + 1} is empty.`);
    if (!Array.isArray(q.options) || q.options.length < 2 || q.options.some((o) => !String(o).trim())) problems.push(`Quiz question ${i + 1} needs filled-in options.`);
    if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer >= (q.options?.length || 0)) problems.push(`Quiz question ${i + 1} has no valid correct answer.`);
  });
  return problems;
}
