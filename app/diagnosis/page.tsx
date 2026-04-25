"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { clearProgress } from "@/lib/session";
import { SCENARIOS } from "@/lib/scenarios";

export const PLAYER_NAME_KEY = "persona_rpg_player_name";

export default function DiagnosisPage() {
  const router = useRouter();
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    sessionStorage.setItem(PLAYER_NAME_KEY, trimmed);
    clearProgress();
    router.push(`/diagnosis/${SCENARIOS[0].id}`);
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <p className="text-amber-400 text-xs tracking-widest mb-4">✦ PERSONA RPG ✦</p>
          <h1 className="text-3xl font-bold text-white mb-3">冒険者登録</h1>
          <p className="text-gray-400 text-sm leading-relaxed">
            あなたの名前を入力してください。
            <br />
            異世界での呼び名となります。
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="あなたの名前を入力..."
            maxLength={20}
            autoFocus
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full bg-amber-500 hover:bg-amber-400 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed text-gray-950 font-bold py-3 rounded-lg transition-colors"
          >
            転生する →
          </button>
        </form>

        <div className="mt-8 border-t border-gray-800 pt-6 space-y-1 text-center">
          <p className="text-gray-500 text-xs">全 {SCENARIOS.length} 章 · 約15分</p>
          <p className="text-gray-600 text-xs">データは匿名で保存されます</p>
        </div>
      </div>
    </div>
  );
}
