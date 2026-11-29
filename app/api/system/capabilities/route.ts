import { NextResponse } from 'next/server';
import { hasArticleProvider } from '@/lib/articleGeneration';
import { hasImpactAI } from '@/lib/impactAI';

/** Tells the app which optional features are configured (never exposes keys). */
export async function GET() {
  return NextResponse.json(
    {
      articleGeneration: hasArticleProvider(),
      articleRepository: Boolean(process.env.MONGODB_URI),
      impactAI: hasImpactAI(),
      impactTeacherPin: Boolean((process.env.IMPACT_TEACHER_PIN || '').trim()),
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
