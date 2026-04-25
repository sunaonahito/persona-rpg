# ペルソナRPG 試作版 開発プロンプト v2

## あなたへの指示

以下の仕様書に従い、Step 0 から Step 9 を順番に実装してください。
各 Step 完了後に「Step N 完了。次の Step N+1 に進みます」と宣言してから次へ進んでください。
途中で不明な点があれば実装を止めて確認してください。

---

## プロダクト概要

異世界転生RPGを通じてポテンシャル適性検査を行うWebアプリケーションを開発する。

既存の適性検査との根本的な差異：
- 既存：「現在の自分」を測定する
- 本プロダクト：ゲーム内の行動から「なれる自分＝ポテンシャル」を測定する

現実で自信がない人が、異世界という制約なき空間で大胆な選択をする。
その選択こそが本人の抑圧されたポテンシャルの表出である、というコンセプト。

---

## 技術スタック

- Frontend : Next.js 14 (App Router) + TypeScript
- Styling  : Tailwind CSS
- AI       : Anthropic Claude API (claude-sonnet-4-6)
- DB       : Supabase (PostgreSQL)
- Auth     : Supabase Auth（メール認証）
- Deploy   : Vercel

---

## セットアップコマンド

```bash
npx create-next-app@latest persona-rpg --typescript --tailwind --app
cd persona-rpg
npm install @anthropic-ai/sdk @supabase/supabase-js recharts
```

---

## 環境変数（.env.local）

```
ANTHROPIC_API_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## ディレクトリ構成

```
/
├── app/
│   ├── page.tsx
│   ├── diagnosis/
│   │   ├── page.tsx
│   │   ├── [scenarioId]/page.tsx
│   │   └── result/page.tsx
│   └── api/
│       ├── generate-episode/route.ts
│       ├── generate-report/route.ts
│       └── result/[id]/route.ts
├── components/
│   ├── scenario/
│   │   ├── ScenarioCard.tsx
│   │   ├── ChoiceButton.tsx
│   │   └── ProgressBar.tsx
│   └── result/
│       ├── PotentialRadar.tsx
│       ├── AxisScoreCard.tsx
│       └── CharacterCard.tsx
├── lib/
│   ├── scenarios.ts
│   ├── scoring.ts
│   ├── session.ts
│   ├── claude.ts
│   └── supabase.ts
└── types/
    └── index.ts
