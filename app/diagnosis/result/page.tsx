"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loadProgress } from "@/lib/session";
import { SCENARIOS } from "@/lib/scenarios";
import {
  calcMaxScore,
  calcPotentialLevel,
  generateCode,
  POTENTIAL_LABELS,
} from "@/lib/scoring";
import CharacterCard from "@/components/result/CharacterCard";
import PotentialRadar from "@/components/result/PotentialRadar";
import AxisScoreCard from "@/components/result/AxisScoreCard";
import type { AiReport, AptitudeAxis, AxisScores, GameState } from "@/types";
import { PLAYER_NAME_KEY } from "../page";
import { HERO_NAME_KEY } from "../[scenarioId]/page";

// ── Constants ──────────────────────────────────────────────────────────────

const AXIS_KEYS: AptitudeAxis[] = [
  "leadership",
  "risktaking",
  "planning",
  "empathy",
  "creativity",
  "negotiation",
];

const FALLBACK_REPORT: AiReport = {
  headline: "あなたの可能性は、まだ始まったばかりです",
  summary:
    "ゲーム内の行動から、あなたの独自の強みが見えてきました。直感的な判断力と状況への適応力が光っています。",
  strongPoints: ["状況への適応力", "独自の判断力", "行動への意志"],
  fitRoles: ["プロジェクトマネージャー", "事業開発", "チームリーダー"],
  growthAdvice: "まず小さな現場でリーダーシップを意識的に試してみましょう。",
};

// ── Helpers ────────────────────────────────────────────────────────────────

function buildMaxScores(): Record<AptitudeAxis, number> {
  return Object.fromEntries(
    AXIS_KEYS.map((axis) => [axis, calcMaxScore(axis, SCENARIOS)])
  ) as Record<AptitudeAxis, number>;
}

// X share text — links to the landing page so others can take the diagnosis
export function buildShareText(heroName: string, code: string, headline: string): string {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://persona-rpg.vercel.app";
  return encodeURIComponent(
    `【異世界での称号：${heroName}】\n` +
      `タイプコード：${code}\n` +
      `"${headline}"\n\n` +
      `#ペルソナRPG #ポテンシャル診断\n` +
      appUrl
  );
}

// ── Page ───────────────────────────────────────────────────────────────────

