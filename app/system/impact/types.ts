/**
 * ThinkBox ImpactLab: Problem-to-Impact learning.
 *
 * Knowledge-base types (curated, teacher-reviewed guides) and the on-device
 * project record a learner builds as they move through the eight stages.
 */

import type { QuizQuestion } from '../types';

export type AgeBand = 'younger' | 'older'; // ages 6-9, ages 10-14

export type ImpactAreaId =
  | 'food-waste'
  | 'water'
  | 'waste-sorting'
  | 'energy'
  | 'consumption'
  | 'green-school';

export interface GuideSection {
  heading: string;
  body: string;
}

export interface GuideSource {
  title: string;
  publisher: string;
  url: string;
}

export interface InvestigateQuestion {
  id: string;
  question: string;
  /** Tap-to-answer choices (always shown to younger learners). */
  options?: string[];
  /** Why this question matters: shown after answering. */
  why: string;
}

export interface SortingItem {
  name: string;
  bin: string;
  tip: string;
}

export interface SortingActivity {
  title: string;
  instructions: string;
  bins: { id: string; label: string }[];
  items: SortingItem[];
}

export interface ImpactMetric {
  id: string;
  label: string;
  unit: string;
  howToMeasure: string;
  betterWhen: 'lower' | 'higher';
  /** Optional conversion to an estimated benefit. Always labelled "Estimated". */
  estimate?: {
    label: string;
    multiplyBy: number;
    unit: string;
    basis: string;
  };
}

export interface ActionPlan {
  id: string;
  title: string;
  summary: string;
  difficulty: 'easy' | 'medium';
  time: string;
  team: string;
  materials: string[];
  steps: string[];
  safety: string[];
  /** Metrics this plan should move, measured before and after. */
  metricIds: string[];
}

export interface ImpactGuide {
  id: ImpactAreaId;
  title: string;
  shortTitle: string;
  accent: string;
  tagline: string;
  /** Used by the offline problem matcher. */
  keywords: string[];
  examples: string[];
  keyIdea: { name: string; points: string[] };
  learn: Record<AgeBand, GuideSection[]>;
  facts: { text: string; sourceIndex: number }[];
  investigate: InvestigateQuestion[];
  causes: string[];
  effects: string[];
  sorting?: SortingActivity;
  quiz: QuizQuestion[];
  plans: ActionPlan[];
  metrics: ImpactMetric[];
  safety: string[];
  /** Existing ThinkBox lessons/articles that open instantly. */
  relatedTopics: { label: string; query: string }[];
  sources: GuideSource[];
  reviewStatus: 'draft' | 'approved';
  lastReviewed?: string;
}

// ─── Learner project (stored on this device) ──────────────────────────────────

export const STAGES = [
  'identify',
  'investigate',
  'learn',
  'plan',
  'act',
  'evidence',
  'impact',
  'portfolio',
] as const;
export type Stage = (typeof STAGES)[number];

export const STAGE_LABELS: Record<Stage, string> = {
  identify: 'Spot it',
  investigate: 'Investigate',
  learn: 'Learn',
  plan: 'Plan',
  act: 'Act',
  evidence: 'Evidence',
  impact: 'Impact',
  portfolio: 'Portfolio',
};

export interface ChatTurn {
  role: 'learner' | 'guide';
  text: string;
  at: number;
}

export interface AIAnalysis {
  area: ImpactAreaId | 'other';
  problemSummary: string;
  observations: string[];
  causes: string[];
  followUpQuestions: string[];
  safetyNote: string;
  peopleVisible: boolean;
  usedPhoto: boolean;
  at: number;
}

export interface AIAssessment {
  summary: string;
  improvements: string[];
  stillToDo: string[];
  confidence: 'low' | 'medium' | 'high';
  caveat: string;
  usedPhotos: boolean;
  at: number;
}

export interface TeacherSignOff {
  name: string;
  at: number;
  note?: string;
}

export interface ImpactProject {
  id: string;
  createdAt: number;
  updatedAt: number;
  title: string;
  /** Learner profile on a shared device (missing = the device's first learner). */
  profileId?: string;
  areaId: ImpactAreaId;
  /** False until the learner confirms which guide fits their problem. */
  areaConfirmed: boolean;
  ageBand: AgeBand;
  stage: Stage;
  /** Furthest stage reached, so learners can step back without losing progress. */
  reached: Stage;

  problem: { text: string; place: string; photoIds: string[] };
  answers: Record<string, string>;
  analysis?: AIAnalysis;
  chat: ChatTurn[];

  learnDone: boolean;
  sortingScore?: { correct: number; total: number };
  quizScore?: { correct: number; total: number };

  planId?: string;
  planNote?: string;
  baseline: Record<string, number>;
  approval?: TeacherSignOff & { status: 'approved' };
  approvalRequestedAt?: number;

  checklist: boolean[];
  actionNote?: string;

  evidence: { photoIds: string[]; note: string; at?: number };
  after: Record<string, number>;

  assessment?: AIAssessment;
  verification?: TeacherSignOff;

  completedAt?: number;
  xpAwarded: Partial<Record<Stage, number>>;
}

export interface StoredPhoto {
  id: string;
  projectId: string;
  kind: 'problem' | 'evidence';
  blob: Blob;
  width: number;
  height: number;
  createdAt: number;
}

export type ImpactAIMode = 'off' | 'text' | 'text-photos';

export interface ImpactStats {
  started: number;
  completed: number;
  verified: number;
  areas: number;
}
