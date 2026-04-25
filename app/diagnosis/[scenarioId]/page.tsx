"use client";

import { useReducer, useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { SCENARIOS, getScenarioById } from "@/lib/scenarios";
import { saveProgress, loadProgress, INITIAL_GAME_STATE } from "@/lib/session";
import type { AiEpisode, AptitudeAxis, Choice, GameState, PlayLog, Scenario } from "@/types";
import { PLAYER_NAME_KEY } from "../page";

export const HERO_NAME_KEY = "persona_rpg_hero_name";

// ── Reducer ────────────────────────────────────────────────────────────────

type Action =
  | { type: "SELECT_CHOICE"; choice: Choice; scenario: Scenario }
  | { type: "RESTORE"; state: GameState };

function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "SELECT_CHOICE": {
      const newScores = { ...state.totalScores };
      (Object.entries(action.choice.axes) as [AptitudeAxis, number][]).forEach(
        ([axis, val]) => { newScores[axis] += val ?? 0; }
      );
      const log: PlayLog = {
        scenarioId: action.scenario.id,
        stageId: action.scenario.stages[state.stageIndex].id,
        choiceId: action.choice.id,
        choiceLabel: action.choice.label,
        axes: action.choice.axes,
        timestamp: Date.now(),
      };
      return {
        ...state,
        totalScores: newScores,
        playLogs: [...state.playLogs, log],
        stageIndex: state.stageIndex + 1,
      };
    }
    case "RESTORE":
      return action.state;
    default:
      return state;
  }
}

// ── Page ───────────────────────────────────────────────────────────────────

