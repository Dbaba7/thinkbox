export type Point = [number, number];

export interface CountryInsight {
  code: string;
  name: string;
  noEdu: { value: number; year: number } | null;
  lays: { value: number; year: number } | null;
  primary: { female: number; male: number; year: number } | null;
  secondary: { female: number; male: number; year: number } | null;
  transition: { primary: number; secondary: number; drop: number; year: number } | null;
  genderGap: { secondary: number; year: number } | null;
  outOfSchool: { total: number; female: number; femaleShare: number; year: number } | null;
  learningShortfall: number | null;
  trends: {
    lays: Point[];
    noEdu: Point[];
    outOfSchool: Point[];
    secondary: [number, number, number][];
  };
  projection: {
    lays2030: { value: number; perYear: number; r2: number; points: number } | null;
    outOfSchool2030: { value: number; perYear: number; r2: number; points: number } | null;
  };
  stale: string[];
  priority: {
    score: number;
    components: Partial<Record<ComponentKey, number>>;
    coverage: number;
    partial: boolean;
    rank?: number;
    tier?: 'critical' | 'high' | 'medium' | 'low';
  } | null;
  retention?: { predicted: number; actual: number; gap: number };
  recommendations: { area: string; text: string }[];
}

export type ComponentKey = 'learning' | 'noEdu' | 'transition' | 'gender' | 'scale';

export interface InsightsData {
  generatedAt: string;
  sources: { file: string; title: string; publisher: string }[];
  benchmarkLays: number;
  weights: Record<ComponentKey, { weight: number; label: string; help: string }>;
  model: {
    target: string;
    features: { key: string; label: string; mean: number; sd: number; coef: number }[];
    intercept: number;
    countries: number;
    validation: { method: string; r2: number; mae: number };
    note: string;
  };
  global: {
    noEduWorld: Point[];
    noEduSsa: Point[];
    laysGroups: { group: string; series: Point[] }[];
    outOfSchoolWorld: [number, number, number][];
    outOfSchoolSsa: Point[];
  };
  countries: CountryInsight[];
}
