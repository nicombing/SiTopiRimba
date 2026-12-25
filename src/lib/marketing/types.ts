export type MarketingView =
  | "dashboard"
  | "phases"
  | "content"
  | "channels"
  | "metrics"
  | "toolkit";

export type PhaseId = "phase-1" | "phase-2" | "phase-3";
export type OwnerRole = "Marketing/AI" | "Tim Lapangan" | "WA Concierge";
export type PriorityLevel = "Tinggi" | "Sedang" | "Rendah";

export interface RoadmapTask {
  id: string;
  phaseId: PhaseId;
  weekLabel: string;
  title: string;
  description: string;
  owner: OwnerRole;
  channel: string;
  priority: PriorityLevel;
  done: boolean;
}

export interface PhaseMeta {
  id: PhaseId;
  code: string;
  title: string;
  timeframe: string;
  goal: string;
}

export type ContentPillar =
  | "Transformasi Kebun"
  | "Edukasi Teknis"
  | "Lapangan & Legalitas"
  | "Ajakan Konsultasi";

export type ContentStage = "Ide" | "Naskah AI" | "Produksi" | "Tayang";
export type PlatformName = "Instagram" | "TikTok" | "Shorts" | "GBP" | "LinkedIn" | "SEO";

export interface ContentItem {
  id: string;
  title: string;
  pillar: ContentPillar;
  format: string;
  platforms: PlatformName[];
  stage: ContentStage;
  scheduledDay: string;
  hook: string;
}

export interface RhythmDay {
  id: string;
  day: string;
  focus: string;
  activity: string;
  tools: string;
  done: boolean;
}

export interface WeeklyMetric {
  id: string;
  weekLabel: string;
  visitors: number;
  waClicks: number;
  qualifiedPhotos: number;
  surveys: number;
  contracts: number;
  note: string;
}

export interface ChannelSpec {
  id: string;
  name: string;
  role: string;
  cadence: string;
  targetAction: string;
  aiRole: string;
  setupDone: boolean;
}

export interface PromptTemplate {
  id: string;
  title: string;
  category: string;
  useCase: string;
  prompt: string;
}

export interface ToolItem {
  category: string;
  tools: string;
  purpose: string;
  cost: "Rp 0";
  href?: string;
}

export interface MarketingState {
  version: 1;
  tasks: RoadmapTask[];
  contents: ContentItem[];
  rhythm: RhythmDay[];
  metrics: WeeklyMetric[];
  channels: ChannelSpec[];
  isSampleMetrics: boolean;
  updatedAt: string;
}
