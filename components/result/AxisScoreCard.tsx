"use client";

import type { AptitudeAxis } from "@/types";

const AXIS_LABELS: Record<AptitudeAxis, string> = {
  leadership: "リーダーシップ",
  risktaking: "リスク感受性",
  planning: "計画力",
  empathy: "共感力",
  creativity: "創造性",
  negotiation: "交渉力",
};

const LEVEL_STYLES: Record<"high" | "mid" | "low", { bar: string; badge: string; text: string }> =
  {
    high: {
      bar: "bg-amber-500",
      badge: "bg-amber-500/20 text-amber-400 border-amber-500/30",
      text: "text-amber-400",
    },
    mid: {
      bar: "bg-sky-500",
      badge: "bg-sky-500/20 text-sky-400 border-sky-500/30",
      text: "text-sky-400",
    },
    low: {
      bar: "bg-gray-500",
      badge: "bg-gray-700 text-gray-400 border-gray-600",
      text: "text-gray-400",
    },
  };

interface Props {
  axis: AptitudeAxis;
  score: number;
  maxScore: number;
  level: "high" | "mid" | "low";
  label: string;
}

export default function AxisScoreCard({ axis, score, maxScore, level, label }: Props) {
  const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
  const styles = LEVEL_STYLES[level];

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-gray-300 text-sm font-medium">{AXIS_LABELS[axis]}</span>
        <span className={`text-xs border rounded-full px-2 py-0.5 ${styles.badge}`}>
          {label}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex-1 bg-gray-700 rounded-full h-2">
          <div
            className={`${styles.bar} h-2 rounded-full transition-all duration-700`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className={`text-xs font-bold w-9 text-right tabular-nums ${styles.text}`}>
          {pct}%
        </span>
      </div>
    </div>
  );
}
