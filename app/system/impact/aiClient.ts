/**
 * Browser side of the optional ImpactLab AI. Every call can fail (offline, no
 * key, slow network) and callers must keep working from the guide.
 */

import type { AIAnalysis, AIAssessment, AgeBand, ChatTurn, ImpactAreaId } from './types';

export interface ImpactCapabilities {
  impactAI: boolean;
  impactTeacherPin: boolean;
}

let capabilitiesPromise: Promise<ImpactCapabilities> | null = null;

export function getCapabilities(): Promise<ImpactCapabilities> {
  if (!capabilitiesPromise) {
    capabilitiesPromise = fetch('/api/system/capabilities', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : {}) as Promise<Partial<ImpactCapabilities>>)
      .then((d) => ({ impactAI: Boolean(d?.impactAI), impactTeacherPin: Boolean(d?.impactTeacherPin) }))
      .catch(() => {
        capabilitiesPromise = null;
        return { impactAI: false, impactTeacherPin: false };
      });
  }
  return capabilitiesPromise;
}

export interface AIPhoto {
  label: 'problem' | 'before' | 'after';
  mimeType: 'image/jpeg';
  data: string;
}

interface BaseRequest {
  areaId?: ImpactAreaId;
  ageBand: AgeBand;
  problem: string;
  place: string;
  answers: Record<string, string>;
  images?: AIPhoto[];
}

async function post<T>(body: Record<string, unknown>, timeoutMs = 20_000): Promise<T> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new Error('You are offline. The guide still works!');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch('/api/system/impact/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data?.message || 'AI help is not available right now.');
    return data as T;
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw new Error('AI help took too long. Carry on with the guide!');
    throw error instanceof Error ? error : new Error('AI help is not available right now.');
  } finally {
    clearTimeout(timer);
  }
}

export async function aiAnalyze(req: BaseRequest): Promise<AIAnalysis> {
  const data = await post<Omit<AIAnalysis, 'usedPhoto' | 'at'>>({ task: 'analyze', ...req });
  return { ...data, usedPhoto: Boolean(req.images?.length), at: Date.now() };
}

export async function aiCoach(req: BaseRequest & { question: string; chat: ChatTurn[] }): Promise<string> {
  const data = await post<{ reply: string }>({
    task: 'coach',
    ...req,
    images: undefined,
    chat: req.chat.slice(-6).map((t) => ({ role: t.role, text: t.text })),
  });
  return data.reply;
}

export async function aiAssess(
  req: BaseRequest & {
    planTitle: string;
    stepsDone: string[];
    evidenceNote: string;
    measurements: { label: string; unit: string; before: number; after: number }[];
  }
): Promise<AIAssessment> {
  const data = await post<Omit<AIAssessment, 'usedPhotos' | 'at'>>({ task: 'assess', ...req }, 25_000);
  return { ...data, usedPhotos: Boolean(req.images?.length), at: Date.now() };
}

export async function checkTeacherPin(pin: string): Promise<{ ok: boolean; message?: string }> {
  try {
    const response = await fetch('/api/system/impact/teacher', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin }),
    });
    const data = await response.json().catch(() => ({}));
    return { ok: response.ok && data?.ok === true, message: data?.message };
  } catch {
    return { ok: false, message: 'Could not reach the ThinkBox server on the school network.' };
  }
}
