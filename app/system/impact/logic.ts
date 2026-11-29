/**
 * Offline logic: matching a described problem to a guide, and turning before /
 * after measurements into an impact report with honest labels.
 */

import { IMPACT_GUIDES, getGuide } from './knowledge';
import type { ImpactAreaId, ImpactMetric, ImpactProject, Stage } from './types';
import { STAGES } from './types';

export interface AreaMatch {
  areaId: ImpactAreaId;
  score: number;
  matched: string[];
}

/** Keyword matcher: works with no network. Returns guides ranked by fit. */
export function matchAreas(text: string): AreaMatch[] {
  const normalized = ` ${text.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ')} `;
  if (!normalized.trim()) return [];
  const has = (word: string) => [word, `${word}s`, `${word}es`].some((form) => normalized.includes(` ${form} `));
  return IMPACT_GUIDES.map((guide) => {
    let score = 0;
    const matched: string[] = [];
    for (const keyword of guide.keywords) {
      // "~word" marks a context word (a place or activity) that counts for less.
      const weak = keyword.startsWith('~');
      const word = weak ? keyword.slice(1) : keyword;
      if (has(word)) {
        score += weak ? 0.4 : 1;
        matched.push(word);
      }
    }
    return { areaId: guide.id, score, matched };
  })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score);
}

export type ImpactLabel = 'reported' | 'estimated' | 'verified';

export interface ImpactLine {
  metric: ImpactMetric;
  before: number;
  after: number;
  change: number;
  percent: number | null;
  improved: boolean;
  label: ImpactLabel;
  estimate?: { label: string; value: number; unit: string; basis: string };
}

const round = (n: number) => (Math.abs(n) >= 100 ? Math.round(n) : Math.round(n * 10) / 10);

export function buildImpactLines(project: ImpactProject): ImpactLine[] {
  const guide = getGuide(project.areaId);
  const plan = guide.plans.find((p) => p.id === project.planId);
  const metricIds = plan?.metricIds || [];
  return guide.metrics
    .filter((metric) => metricIds.includes(metric.id))
    .filter((metric) => Number.isFinite(project.baseline[metric.id]) && Number.isFinite(project.after[metric.id]))
    .map((metric) => {
      const before = project.baseline[metric.id];
      const after = project.after[metric.id];
      const change = after - before;
      const improved = metric.betterWhen === 'lower' ? change < 0 : change > 0;
      const percent = before !== 0 ? round((change / before) * 100) : null;
      const gain = metric.betterWhen === 'lower' ? before - after : after - before;
      const line: ImpactLine = {
        metric,
        before,
        after,
        change: round(change),
        percent,
        improved,
        label: project.verification ? 'verified' : 'reported',
      };
      if (metric.estimate && gain > 0) {
        line.estimate = {
          label: metric.estimate.label,
          value: round(gain * metric.estimate.multiplyBy),
          unit: metric.estimate.unit,
          basis: metric.estimate.basis,
        };
      }
      return line;
    });
}

export const stageIndex = (stage: Stage) => STAGES.indexOf(stage);

export const furthest = (a: Stage, b: Stage): Stage => (stageIndex(a) >= stageIndex(b) ? a : b);

/** XP for finishing each stage (awarded once per project). */
export const STAGE_XP: Partial<Record<Stage, number>> = {
  identify: 10,
  investigate: 15,
  learn: 20,
  plan: 15,
  act: 30,
  evidence: 25,
  impact: 35,
};

export const describeProblemTitle = (text: string, fallback: string) => {
  const clean = text.trim().replace(/\s+/g, ' ');
  if (!clean) return fallback;
  return clean.length > 60 ? `${clean.slice(0, 57).trimEnd()}…` : clean;
};
