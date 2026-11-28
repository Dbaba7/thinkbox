import { GoogleGenAI, Type } from '@google/genai';

/**
 * Server-side article structuring. API keys stay on the server: the browser only
 * sends the topic and the public source text (Wikipedia/NASA extract).
 */

const geminiApiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';
const openRouterApiKey = process.env.OPENROUTER_API_KEY || process.env.NEXT_PUBLIC_OPENROUTER_API_KEY || '';
const openRouterModel = process.env.OPENROUTER_MODEL || process.env.NEXT_PUBLIC_OPENROUTER_MODEL || 'openai/gpt-4o-mini';
// Google retires model versions; override with GEMINI_MODEL when needed.
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
// Keep learners from waiting too long; the app falls back to a source summary.
const TIMEOUT_MS = 25_000;

export class NoProviderError extends Error {
  constructor() {
    super('No AI provider is configured on the server.');
    this.name = 'NoProviderError';
  }
}

export interface GenerationInput {
  topic: string;
  sourceName: 'Wikipedia' | 'NASA';
  sourceContent: string;
  focusArea?: string;
}

export const hasArticleProvider = () => Boolean(geminiApiKey || openRouterApiKey);

export function buildArticlePrompt({ topic, sourceName, sourceContent, focusArea }: GenerationInput): string {
  const source = sourceContent.substring(0, 2000);
  const isCurriculumQuery = /(primary\s*\d|jss\s*\d|ss\s*\d|grade\s*\d+)/i.test(topic);

  if (isCurriculumQuery) {
    return `Generate comprehensive ACADEMIC CURRICULUM LESSON NOTES for "${topic}".
      Do NOT write a general encyclopedia essay.
      Source Content:
      ${source}

      Requirements:
      - intro: Lesson Objectives stating clearly what students will learn.
      - funFact: Key Memory Concept, Formula, or Rule for exam preparation.
      - sections: 4 structured sections:
        1) 1. Core Definitions & Vocabulary
        2) 2. Detailed Explanations & Step-by-Step Worked Examples
        3) 3. Key Revision Takeaways
        4) 4. Practice Exercises & Solutions
      - Suggest 3 related academic curriculum topics.
      - Generate a 3-question multiple-choice curriculum quiz based on the lesson notes.
      - Category: Academic Curriculum

      Return pure JSON with: title, category, intro, funFact, sections (array with subtitle and content), relatedTopics (array), quiz (array)`;
  }

  return `
      Take this ${sourceName} source content about "${topic}" and structure it for an 8-12 year old educational app (ThinkBox).
      ${focusArea ? `Focus the explanation on this subtopic: "${focusArea}" while still keeping a clear overview.` : ''}

      Source Content:
      ${source}

      Requirements:
      - Tone: Enthusiastic, clear, encouraging (Encarta style)
      - Structure: 3-4 chunked sections with short paragraphs (keep content concise)
      - For list-style topics (e.g., "Seven Wonders", "planets", "continents"), include the complete canonical list with exact item names
      - For animals: Use headers like "Habitat & Home", "What's on the Menu?", "Family Life & Babies", "Super Senses & Body"
      - Include one "Did You Know?" fun fact from the source content
      - Suggest 3 related topics for further learning
      - Generate a 3-question multiple-choice quiz based on the article content.
      - Each question must have 4 options and the index of the correct answer (0-3).
      - Include a short explanation for the correct answer.
      - Category: Choose from [Animals, Science, Sports and Recreation, Arts, Reading and Writing, People, Places, History, Social Studies, Games and Fun]

      Return pure JSON with: title, category, intro (2-3 sentences), funFact, sections (array with subtitle and content), relatedTopics (array), quiz (array)
    `;
}

const withTimeout = <T,>(promise: Promise<T>, ms: number) =>
  Promise.race([
    promise,
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error('Request timed out')), ms)),
  ]);

async function generateWithGemini(prompt: string): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: geminiApiKey });
  const response = await withTimeout(
    ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            category: { type: Type.STRING },
            intro: { type: Type.STRING },
            funFact: { type: Type.STRING },
            sections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: { subtitle: { type: Type.STRING }, content: { type: Type.STRING } },
                required: ['subtitle', 'content'],
              },
            },
            relatedTopics: { type: Type.ARRAY, items: { type: Type.STRING } },
            quiz: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctAnswer: { type: Type.NUMBER },
                  explanation: { type: Type.STRING },
                },
                required: ['question', 'options', 'correctAnswer', 'explanation'],
              },
            },
          },
          required: ['title', 'category', 'intro', 'funFact', 'sections', 'relatedTopics', 'quiz'],
        },
      },
    }),
    TIMEOUT_MS
  );
  const text = response.text || '';
  if (!text) throw new Error('Gemini returned no content');
  return text;
}

async function generateWithOpenRouter(prompt: string): Promise<string> {
  const response = await withTimeout(
    fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${openRouterApiKey}`,
        'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
        'X-Title': 'ThinkBox',
      },
      body: JSON.stringify({
        model: openRouterModel,
        messages: [
          { role: 'system', content: 'You are generating educational encyclopedia JSON. Return valid JSON only with no markdown fences.' },
          { role: 'user', content: prompt },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.3,
      }),
    }),
    TIMEOUT_MS
  );
  if (!response.ok) throw new Error(`OpenRouter error (${response.status})`);
  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content || typeof content !== 'string') throw new Error('OpenRouter returned no content');
  return content;
}

/** Returns the model's JSON text. Tries Gemini first, then OpenRouter. */
export async function generateArticleJson(input: GenerationInput): Promise<string> {
  if (!hasArticleProvider()) throw new NoProviderError();
  const prompt = buildArticlePrompt(input);
  let lastError: unknown = null;

  if (geminiApiKey) {
    try {
      return await generateWithGemini(prompt);
    } catch (error) {
      lastError = error;
    }
  }
  if (openRouterApiKey) {
    try {
      return await generateWithOpenRouter(prompt);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error('Article generation failed');
}
