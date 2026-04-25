import Link from "next/link";
import { SCENARIOS } from "@/lib/scenarios";
import type { AptitudeAxis } from "@/types";

// ── Data ───────────────────────────────────────────────────────────────────

const AXIS_LABELS: Record<AptitudeAxis, string> = {
  leadership:  "リーダーシップ",
  risktaking:  "リスク感受性",
  planning:    "計画力",
  empathy:     "共感力",
  creativity:  "創造性",
  negotiation: "交渉力",
};

const COMPARISONS = [
  {
    label: "測定する「自分」",
    before: "現在の自分",
    beforeSub: "制約・自信・経験に縛られた状態",
    after: "ポテンシャル",
    afterSub: "制約を取り払った時に現れる本来の自分",
  },
  {
    label: "回答の方法",
    before: "質問に答える",
    beforeSub: "自己申告のため忖度や自意識が入る",
    after: "ゲームで自然に行動する",
    afterSub: "RPGの選択肢でありのままの判断が出る",
  },
  {
    label: "高スコアになる人",
    before: "自信がある人",
    beforeSub: "自己評価が高い人が有利になりやすい",
    after: "本来の判断力を持つ人",
    afterSub: "ゲーム内の行動がそのまま純粋に反映される",
  },
];

const CHAPTER_NUMBERS = ["Ⅰ", "Ⅱ", "Ⅲ", "Ⅳ", "Ⅴ"];

// ── Page ───────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <div className="bg-gray-950 text-white min-h-screen">

      {/* ── Hero ── */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-4 py-24 text-center overflow-hidden">
        {/* Grid decoration */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#f59e0b 1px, transparent 1px), linear-gradient(90deg, #f59e0b 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Radial glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,rgba(245,158,11,0.08),transparent)]" />

        <div className="relative max-w-3xl mx-auto space-y-8">
          <p className="text-amber-400 text-xs tracking-[0.3em] uppercase">
            ✦ Persona RPG ✦
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight">
            今の自分ではなく、
            <br />
            <span className="text-amber-400">本来の自分</span>を測る。
          </h1>

          <p className="text-gray-400 text-lg sm:text-xl leading-relaxed max-w-xl mx-auto">
            異世界での選択が、あなたのポテンシャルを証明する。
            <br className="hidden sm:block" />
            RPGをプレイするだけで、隠れた適性が見えてくる。
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/diagnosis"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-gray-950 font-bold text-lg px-8 py-4 rounded-xl transition-colors shadow-lg shadow-amber-900/30"
            >
              転生する
              <span aria-hidden>→</span>
            </Link>
            <p className="text-gray-500 text-sm">全5章 · 約15分 · 無料</p>
          </div>
        </div>
      </section>

      {/* ── Comparison ── */}
      <section className="px-4 py-20 border-t border-gray-800">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <p className="text-amber-500 text-xs tracking-widest">WHY PERSONA RPG</p>
            <h2 className="text-2xl sm:text-3xl font-bold">既存の適性検査との違い</h2>
            <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed">
              従来の検査は「今の自分」しか測れない。
              ペルソナRPGは、制約のない異世界で「なれる自分」を引き出す。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPARISONS.map((item) => (
              <div
                key={item.label}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-5"
              >
                <p className="text-amber-500/80 text-xs font-bold tracking-wider">
                  {item.label}
                </p>

                {/* Before */}
                <div className="bg-gray-800/60 rounded-xl p-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500 text-xs">既存検査</span>
                  </div>
                  <p className="text-gray-400 font-semibold">{item.before}</p>
                  <p className="text-gray-600 text-xs leading-relaxed">{item.beforeSub}</p>
                </div>

                {/* Arrow */}
                <div className="flex justify-center text-amber-700">↓</div>

                {/* After */}
                <div className="bg-amber-950/30 border border-amber-900/40 rounded-xl p-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-amber-500 text-xs">ペルソナRPG</span>
                  </div>
                  <p className="text-amber-300 font-semibold">{item.after}</p>
                  <p className="text-amber-900 text-xs leading-relaxed">{item.afterSub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Scenarios ── */}
      <section className="px-4 py-20 border-t border-gray-800">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <p className="text-amber-500 text-xs tracking-widest">5 CHAPTERS</p>
            <h2 className="text-2xl sm:text-3xl font-bold">5つの試練</h2>
            <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed">
              魔王軍の侵攻から竜族との外交まで、各章が異なる適性軸を測定する。
              あなたはどんな判断を下すのか。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SCENARIOS.map((scenario, i) => (
              <div
                key={scenario.id}
                className="group bg-gray-900 border border-gray-800 hover:border-amber-900/60 rounded-2xl p-6 transition-colors space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-amber-700 text-xs font-black tracking-widest">
                      CHAPTER {CHAPTER_NUMBERS[i]}
                    </span>
                    <h3 className="text-white font-bold mt-0.5 leading-snug">
                      {scenario.chapter}
                    </h3>
                  </div>
                  <span className="text-gray-700 text-2xl font-black leading-none shrink-0">
                    {CHAPTER_NUMBERS[i]}
                  </span>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                  {scenario.setup}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {scenario.primaryAxes.map((axis) => (
                    <span
                      key={axis}
                      className="bg-amber-500/10 border border-amber-500/20 text-amber-400/80 text-xs px-2.5 py-1 rounded-full"
                    >
                      {AXIS_LABELS[axis]}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/diagnosis"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold px-8 py-4 rounded-xl transition-colors"
            >
              すべての試練に挑む →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-800 px-4 py-12">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <p className="text-amber-400 text-sm font-bold tracking-wider">✦ PERSONA RPG</p>
            <p className="text-gray-600 text-xs">異世界転生RPGで本来のポテンシャルを測る</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 text-xs text-gray-500">
            <div className="space-y-1 text-center">
              <p className="text-gray-300 font-semibold">約15分</p>
              <p>所要時間の目安</p>
            </div>
            <div className="space-y-1 text-center">
              <p className="text-gray-300 font-semibold">匿名保存</p>
              <p>個人情報は不要</p>
            </div>
            <div className="space-y-1 text-center">
              <p className="text-gray-300 font-semibold">第三者提供なし</p>
              <p>データはあなただけのもの</p>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
