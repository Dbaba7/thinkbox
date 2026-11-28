import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import { verifyAuth } from '@/lib/auth';
import { DemoUser } from '@/lib/models/DemoUser';
import { createRequestLogger, withRequestId } from '@/lib/logger';

/**
 * Learner progress (XP, streak, achievements, history, backpack, quizzes, mastery).
 * The learner is always taken from the verified `thinkbox_token` cookie, never from
 * anything the browser sends, so one learner can't read or overwrite another's data.
 */

const MAX_BODY_BYTES = 200_000;
const MAX_LIST = 200;

const asNumber = (value: unknown, max = 1_000_000) =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= max ? Math.floor(value) : undefined;
const asList = (value: unknown) => (Array.isArray(value) ? value.slice(-MAX_LIST) : undefined);
const asRecord = (value: unknown) =>
  value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : undefined;

async function getLearner() {
  const auth = await verifyAuth();
  if (!auth?.userId || !mongoose.isValidObjectId(auth.userId)) return null;
  await connectDB();
  return DemoUser.findById(auth.userId);
}

export async function GET(request: NextRequest) {
  const log = createRequestLogger('GET /api/user/progress', request);
  try {
    const user = await getLearner();
    if (!user) return withRequestId(NextResponse.json({ message: 'Sign in to sync progress' }, { status: 401 }), log.requestId);
    return withRequestId(
      NextResponse.json({
        xp: user.xp || 0,
        streak: user.streak || 1,
        achievements: user.achievements || {},
        history: user.history || [],
        backpack: user.backpack || [],
        quizzesCompleted: user.quizzesCompleted || 0,
        perfectQuizzes: user.perfectQuizzes || 0,
        topicMastery: user.topicMastery || {},
      }),
      log.requestId
    );
  } catch (err) {
    log.error('progress load failed', err);
    return withRequestId(NextResponse.json({ message: 'Progress is unavailable right now' }, { status: 500 }), log.requestId);
  }
}

export async function POST(request: NextRequest) {
  const log = createRequestLogger('POST /api/user/progress', request);
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return withRequestId(NextResponse.json({ message: 'Progress payload too large' }, { status: 413 }), log.requestId);
    }
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(raw);
    } catch {
      return withRequestId(NextResponse.json({ message: 'Invalid progress data' }, { status: 400 }), log.requestId);
    }

    const user = await getLearner();
    if (!user) return withRequestId(NextResponse.json({ message: 'Sign in to sync progress' }, { status: 401 }), log.requestId);

    user.xp = asNumber(body.xp) ?? user.xp;
    user.streak = asNumber(body.streak, 10_000) ?? user.streak;
    user.achievements = asRecord(body.achievements) ?? user.achievements;
    user.history = asList(body.history) ?? user.history;
    user.backpack = asList(body.backpack) ?? user.backpack;
    user.quizzesCompleted = asNumber(body.quizzesCompleted) ?? user.quizzesCompleted;
    user.perfectQuizzes = asNumber(body.perfectQuizzes) ?? user.perfectQuizzes;
    user.topicMastery = asRecord(body.topicMastery) ?? user.topicMastery;
    await user.save();
    return withRequestId(NextResponse.json({ message: 'Progress updated' }), log.requestId);
  } catch (err) {
    log.error('progress save failed', err);
    return withRequestId(NextResponse.json({ message: 'Progress could not be saved right now' }, { status: 500 }), log.requestId);
  }
}