```

---

## 実装順序

```
Step 0  型定義（types/index.ts）
Step 1  シナリオデータ（lib/scenarios.ts）全5シナリオ×3場面×4択
Step 2  スコアリングロジック（lib/scoring.ts）
Step 3  セッション永続化（lib/session.ts）
Step 4  ゲームプレイ画面（useReducer + sessionStorage）
Step 5  結果表示UI（レーダーチャート + コード生成）
Step 6  Claude API統合（エピソード＋レポート＋fallback）
Step 7  Supabase接続（RLS設定込み）
Step 8  ランディングページ
Step 9  OGPシェア・UIポリッシュ
```

---

## Step 0：型定義（types/index.ts）

最初にこのファイルを完全に実装すること。他のすべてのファイルはこの型に依存する。

```typescript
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
```

---

## Step 1：シナリオデータ（lib/scenarios.ts）

5シナリオ×3場面×4択をすべて省略なく実装すること。

### シナリオ一覧

| ID | テーマ | 章タイトル | 主な測定軸 |
|---|---|---|---|
| crisis-leadership | 危機のリーダーシップ | 第一章：包囲された村 | leadership, risktaking |
| resource-dilemma | 資源配分のジレンマ | 第二章：枯渇する魔石 | planning, empathy |
| alliance-formation | 対人交渉・同盟形成 | 第三章：竜族との外交 | negotiation, empathy |
| unknown-exploration | 未知領域の探索・発明 | 第四章：封印された遺跡 | creativity, planning |
| team-restoration | チーム崩壊の修復 | 第五章：仲間の離反 | empathy, leadership |

### シナリオ遷移フロー

crisis-leadership → resource-dilemma → alliance-formation → unknown-exploration → team-restoration → 総合レポート生成

プレイヤーは5シナリオを固定順でプレイする。各シナリオ完了後にAIエピソードを生成し「次の章へ」ボタンを表示する。所要時間目安：1シナリオ約3分 × 5 ＝ 約15分。

### 実装例（crisis-leadership の場面1）

```typescript
{
  id: "s1",
  scene: "場面 1 ／ 3　　最初の決断",
  situation: `魔王軍の使者が現れた。「3時間以内に村を明け渡せ。抵抗すれば全滅だ」村人たちはパニックになっている。あなたはどう動く？`,
  choices: [
    {
      id: "a", label: "強硬防衛",
      text: "仲間と即座に戦闘態勢を整え、村の防衛線を張る",
      axes: { leadership: 3, risktaking: 3, planning: 1, empathy: 0 }
    },
    {
      id: "b", label: "外交交渉",
      text: "使者と直接交渉の席を設け、条件を引き出す",
      axes: { leadership: 2, risktaking: 1, planning: 2, empathy: 2 }
    },
    {
      id: "c", label: "保護優先",
      text: "村人を安全な洞窟へ避難させながら情報収集する",
      axes: { leadership: 2, risktaking: 0, planning: 3, empathy: 3 }
    },
    {
      id: "d", label: "情報収集",
      text: "一人で偵察に出て敵の実数・装備を確認してから判断する",
      axes: { leadership: 1, risktaking: 2, planning: 3, empathy: 1 }
    }
  ]
}
```

残り4シナリオ×3場面も同じ構造で実装する。世界観は「異世界転生もの」に統一し、村・王国・遺跡・魔物・仲間パーティなどの要素を使うこと。

---

## Step 2：スコアリングロジック（lib/scoring.ts）

MAX_SCOREは固定値ではなく、軸ごとに動的計算すること。

```typescript
import type { AptitudeAxis, AxisScores, Scenario } from "@/types";

export function calcMaxScore(axis: AptitudeAxis, scenarios: Scenario[]): number {
  return scenarios.reduce((total, scenario) => {
    return total + scenario.stages.reduce((stageTotal, stage) => {
      const maxInStage = Math.max(...stage.choices.map(c => c.axes[axis] ?? 0));
      return stageTotal + maxInStage;
    }, 0);
  }, 0);
}

