import type { GameState } from "@/types";
import { INITIAL_SCORES } from "./scoring";

const SESSION_KEY = "persona_rpg_game_state";

export const INITIAL_GAME_STATE: GameState = {
  scenarioIndex: 0,
  stageIndex: 0,
  playLogs: [],
  totalScores: { ...INITIAL_SCORES },
  isComplete: false,
};

export function saveProgress(state: GameState): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
}

export function loadProgress(): GameState | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(SESSION_KEY);
  return raw ? (JSON.parse(raw) as GameState) : null;
}

export function clearProgress(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(SESSION_KEY);
}