export default function ScenarioPage() {
  const { scenarioId } = useParams<{ scenarioId: string }>();
  const router = useRouter();

  const scenario = getScenarioById(scenarioId);
  const scenarioIndexInList = SCENARIOS.findIndex((s) => s.id === scenarioId);

  const [state, dispatch] = useReducer(gameReducer, INITIAL_GAME_STATE);
  const [initialized, setInitialized] = useState(false);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [stageVisible, setStageVisible] = useState(true);
  const [episode, setEpisode] = useState<AiEpisode | null>(null);
  const [isLoadingEpisode, setIsLoadingEpisode] = useState(false);

  // Restore state from sessionStorage on mount.
  // If the saved scenarioIndex doesn't match the URL, reset stageIndex to 0
  // so mid-scenario state from a previous scenario doesn't bleed through.
  useEffect(() => {
    const saved = loadProgress();
    if (saved) {
      const savedScenarioId =
        saved.scenarioIndex < SCENARIOS.length
          ? SCENARIOS[saved.scenarioIndex].id
          : null;
      const restoredState =
        savedScenarioId !== scenarioId
          ? { ...saved, stageIndex: 0 }
          : saved;
      dispatch({ type: "RESTORE", state: restoredState });
    }
    setInitialized(true);
  }, [scenarioId]);

  // Persist to sessionStorage whenever state changes after initialization
  useEffect(() => {
    if (initialized) saveProgress(state);
  }, [state, initialized]);

  const scenarioComplete =
    initialized && !!scenario && state.stageIndex >= scenario.stages.length;

  // Fetch AI episode once the scenario is complete
  useEffect(() => {
    if (!initialized || !scenarioComplete || episode !== null || isLoadingEpisode || !scenario) {
      return;
    }

    const fetchEpisode = async () => {
      setIsLoadingEpisode(true);
      try {
        const playerName = sessionStorage.getItem(PLAYER_NAME_KEY) ?? "勇者";
        const choiceLabels = state.playLogs
          .filter((l) => l.scenarioId === scenarioId)
          .map((l) => l.choiceLabel);
        const topAxis = (
          Object.entries(state.totalScores) as [AptitudeAxis, number][]
        ).sort(([, a], [, b]) => b - a)[0][0];

        const res = await fetch("/api/generate-episode", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: playerName,
            scenarioTitle: scenario.title,
            choiceLabels,
            topAxis,
          }),
        });

        if (!res.ok) throw new Error("api_error");
        const ep = await res.json() as AiEpisode;
        sessionStorage.setItem(HERO_NAME_KEY, ep.heroName);
        setEpisode(ep);
      } catch {
        setEpisode({
          episode: `${scenario.chapter}にて、あなたは幾多の困難な決断を下し、その試練を乗り越えた。その行動は仲間たちの心に深く刻まれている。`,
          heroName: "異界の覚醒者",
          nextQuest: "次なる試練へ",
        });
      } finally {
        setIsLoadingEpisode(false);
      }
    };

    fetchEpisode();
  }, [initialized, scenarioComplete, episode, isLoadingEpisode, scenario, scenarioId, state.playLogs, state.totalScores]);

  // Select a choice: 500ms highlight → fade out (300ms) → advance → fade in
  const handleChoiceSelect = useCallback(
    (choice: Choice) => {
      if (selectedChoiceId !== null || !scenario) return;
      setSelectedChoiceId(choice.id);
      setTimeout(() => {
        setStageVisible(false);
        setTimeout(() => {
          dispatch({ type: "SELECT_CHOICE", choice, scenario });
          setSelectedChoiceId(null);
          setStageVisible(true);
        }, 300);
      }, 500);
    },
    [selectedChoiceId, scenario]
  );

  // Navigate to next scenario (or result page). Save state explicitly before
  // navigating so the next page reads the updated scenarioIndex immediately.
  const handleNextChapter = useCallback(() => {
    const isLast = scenarioIndexInList === SCENARIOS.length - 1;
    if (isLast) {
      saveProgress({ ...state, isComplete: true });
      router.push("/diagnosis/result");
    } else {
      saveProgress({ ...state, scenarioIndex: scenarioIndexInList + 1, stageIndex: 0 });
      router.push(`/diagnosis/${SCENARIOS[scenarioIndexInList + 1].id}`);
    }
  }, [state, scenarioIndexInList, router]);

  // ── Early returns ─────────────────────────────────────────────────────────

  if (!scenario) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <p className="text-gray-400">シナリオが見つかりません</p>
      </div>
    );
  }

  if (!initialized) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <p className="text-amber-400 animate-pulse">読み込み中…</p>
      </div>
    );
  }

  const currentStage = scenarioComplete ? null : scenario.stages[state.stageIndex];
  const scenarioNumber = scenarioIndexInList + 1;

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* ── Progress header ── */}
      <header className="sticky top-0 z-10 bg-gray-950/90 backdrop-blur border-b border-gray-800 px-4 py-3">
        <div className="max-w-2xl mx-auto space-y-2">
          {/* Scenario progress */}
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span className="truncate">{scenario.chapter}</span>
            <span className="ml-4 shrink-0">
              シナリオ {scenarioNumber} / {SCENARIOS.length}
            </span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-1">
            <div
              className="bg-amber-500 h-1 rounded-full transition-all duration-500"
              style={{ width: `${(scenarioNumber / SCENARIOS.length) * 100}%` }}
            />
          </div>

          {/* Stage progress — hidden when scenario is complete */}
          {!scenarioComplete && (
            <>
              <div className="flex items-center justify-between text-xs text-gray-600 pt-0.5">
                <span>
                  場面 {state.stageIndex + 1} / {scenario.stages.length}
                </span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-0.5">
                <div
                  className="bg-amber-800 h-0.5 rounded-full transition-all duration-500"
                  style={{
                    width: `${(state.stageIndex / scenario.stages.length) * 100}%`,
                  }}
                />
              </div>
            </>
          )}
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 pb-16">
        {/* ── Episode section (scenario complete) ── */}
        {scenarioComplete && (
          <div className="space-y-6">
            {isLoadingEpisode ? (
              <div className="text-center py-24">
                <p className="text-amber-400 text-lg animate-pulse mb-2">
                  AIが汝の行動を読み解いている……
                </p>
                <p className="text-gray-600 text-sm">しばらくお待ちください</p>
              </div>
            ) : episode ? (
              <>
                <div className="text-center mb-6">
                  <p className="text-amber-500 text-xs tracking-widest mb-2">
                    ✦ CHAPTER COMPLETE ✦
                  </p>
                  <h2 className="text-2xl font-bold">{scenario.chapter}</h2>
                </div>

                <div className="bg-gray-800/60 border border-amber-900/40 rounded-xl p-6 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                      ✦
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">異世界での称号</p>
                      <p className="text-amber-400 font-bold text-lg">{episode.heroName}</p>
                    </div>
                  </div>

                  <p className="text-gray-200 leading-relaxed border-l-2 border-amber-700 pl-4 text-sm">
                    {episode.episode}
                  </p>

                  <p className="text-xs text-gray-500 text-right">
                    次のクエスト：{episode.nextQuest}
                  </p>
                </div>

                <button
                  onClick={handleNextChapter}
                  className="w-full bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-gray-950 font-bold py-4 rounded-xl transition-colors text-base"
                >
                  {scenarioIndexInList === SCENARIOS.length - 1
                    ? "ポテンシャル覚醒レポートを見る →"
                    : `第${scenarioNumber + 1}章へ進む →`}
                </button>
              </>
            ) : null}
          </div>
        )}

        {/* ── Stage section ── */}
        {!scenarioComplete && currentStage && (
          <div
            className={`space-y-6 transition-opacity duration-300 ${
              stageVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Prologue — shown only on the first stage */}
            {state.stageIndex === 0 && (
              <div className="bg-gray-900 border border-gray-700/60 rounded-lg px-5 py-4 text-sm text-gray-400 leading-relaxed">
                <p className="text-amber-500/80 text-xs font-bold mb-2 tracking-wider">
                  PROLOGUE
                </p>
                {scenario.setup}
              </div>
            )}

            {/* Scene label */}
            <p className="text-xs text-gray-600 tracking-wide">{currentStage.scene}</p>

            {/* Situation */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl px-5 py-5">
              <p className="text-gray-100 leading-relaxed text-sm">{currentStage.situation}</p>
            </div>

            {/* Choices */}
            <div className="space-y-3">
              <p className="text-xs text-gray-500">── あなたはどう動く？</p>
              {currentStage.choices.map((choice) => {
                const isSelected = selectedChoiceId === choice.id;
                const otherSelected = selectedChoiceId !== null && !isSelected;
                return (
                  <button
                    key={choice.id}
                    onClick={() => handleChoiceSelect(choice)}
                    disabled={selectedChoiceId !== null}
                    className={`w-full text-left rounded-xl border px-5 py-4 transition-all duration-200 ${
                      isSelected
                        ? "bg-amber-500 border-amber-400 text-gray-950 scale-[1.02] shadow-lg shadow-amber-900/30"
                        : otherSelected
                        ? "bg-gray-800/20 border-gray-800 text-gray-600 opacity-40"
                        : "bg-gray-800/60 border-gray-700 text-gray-100 hover:border-amber-700 hover:bg-gray-700/60 cursor-pointer"
                    }`}
                  >
                    <span
                      className={`block text-xs font-bold mb-1 ${
                        isSelected ? "text-gray-800" : "text-amber-500/70"
                      }`}
                    >
                      {choice.label}
                    </span>
                    <span className="block text-sm leading-relaxed">{choice.text}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-gray-700 text-center pt-2">
              正解はありません。あなたの直感で判断してください。
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