export function calcPotentialLevel(score: number, maxScore: number): "high" | "mid" | "low" {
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

export const INITIAL_SCORES: AxisScores = {
  leadership: 0, risktaking: 0, planning: 0,
  empathy: 0, creativity: 0, negotiation: 0,
};

export const POTENTIAL_LABELS: Record<AptitudeAxis, Record<"high" | "mid" | "low", string>> = {
  leadership:  { high: "ビジョナリーリーダー", mid: "チームプレイヤー",   low: "専門家・実務家"   },
  risktaking:  { high: "起業家・開拓者",       mid: "バランス型推進者",   low: "安定志向の実行者" },
  planning:    { high: "戦略アーキテクト",     mid: "適応型プランナー",   low: "直感型行動者"     },
  empathy:     { high: "人材育成・HR向き",     mid: "バランス型協働者",   low: "タスク特化型"     },
  creativity:  { high: "イノベーター",         mid: "応用力のある実装者", low: "ルール遵守型"     },
  negotiation: { high: "ストラテジック交渉者", mid: "協調型調整者",       low: "直接実行型"       },
};
```

---

## Step 3：セッション永続化（lib/session.ts）

途中でリロードしても状態を復元できるようにすること。

```typescript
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
```

---

## Step 4：ゲームプレイ画面（app/diagnosis/[scenarioId]/page.tsx）

useReducerでGameStateを管理し、変化のたびにsessionStorageへ保存すること。

```typescript
type Action =
  | { type: "SELECT_CHOICE"; choice: Choice; scenario: Scenario }
  | { type: "NEXT_STAGE" }
  | { type: "NEXT_SCENARIO" }
  | { type: "COMPLETE" }
  | { type: "RESTORE"; state: GameState };

function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "SELECT_CHOICE": {
      const newScores = { ...state.totalScores };
      Object.entries(action.choice.axes).forEach(([axis, val]) => {
        newScores[axis as AptitudeAxis] += val ?? 0;
      });
      const log: PlayLog = {
        scenarioId: action.scenario.id,
        stageId: action.scenario.stages[state.stageIndex].id,
        choiceId: action.choice.id,
        choiceLabel: action.choice.label,
        axes: action.choice.axes,
        timestamp: Date.now(),
      };
      return { ...state, totalScores: newScores, playLogs: [...state.playLogs, log] };
    }
    // NEXT_STAGE / NEXT_SCENARIO / COMPLETE / RESTORE も実装すること
    default:
      return state;
  }
}
```

### UX仕様

- 選択後0.5秒のフィードバックアニメーション（選択肢がハイライト）
- 各場面の transition はフェードイン（0.3s）
- 全場面完了後：AIエピソード生成ローディング → エピソード表示 → 「次の章へ」ボタン
- ゲーム中は「現在のシナリオ / 全シナリオ数」と「現在の場面 / 全場面数」を2段で表示
- ローディング中の表示テキスト：「AIが汝の行動を読み解いている……」

---

## Step 5：結果表示UI（app/diagnosis/result/page.tsx）

セクション構成（上から順に）：

1. キャラクターカード
   - generateCode() で生成した4文字コード
   - AI生成の異世界称号（heroName）
   - AI生成の活躍エピソード（episode）

2. ポテンシャルスコア（6軸）
   - rechartsのRadarChartを使用
   - 各軸：スコアバー + calcPotentialLevel() で判定したラベル

3. AIポテンシャルレポート（ストリーミング表示）
   - headline（大見出し）
   - summary（総合解説）
   - strongPoints（強み3点：バッジ形式）
   - fitRoles（最適職種3点：カード形式）
   - growthAdvice（現実へのアドバイス：引用ブロック形式）

4. シェア / 保存
   - X（Twitter）シェアボタン
   - URLコピーボタン

---

## Step 6：Claude API統合

### モデル・クライアント設定（lib/claude.ts）

```typescript
import Anthropic from "@anthropic-ai/sdk";

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export const MODEL = "claude-sonnet-4-6";
```

### エピソード生成（app/api/generate-episode/route.ts）

```typescript
const prompt = `
あなたは異世界転生RPGのナレーターです。
以下のプレイヤーデータをもとに、ゲーム内でのキャラクター活躍エピソードを生成してください。

プレイヤー名: ${name}
シナリオ: ${scenarioTitle}
選択した行動: ${choiceLabels.join(" → ")}
最も高いスコア軸: ${topAxis}

以下のJSON形式のみで返してください（前後のテキスト・バッククォート不要）:
{
  "episode": "活躍エピソード（80文字以内・ゲーム風・臨場感のある文体）",
  "heroName": "この行動パターンから命名した異世界での称号（10文字以内）",
  "nextQuest": "このキャラクターに最適な次のクエスト名（20文字以内）"
}
`;
```

### ポテンシャルレポート生成（app/api/generate-report/route.ts）

ストリーミングで返し、クライアント側でリアルタイム表示すること。

```typescript
const prompt = `
あなたはポテンシャル診断AIです。
以下は、異世界転生RPGゲーム内でのプレイヤーの行動ログです。
現実ではなくゲーム内の選択であるため、これは現在の自分ではなく
「制約を取り払った時に表れる本来のポテンシャル」を示しています。

スコアデータ:
${JSON.stringify(scores)}

行動の軌跡:
${playLogs.map(l => `・${l.scenarioId} / ${l.stageId}: ${l.choiceLabel}`).join("\n")}

以下のJSON形式のみで返してください（前後のテキスト・バッククォート不要）:
{
  "headline": "あなたのポテンシャルを一言で表すキャッチコピー（30文字以内）",
  "summary": "ポテンシャルの総合解説（150文字以内・前向きで具体的に）",
  "strongPoints": ["強み1（20文字以内）", "強み2", "強み3"],
  "fitRoles": ["最適職種1", "最適職種2", "最適職種3"],
  "growthAdvice": "現実でポテンシャルを発揮するための具体的アドバイス（100文字以内）"
}
`;

