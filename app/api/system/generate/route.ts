import { NextRequest, NextResponse } from 'next/server';
import { generateArticleJson, NoProviderError } from '@/lib/articleGeneration';
import { listSavedArticleTopics, readSavedArticle, saveArticle } from '@/lib/articleStore';
import { createRequestLogger, withRequestId } from '@/lib/logger';
import { getClientIp, rateLimit } from '@/utils/rateLimit';

const MAX_TOPIC = 200;
const MAX_SOURCE = 6000;

/**
 * GET ?topic=… → a previously generated article (instant, no AI call), or 404.
 * GET ?list=1  → the topics that have a saved article.
 */
export async function GET(request: NextRequest) {
  const params = new URL(request.url).searchParams;
  if (params.has('list')) {
    return NextResponse.json({ topics: listSavedArticleTopics() }, { headers: { 'Cache-Control': 'no-store' } });
  }
  const topic = params.get('topic')?.trim() || '';
  if (!topic || topic.length > MAX_TOPIC) return NextResponse.json({ message: 'Invalid topic' }, { status: 400 });
  const saved = readSavedArticle(topic);
  if (!saved) return new NextResponse(null, { status: 204 }); // not saved yet
  return NextResponse.json(
    { text: saved.text, sourceName: saved.sourceName, imageSeed: saved.imageSeed },
    { headers: { 'Cache-Control': 'public, max-age=300' } }
  );
}

/**
 * Structures a public source extract (Wikipedia/NASA) into ThinkBox article JSON.
 * The prompt is built on the server so this cannot be used as a general AI proxy.
 * Results are saved so the next request for the same topic is instant.
 */
export async function POST(request: NextRequest) {
  const log = createRequestLogger('POST /api/system/generate', request);
  const limit = rateLimit(`thinkbox-generate:${getClientIp(request)}`, 60, 60 * 60 * 1000);
  if (!limit.success) {
    return withRequestId(
      NextResponse.json(
        { code: 'rate-limited', message: 'Too many articles requested. Please try again later.' },
        { status: 429, headers: { 'retry-after': String(limit.retryAfter || 3600) } }
      ),
      log.requestId
    );
  }

  let body: { topic?: unknown; sourceName?: unknown; sourceContent?: unknown; focusArea?: unknown; imageSeed?: unknown };
  try {
    body = await request.json();
  } catch {
    return withRequestId(NextResponse.json({ code: 'invalid', message: 'Invalid request' }, { status: 400 }), log.requestId);
  }

  const topic = typeof body.topic === 'string' ? body.topic.trim() : '';
  const sourceContent = typeof body.sourceContent === 'string' ? body.sourceContent.slice(0, MAX_SOURCE) : '';
  const sourceName = body.sourceName === 'NASA' ? 'NASA' : 'Wikipedia';
  const focusArea = typeof body.focusArea === 'string' ? body.focusArea.trim().slice(0, MAX_TOPIC) : undefined;
  const imageSeed = typeof body.imageSeed === 'string' ? body.imageSeed.trim().slice(0, MAX_TOPIC) : topic;

  if (!topic || topic.length > MAX_TOPIC || !sourceContent.trim()) {
    return withRequestId(NextResponse.json({ code: 'invalid', message: 'Invalid request' }, { status: 400 }), log.requestId);
  }

  const saved = readSavedArticle(topic);
  if (saved) return withRequestId(NextResponse.json({ text: saved.text }, { status: 200 }), log.requestId);

  try {
    const text = await generateArticleJson({ topic, sourceName, sourceContent, focusArea });
    saveArticle({ topic, sourceName, imageSeed: imageSeed || topic, text });
    return withRequestId(NextResponse.json({ text }, { status: 200 }), log.requestId);
  } catch (error) {
    if (error instanceof NoProviderError) {
      return withRequestId(
        NextResponse.json({ code: 'no-provider', message: 'Article generation is not configured.' }, { status: 503 }),
        log.requestId
      );
    }
    log.error('article generation failed', error);
    return withRequestId(
      NextResponse.json({ code: 'failed', message: 'The article could not be prepared right now.' }, { status: 502 }),
      log.requestId
    );
  }
}
