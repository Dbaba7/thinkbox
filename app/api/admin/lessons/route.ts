import { NextRequest, NextResponse } from 'next/server';
import { getLesson, listLessons, saveLesson, validateLesson, type LessonStatus } from '@/lib/lessonStore';
import type { Article } from '@/app/system/types';

/**
 * Lesson review API used by /admin/lessons.
 * Reviews save to files in content/lessons, so editing only works on a local
 * development server (request from this computer). Commit the files afterwards.
 */

const isLocalDev = (request: NextRequest) => {
  if (process.env.NODE_ENV === 'production') return false;
  const host = (request.headers.get('host') || '').split(':')[0];
  return host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
};

const denied = () =>
  NextResponse.json(
    { message: 'Lesson review runs on a local development server (npm run dev, then open http://localhost:3000/admin/lessons).' },
    { status: 403 }
  );

export async function GET(request: NextRequest) {
  if (!isLocalDev(request)) return denied();
  return NextResponse.json({ lessons: listLessons() }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: NextRequest) {
  if (!isLocalDev(request)) return denied();
  let body: { key?: unknown; action?: unknown; lesson?: unknown; note?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request' }, { status: 400 });
  }

  const key = typeof body.key === 'string' ? body.key : '';
  const action = body.action;
  const entry = key ? getLesson(key) : null;
  if (!entry) return NextResponse.json({ message: 'Lesson not found' }, { status: 404 });

  if (body.lesson && typeof body.lesson === 'object') {
    const lesson = body.lesson as Article;
    const problems = validateLesson(lesson);
    if (problems.length) return NextResponse.json({ message: problems.join(' ') }, { status: 400 });
    entry.lesson = { ...entry.lesson, ...lesson, isCurriculumNote: true };
    // Edits by a reviewer replace the automatic check results.
    entry.checks = { structure: [], quiz: [] };
  }

  const statusFor: Record<string, LessonStatus> = { approve: 'approved', reject: 'rejected', draft: 'draft' };
  if (typeof action === 'string' && statusFor[action]) {
    entry.status = statusFor[action];
    entry.lesson.reviewStatus = entry.status === 'approved' ? 'published' : 'review';
    entry.reviewedAt = new Date().toISOString();
  } else if (action !== 'save') {
    return NextResponse.json({ message: 'Unknown action' }, { status: 400 });
  }
  if (typeof body.note === 'string') entry.reviewNote = body.note.slice(0, 2000);

  saveLesson(entry);
  return NextResponse.json({ lesson: entry });
}
