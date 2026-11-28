import { NextRequest, NextResponse } from 'next/server';
import { lookupDictionary } from '@/lib/offlineDictionary';
import { lookupWordNet } from '@/lib/wordnetDictionary';
import { getClientIp, rateLimit } from '@/utils/rateLimit';

/**
 * Offline dictionary lookup (curated ThinkBox entries first, then WordNet 3.1).
 * Read-only public reference data, so guests can use it too; rate-limited per IP.
 */
export async function GET(request: NextRequest) {
  const limit = rateLimit(`thinkbox-dictionary:${getClientIp(request)}`, 120, 60 * 60 * 1000);
  if (!limit.success) {
    return NextResponse.json(
      { message: 'Too many lookups. Please wait a little and try again.' },
      { status: 429, headers: { 'retry-after': String(limit.retryAfter || 60) } }
    );
  }

  const word = new URL(request.url).searchParams.get('word')?.trim() || '';
  if (!word || word.length > 80) {
    return NextResponse.json({ message: 'Provide a word to look up' }, { status: 400 });
  }

  const curated = lookupDictionary(word);
  const entries = curated ? [curated] : await lookupWordNet(word, 8);
  return NextResponse.json({ word, entries, source: curated ? 'thinkbox' : 'wordnet-3.1' });
}
