import { NextRequest, NextResponse } from 'next/server';
import { timingSafeEqual } from 'crypto';
import { getClientIp, rateLimit } from '@/utils/rateLimit';

/**
 * Teacher-managed access for the classroom demo: no learner accounts.
 * A teacher enters the school PIN (IMPACT_TEACHER_PIN, set on the server that
 * serves ThinkBox on the school network) to approve action plans, verify
 * results and change the device's AI setting.
 */

export async function POST(request: NextRequest) {
  const configured = (process.env.IMPACT_TEACHER_PIN || '').trim();
  if (!configured) {
    return NextResponse.json({ ok: false, message: 'Teacher PIN is not set up on this server (IMPACT_TEACHER_PIN).' }, { status: 503 });
  }

  const limit = rateLimit(`impact-teacher:${getClientIp(request)}`, 10, 15 * 60 * 1000);
  if (!limit.success) {
    return NextResponse.json({ ok: false, message: 'Too many tries. Wait a few minutes and try again.' }, { status: 429 });
  }

  let pin = '';
  try {
    const body = (await request.json()) as { pin?: unknown };
    pin = typeof body.pin === 'string' ? body.pin.trim() : '';
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid request' }, { status: 400 });
  }

  const a = Buffer.from(pin.padEnd(64, '\0').slice(0, 64));
  const b = Buffer.from(configured.padEnd(64, '\0').slice(0, 64));
  const ok = pin.length > 0 && pin.length === configured.length && timingSafeEqual(a, b);
  if (!ok) return NextResponse.json({ ok: false, message: 'That PIN is not right.' }, { status: 401 });
  return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
}