export default function ResultPage() {
  const router = useRouter();

  const [gameState, setGameState] = useState<GameState | null>(null);
  const [playerName, setPlayerName] = useState("勇者");
  const [heroName, setHeroName] = useState("異界の覚醒者");
  const [report, setReport] = useState<AiReport | null>(null);
  const [isLoadingReport, setIsLoadingReport] = useState(false);
  const [copied, setCopied] = useState(false);

  // Load saved state on mount
  useEffect(() => {
    const saved = loadProgress();
    if (!saved || (!saved.isComplete && saved.playLogs.length === 0)) {
      router.replace("/diagnosis");
      return;
    }
    setGameState(saved);
    setPlayerName(sessionStorage.getItem(PLAYER_NAME_KEY) ?? "勇者");
    setHeroName(sessionStorage.getItem(HERO_NAME_KEY) ?? "異界の覚醒者");
  }, [router]);

  // Fetch AI report (streaming) once state is loaded
  useEffect(() => {
    if (!gameState || isLoadingReport || report) return;

    const fetchReport = async () => {
      setIsLoadingReport(true);
      try {
        const res = await fetch("/api/generate-report", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            scores: gameState.totalScores,
            playLogs: gameState.playLogs,
          }),
        });

        if (!res.ok || !res.body) throw new Error("api_error");

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          accumulated += decoder.decode(value, { stream: true });
          // Attempt incremental parse so fields appear as they stream in
          try {
            setReport(JSON.parse(accumulated) as AiReport);
          } catch {
            // Still incomplete JSON — keep accumulating
          }
        }

        // Final parse
        setReport(JSON.parse(accumulated) as AiReport);
      } catch {
        setReport(FALLBACK_REPORT);
      } finally {
        setIsLoadingReport(false);
      }
    };

    fetchReport();
  }, [gameState, isLoadingReport, report]);

  // ── Derived values ───────────────────────────────────────────────────────

  if (!gameState) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <p className="text-amber-400 animate-pulse">覚醒データを読み込んでいる……</p>
      </div>
    );
  }

  const scores: AxisScores = gameState.totalScores;
  const maxScores = buildMaxScores();
  const code = generateCode(scores);

  // Placeholder episode from the last logged scenario (replaced by actual AI in Step 6)
  const lastEpisodeLog = gameState.playLogs[gameState.playLogs.length - 1];
  const episodePlaceholder = lastEpisodeLog
    ? `全5章の試練を乗り越え、${playerName}は伝説の冒険者としてその名を歴史に刻んだ。`
    : "あなたの冒険は今始まったばかりだ。";

  // ── Render ───────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gray-950 text-white pb-16">
      {/* Header */}
      <header className="border-b border-gray-800 px-4 py-4 text-center">
        <p className="text-amber-400 text-xs tracking-widest">✦ PERSONA RPG ✦</p>
        <h1 className="text-xl font-bold mt-1">ポテンシャル覚醒レポート</h1>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-10">
        {/* ── 1. Character card ── */}
        <section>
          <CharacterCard
            code={code}
            heroName={heroName}
            episode={episodePlaceholder}
            playerName={playerName}
          />
        </section>

        {/* ── 2. Potential scores ── */}
        <section className="space-y-5">
          <h2 className="text-lg font-bold text-white">
            ポテンシャルスコア
            <span className="text-gray-500 text-sm font-normal ml-2">6軸</span>
          </h2>

          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-4">
            <PotentialRadar scores={scores} maxScores={maxScores} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {AXIS_KEYS.map((axis) => {
              const level = calcPotentialLevel(scores[axis], maxScores[axis]);
              return (
                <AxisScoreCard
                  key={axis}
                  axis={axis}
                  score={scores[axis]}
                  maxScore={maxScores[axis]}
                  level={level}
                  label={POTENTIAL_LABELS[axis][level]}
                />
              );
            })}
          </div>
        </section>

        {/* ── 3. AI potential report ── */}
        <section className="space-y-5">
          <h2 className="text-lg font-bold text-white">
            AIポテンシャルレポート
            {isLoadingReport && (
              <span className="ml-2 text-amber-400 text-sm font-normal animate-pulse">
                AIが汝の行動を読み解いている……
              </span>
            )}
          </h2>

          {/* Headline */}
          <div className="bg-gray-800/60 border border-gray-700 rounded-xl px-5 py-4">
            {report?.headline ? (
              <p className="text-amber-300 text-xl font-bold leading-snug">
                {report.headline}
              </p>
            ) : (
              <div className="h-7 bg-gray-700 rounded animate-pulse w-3/4" />
            )}
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <p className="text-xs text-gray-500 font-medium tracking-wider">総合解説</p>
            {report?.summary ? (
              <p className="text-gray-200 leading-relaxed text-sm">{report.summary}</p>
            ) : (
              <div className="space-y-2">
                <div className="h-4 bg-gray-800 rounded animate-pulse" />
                <div className="h-4 bg-gray-800 rounded animate-pulse w-4/5" />
              </div>
            )}
          </div>

          {/* Strong points */}
          <div className="space-y-2">
            <p className="text-xs text-gray-500 font-medium tracking-wider">あなたの強み</p>
            {report?.strongPoints ? (
              <div className="flex flex-wrap gap-2">
                {report.strongPoints.map((point) => (
                  <span
                    key={point}
                    className="bg-amber-500/15 border border-amber-500/30 text-amber-300 text-sm px-3 py-1 rounded-full"
                  >
                    {point}
                  </span>
                ))}
              </div>
            ) : (
              <div className="flex gap-2">
                {[80, 60, 70].map((w) => (
                  <div
                    key={w}
                    className="h-7 bg-gray-800 rounded-full animate-pulse"
                    style={{ width: `${w}px` }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Fit roles */}
          <div className="space-y-2">
            <p className="text-xs text-gray-500 font-medium tracking-wider">最適な職種・役割</p>
            {report?.fitRoles ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {report.fitRoles.map((role) => (
                  <div
                    key={role}
                    className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-center"
                  >
                    <p className="text-white text-sm font-medium">{role}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-14 bg-gray-800 rounded-xl animate-pulse" />
                ))}
              </div>
            )}
          </div>

          {/* Growth advice */}
          <div className="space-y-2">
            <p className="text-xs text-gray-500 font-medium tracking-wider">
              現実でポテンシャルを発揮するために
            </p>
            {report?.growthAdvice ? (
              <blockquote className="border-l-4 border-amber-600 pl-4 py-1">
                <p className="text-gray-200 text-sm leading-relaxed italic">
                  {report.growthAdvice}
                </p>
              </blockquote>
            ) : (
              <div className="border-l-4 border-gray-700 pl-4 space-y-2">
                <div className="h-4 bg-gray-800 rounded animate-pulse" />
                <div className="h-4 bg-gray-800 rounded animate-pulse w-3/4" />
              </div>
            )}
          </div>
        </section>

        {/* ── 4. Share ── */}
        <section className="space-y-4">
          <div className="border-t border-gray-800 pt-8">
            <p className="text-amber-500 text-xs tracking-widest text-center mb-6">
              ✦ SHARE YOUR POTENTIAL ✦
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              {/* X share — links to landing page so followers can take the diagnosis */}
              {report ? (
                <a
                  href={`https://twitter.com/intent/tweet?text=${buildShareText(
                    heroName,
                    code,
                    report.headline
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-black border border-gray-700 hover:border-gray-500 text-white font-bold py-3 rounded-xl transition-colors text-sm"
                >
                  <span>𝕏</span>
                  <span>でシェアする</span>
                </a>
              ) : (
                <button
                  disabled
                  className="flex-1 flex items-center justify-center gap-2 bg-black border border-gray-800 text-gray-600 font-bold py-3 rounded-xl text-sm cursor-not-allowed"
                >
                  <span>𝕏</span>
                  <span>レポート生成後にシェア可能</span>
                </button>
              )}

              {/* URL copy — copies the result page URL for direct sharing */}
              <button
                onClick={async () => {
                  await navigator.clipboard.writeText(window.location.href);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2500);
                }}
                className="flex-1 flex items-center justify-center gap-2 bg-gray-800 border border-gray-700 hover:border-amber-800 hover:bg-gray-700 text-white font-bold py-3 rounded-xl transition-colors text-sm"
              >
                {copied ? (
                  <><span>✓</span><span>コピーしました</span></>
                ) : (
                  <><span>🔗</span><span>URLをコピー</span></>
                )}
              </button>
            </div>

            {report && (
              <p className="text-gray-700 text-xs text-center mt-3 leading-relaxed">
                「𝕏 でシェア」はランディングページを、「URLをコピー」はこの結果ページを共有します
              </p>
            )}
          </div>

          <button
            onClick={() => router.push("/diagnosis")}
            className="w-full text-gray-600 hover:text-gray-300 text-sm py-2 transition-colors"
          >
            もう一度診断する →
          </button>
        </section>
      </main>
    </div>
  );
}
