export type LearningStatus =
  | "confirmed"
  | "bridge"
  | "gap"
  | "insufficient";

export type EvidenceItem = {
  id: string;
  topic: string;
  status: LearningStatus;
  statusLabel: string;
  sourceLabel: string;
  sourceText: string;
  translation: string;
  standardCode: string;
  standardText: string;
  confidence: number | null;
  reason: string;
  teacherCheck: string;
};

export type WeekPlanItem = {
  week: number;
  title: string;
  goal: string;
  activities: string[];
  teacherNote: string;
};

export type DemoAnalysis = {
  sampleId: string;
  studentAlias: string;
  sourceCountry: string;
  sourceLanguage: string;
  sourceCurriculum: string;
  targetGradeBand: string;
  documentSummary: string;
  evidence: EvidenceItem[];
  plan: WeekPlanItem[];
  limitations: string[];
  sources: Array<{ label: string; href: string }>;
};

export type DemoApiResponse =
  | { ok: true; analysis: DemoAnalysis }
  | { ok: false; error: string };
