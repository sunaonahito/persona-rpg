"use client";

import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { AptitudeAxis, AxisScores } from "@/types";

const AXIS_LABELS: Record<AptitudeAxis, string> = {
  leadership: "リーダーシップ",
  risktaking: "リスク感受性",
  planning: "計画力",
  empathy: "共感力",
  creativity: "創造性",
  negotiation: "交渉力",
};

const AXIS_KEYS: AptitudeAxis[] = [
  "leadership",
  "risktaking",
  "planning",
  "empathy",
  "creativity",
  "negotiation",
];

interface Props {
  scores: AxisScores;
  maxScores: Record<AptitudeAxis, number>;
}

export default function PotentialRadar({ scores, maxScores }: Props) {
  const data = AXIS_KEYS.map((axis) => ({
    axis: AXIS_LABELS[axis],
    value: maxScores[axis] > 0 ? Math.round((scores[axis] / maxScores[axis]) * 100) : 0,
    fullMark: 100,
  }));

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={280}>
        <RadarChart data={data} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
          <PolarGrid stroke="#374151" />
          <PolarAngleAxis
            dataKey="axis"
            tick={{ fill: "#9ca3af", fontSize: 11 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={{ fill: "#6b7280", fontSize: 9 }}
            tickCount={4}
          />
          <Radar
            name="ポテンシャル"
            dataKey="value"
            stroke="#f59e0b"
            fill="#f59e0b"
            fillOpacity={0.25}
            strokeWidth={2}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1f2937",
              border: "1px solid #374151",
              borderRadius: "8px",
              color: "#f3f4f6",
              fontSize: 12,
            }}
            formatter={(value) => [`${value}%`, "ポテンシャル"]}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
