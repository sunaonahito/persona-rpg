export type AptitudeAxis =
  | "leadership"
  | "risktaking"
  | "planning"
  | "empathy"
  | "creativity"
  | "negotiation";

export type AxisScores = Record<AptitudeAxis, number>;

export interface Choice {
  id: string;
  text: string;
  label: string;
  axes: Partial<AxisScores>;
}

export interface Stage {
  id: string;
  scene: string;
  situation: string;
  choices: Choice[];
}

export interface Scenario {
  id: string;
  title: string;
  chapter: string;
  theme: string;
  setup: string;
  primaryAxes: AptitudeAxis[];
  stages: Stage[];
}

export interface PlayLog {
  scenarioId: string;
  stageId: string;
  choiceId: string;
  choiceLabel: string;
  axes: Partial<AxisScores>;
  timestamp: number;
}

export interface GameState {
  scenarioIndex: number;
  stageIndex: number;
  playLogs: PlayLog[];
  totalScores: AxisScores;
  isComplete: boolean;
}

export interface DiagnosisSession {
  id: string;
  userId?: string;
  totalScores: AxisScores;
  playLogs: PlayLog[];
  aiReport?: AiReport;
  completedAt: number;
}

export interface AiEpisode {
  episode: string;
  heroName: string;
  nextQuest: string;
}

export interface AiReport {
  headline: string;
  summary: string;
  strongPoints: string[];
  fitRoles: string[];
  growthAdvice: string;
}
