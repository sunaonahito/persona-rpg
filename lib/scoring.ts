import type { AptitudeAxis, AxisScores, Scenario } from "@/types";

export const INITIAL_SCORES: AxisScores = {
  leadership: 0,
  risktaking: 0,
  planning: 0,
  empathy: 0,
  creativity: 0,
  negotiation: 0,
};

export function calcMaxScore(axis: AptitudeAxis, scenarios: Scenario[]): number {
  return scenarios.reduce((total, scenario) => {
    return total + scenario.stages.reduce((stageTotal, stage) => {
      const maxInStage = Math.max(...stage.choices.map((c) => c.axes[axis] ?? 0));
      return stageTotal + maxInStage;
    }, 0);
  }, 0);
}

export function calcPotentialLevel(score: number, maxScore: number): "high" | "mid" | "low" {
  if (maxScore === 0) return "low";
  const ratio = score / maxScore;
  if (ratio >= 0.67) return "high";
  if (ratio >= 0.33) return "mid";
  return "low";
}

export function generateCode(scores: AxisScores): string {
  const l = scores.leadership >= scores.empathy     ? "L" : "E";
  const r = scores.risktaking >= scores.planning    ? "R" : "P";
  const c = scores.creativity >= scores.negotiation ? "C" : "N";
  const top = (Object.entries(scores) as [AptitudeAxis, number][])
    .sort(([, a], [, b]) => b - a)[0][0][0].toUpperCase();
  return `${l}${r}${c}${top}`;
}

export const POTENTIAL_LABELS: Record<AptitudeAxis, Record<"high" | "mid" | "low", string>> = {
  leadership:  { high: "ビジョナリーリーダー", mid: "チームプレイヤー",   low: "専門家・実務家"   },
  risktaking:  { high: "起業家・開拓者",       mid: "バランス型推進者",   low: "安定志向の実行者" },
  planning:    { high: "戦略アーキテクト",     mid: "適応型プランナー",   low: "直感型行動者"     },
  empathy:     { high: "人材育成・HR向き",     mid: "バランス型協働者",   low: "タスク特化型"     },
  creativity:  { high: "イノベーター",         mid: "応用力のある実装者", low: "ルール遵守型"     },
  negotiation: { high: "ストラテジック交渉者", mid: "協調型調整者",       low: "直接実行型"       },
};