// Claude APIエラー時のフォールバック（必ず実装すること）
const FALLBACK_REPORT: AiReport = {
  headline: "あなたの可能性は、まだ始まったばかりです",
  summary: "ゲーム内の行動から、あなたの独自の強みが見えてきました。直感的な判断力と状況への適応力が光っています。",
  strongPoints: ["状況への適応力", "独自の判断力", "行動への意志"],
  fitRoles: ["プロジェクトマネージャー", "事業開発", "チームリーダー"],
  growthAdvice: "まず小さな現場でリーダーシップを意識的に試してみましょう。"
};
```

---

## Step 7：Supabase接続

### テーブル定義（Supabase SQL Editor で実行）

```sql
create table diagnosis_sessions (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid references auth.users(id),
  total_scores jsonb not null,
  play_logs    jsonb not null,
  ai_report    jsonb,
  created_at   timestamp default now()
);

alter table diagnosis_sessions enable row level security;

create policy "anyone can insert"
  on diagnosis_sessions for insert
  with check (true);

create policy "users see own sessions"
  on diagnosis_sessions for select
  using (user_id = auth.uid());
```

### 匿名セッション取得（app/api/result/[id]/route.ts）

```typescript
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { data, error } = await supabaseAdmin
    .from("diagnosis_sessions")
    .select("*")
    .eq("id", params.id)
    .single();

  if (error || !data) {
    return Response.json({ error: "Session not found" }, { status: 404 });
  }
  return Response.json(data);
}
```

---

## Step 8：ランディングページ（app/page.tsx）

セクション構成：

1. ヒーローセクション
   - キャッチコピー：「今の自分ではなく、本来の自分を測る」
   - サブコピー：「異世界での選択が、あなたのポテンシャルを証明する」
   - 「転生する → 診断スタート」CTA

2. 既存検査との違い（3カラム）
   - 既存：現在の自分を測る → 本プロダクト：ポテンシャルを引き出す
   - 既存：質問に答える → 本プロダクト：ゲームで自然に行動する
   - 既存：自信がある人が高スコア → 本プロダクト：本来の判断力を測定

3. 5つのシナリオ紹介（カード一覧）

4. 所要時間・プライバシー説明
   - 所要時間：約15分
   - データ：匿名で保存、第三者提供なし

---

## Step 9：OGPシェア・UIポリッシュ

### OGP設定（app/layout.tsx）

```typescript
export const metadata = {
  title: "ペルソナRPG — ポテンシャル適性検査",
  description: "異世界転生RPGでゲームプレイするだけで、あなたの本来のポテンシャルがわかる。",
  openGraph: {
    title: "ペルソナRPG",
    description: "今の自分ではなく、本来の自分を測る適性検査",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};
```

### Xシェアテキスト生成

```typescript
export function buildShareText(heroName: string, code: string, headline: string): string {
  return encodeURIComponent(
    `【異世界での称号：${heroName}】\n` +
    `タイプコード：${code}\n` +
    `"${headline}"\n\n` +
    `#ペルソナRPG #ポテンシャル診断\n` +
    `${process.env.NEXT_PUBLIC_APP_URL}`
  );
}
```

---

## 世界観・UXライティングガイドライン

- 「診断開始」→「転生する」
- 「回答する」→「判断を下す」
- 「結果」→「ポテンシャル覚醒レポート」
- ローディング中 →「AIが汝の行動を読み解いている……」
- シナリオテキストは村・王国・魔物・魔法・仲間パーティの語彙を使う
- 選択肢のラベルは結果画面の「行動の軌跡」にも再表示する
- 「正解はない」ことをUX上で常に示す（どの選択も肯定的にフィードバックする）

---

## 全体的な実装ルール

- 各 Step 完了後に「Step N 完了」と宣言してから次へ進む
- シナリオデータ（Step 1）は5シナリオ×3場面×4択を省略しない
- AIレポートはストリーミングでリアルタイム表示する
- モバイルファーストのレスポンシブデザインにする
- 各APIルートは必ず try/catch と fallback を実装する
- SUPABASE_SERVICE_ROLE_KEY はサーバーサイドのみで使用し、クライアントに渡さない
