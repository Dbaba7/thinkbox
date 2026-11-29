/**
 * Totals of ImpactLab results for reports (teacher dashboard, Insights).
 * Learner-reported changes and estimates are kept apart, as in the app.
 */

import { getGuide } from './knowledge';
import { buildImpactLines } from './logic';
import type { ImpactAreaId, ImpactProject } from './types';

export interface ImpactTotal {
  label: string;
  unit: string;
  value: number;
  kind: 'reported' | 'verified' | 'estimated';
  projects: number;
}

export interface ImpactReport {
  started: number;
  completed: number;
  verified: number;
  waitingApproval: number;
  byArea: { areaId: ImpactAreaId; title: string; started: number; completed: number }[];
  totals: ImpactTotal[];
}

const round = (n: number) => (Math.abs(n) >= 100 ? Math.round(n) : Math.round(n * 10) / 10);

export function buildImpactReport(projects: ImpactProject[]): ImpactReport {
  const areaMap = new Map<ImpactAreaId, { started: number; completed: number }>();
  const totals = new Map<string, ImpactTotal>();
  const add = (key: string, t: Omit<ImpactTotal, 'projects'>) => {
    const cur = totals.get(key);
    if (cur) { cur.value += t.value; cur.projects += 1; }
    else totals.set(key, { ...t, projects: 1 });
  };

  for (const p of projects) {
    const a = areaMap.get(p.areaId) || { started: 0, completed: 0 };
    a.started += 1;
    if (p.completedAt) a.completed += 1;
    areaMap.set(p.areaId, a);
    if (!p.completedAt) continue;
    for (const line of buildImpactLines(p)) {
      if (!line.improved) continue;
      const gain = Math.abs(line.after - line.before);
      const kind = p.verification ? 'verified' : 'reported';
      add(`${line.metric.id}|${kind}`, { label: `${line.metric.label} (change)`, unit: line.metric.unit, value: gain, kind });
      if (line.estimate) add(`${line.metric.id}|est`, { label: line.estimate.label, unit: line.estimate.unit, value: line.estimate.value, kind: 'estimated' });
    }
  }

  return {
    started: projects.length,
    completed: projects.filter((p) => p.completedAt).length,
    verified: projects.filter((p) => p.verification).length,
    waitingApproval: projects.filter((p) => p.planId && !p.approval && !p.completedAt).length,
    byArea: [...areaMap.entries()].map(([areaId, v]) => ({ areaId, title: getGuide(areaId).title, ...v })),
    totals: [...totals.values()].map((t) => ({ ...t, value: round(t.value) })),
  };
}
