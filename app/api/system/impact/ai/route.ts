import { NextRequest, NextResponse } from 'next/server';
import { createRequestLogger, withRequestId } from '@/lib/logger';
import { getClientIp, rateLimit } from '@/utils/rateLimit';
import { hasImpactAI, runImpactTask, type AIImage, type ImpactAIRequest, type ImpactTask } from '@/lib/impactAI';
import { isImpactAreaId } from '@/app/system/impact/knowledge';

/**
 * Optional AI help for ImpactLab. No learner account is needed (classroom demo
 * uses anonymous sessions), so requests are rate-limited per network address.
 * Photos arrive only when the teacher's device setting allows it; they are
 * passed to the AI provider for this one request and never stored here.
 */

const TASKS: ImpactTask[] = ['analyze', 'coach', 'assess'];
const MIME = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_IMAGES = 2;
const MAX_IMAGE_B64 = 900_000; // ~650 KB per photo after base64
const blocked = /\b(weapon|gun|bomb|explosive|kill|suicide|self-harm|drugs?|porn|sex)\b/i;

function readImages(value: unknown): AIImage[] | null {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > MAX_IMAGES) return null;
  const images: AIImage[] = [];
  for (const item of value) {
    const { label, mimeType, data } = (item || {}) as Record<string, unknown>;
    if (label !== 'problem' && label !== 'before' && label !== 'after') return null;
    if (typeof mimeType !== 'string' || !MIME.has(mimeType)) return null;
    if (typeof data !== 'string' || data.length === 0 || data.length > MAX_IMAGE_B64 || !/^[A-Za-z0-9+/=]+$/.test(data)) return null;
    images.push({ label, mimeType: mimeType as AIImage['mimeType'], data });
  }
  return images;
}

const str = (value: unknown, max: number) => (typeof value === 'string' ? value.slice(0, max) : '');

export async function POST(request: NextRequest) {
  const log = createRequestLogger('POST /api/system/impact/ai', request);
  const reply = (body: unknown, status = 200, headers?: Record<string, string>) =>
    withRequestId(NextResponse.json(body, { status, headers }), log.requestId);

  if (!hasImpactAI()) return reply({ message: 'AI help is not set up on this server.' }, 503);

  const limit = rateLimit(`impact-ai:${getClientIp(request)}`, 60, 60 * 60 * 1000);
  if (!limit.success) {
    return reply({ message: 'AI help is resting for a bit. Keep going with the guide!' }, 429, { 'retry-after': String(limit.retryAfter || 3600) });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return reply({ message: 'Invalid request' }, 400);
  }

  const task = body.task as ImpactTask;
  const images = readImages(body.images);
  if (!TASKS.includes(task) || images === null) return reply({ message: 'Invalid request' }, 400);
  if (body.areaId !== undefined && !isImpactAreaId(body.areaId)) return reply({ message: 'Invalid request' }, 400);

  const answers: Record<string, string> = {};
  if (body.answers && typeof body.answers === 'object') {
    for (const [key, value] of Object.entries(body.answers as Record<string, unknown>).slice(0, 10)) {
      if (typeof value === 'string') answers[key.slice(0, 40)] = value.slice(0, 300);
    }
  }

  const input: ImpactAIRequest = {
    task,
    areaId: isImpactAreaId(body.areaId) ? body.areaId : undefined,
    ageBand: body.ageBand === 'younger' ? 'younger' : 'older',
    problem: str(body.problem, 1500),
    place: str(body.place, 150),
    answers,
    question: str(body.question, 600),
    chat: Array.isArray(body.chat)
      ? (body.chat as unknown[])
          .filter((t): t is { role: 'learner' | 'guide'; text: string } =>
            Boolean(t) && typeof (t as { text?: unknown }).text === 'string' && ((t as { role?: unknown }).role === 'learner' || (t as { role?: unknown }).role === 'guide'))
          .slice(-6)
      : [],
    planTitle: str(body.planTitle, 150),
    stepsDone: Array.isArray(body.stepsDone) ? (body.stepsDone as unknown[]).filter((s): s is string => typeof s === 'string').slice(0, 12) : [],
    evidenceNote: str(body.evidenceNote, 1000),
    measurements: Array.isArray(body.measurements)
      ? (body.measurements as unknown[])
          .filter((m): m is { label: string; unit: string; before: number; after: number } => {
            const x = m as Record<string, unknown>;
            return Boolean(x) && typeof x.label === 'string' && typeof x.unit === 'string' && Number.isFinite(x.before) && Number.isFinite(x.after);
          })
          .slice(0, 6)
      : [],
    images,
  };

  if (task === 'coach' && !input.question?.trim()) return reply({ message: 'Invalid request' }, 400);

  const textToCheck = `${input.problem} ${input.question} ${input.evidenceNote}`;
  if (blocked.test(textToCheck)) {
    if (task === 'coach') {
      return reply({ reply: 'That is not something I can help with. Let’s get back to your project. What have you noticed so far?', source: 'safety' });
    }
    return reply({ message: 'Please describe an environmental or school problem.' }, 422);
  }

  try {
    const result = await runImpactTask(input);
    log.info('impact ai task done', { task, images: images.length });
    return reply({ ...result, source: 'ai' });
  } catch (error) {
    log.error('impact ai task failed', error, { task });
    return reply({ message: 'AI help is not available right now. The ThinkBox guide still has everything you need.' }, 502);
  }
}
