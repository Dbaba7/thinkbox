import { NextResponse } from 'next/server';
import { hasArticleProvider } from '@/lib/articleGeneration';

/** Tells the app which optional features are configured (never exposes keys). */
export async function GET() {
  return NextResponse.json(
    {
      articleGeneration: hasArticleProvider(),
      articleRepository: Boolean(process.env.MONGODB_URI),
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
