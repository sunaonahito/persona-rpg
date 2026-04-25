import { anthropic, MODEL } from "@/lib/claude";
import type { AiReport, AxisScores, PlayLog } from "@/types";

const FALLBACK_REPORT: AiReport = {
  headline: "あなたの可能性は、まだ始まったばかりです",
  summary:
    "ゲーム内の行動から、あなたの独自の強みが見えてきました。直感的な判断力と状況への適応力が光っています。",
  strongPoints: ["状況への適応力", "独自の判断力", "行動への意志"],
  fitRoles: ["プロジェクトマネージャー", "事業開発", "チームリーダー"],
  growthAdvice:
    "まず小さな現場でリーダーシップを意識的に試してみましょう。",
};

function buildPrompt(scores: AxisScores, playLogs: PlayLog[]): string {
  const trajectory = playLogs
    .map((l) => `・${l.scenarioId} / ${l.stageId}: ${l.choiceLabel}`)
    .join("\n");

  return `あなたはポテンシャル診断AIです。
以下は、異世界転生RPGゲーム内でのプレイヤーの行動ログです。
現実ではなくゲーム内の選択であるため、これは現在の自分ではなく
「制約を取り払った時に表れる本来のポテンシャル」を示しています。

スコアデータ:
${JSON.stringify(scores)}

行動の軌跡:
${trajectory}

以下のJSON形式のみで返してください（前後のテキスト・バッククォート不要）:
{
  "headline": "あなたのポテンシャルを一言で表すキャッチコピー（30文字以内）",
  "summary": "ポテンシャルの総合解説（150文字以内・前向きで具体的に）",
  "strongPoints": ["強み1（20文字以内）", "強み2", "強み3"],
  "fitRoles": ["最適職種1", "最適職種2", "最適職種3"],
  "growthAdvice": "現実でポテンシャルを発揮するための具体的アドバイス（100文字以内）"
}`;
}

function fallbackStream(): ReadableStream {
  const encoder = new TextEncoder();
  return new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode(JSON.stringify(FALLBACK_REPORT)));
      controller.close();
    },
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const { scores, playLogs } = body as {
    scores?: AxisScores;
    playLogs?: PlayLog[];
  };

  if (!scores || !Array.isArray(playLogs)) {
    return new Response("Missing required fields", { status: 400 });
  }

  const prompt = buildPrompt(scores, playLogs);
  const encoder = new TextEncoder();

  // Attempt to start the Claude stream before returning a Response so that
  // outer errors (auth failure, network, etc.) are caught and served as a
  // fallback stream rather than a bare 500.
  let claudeStream: ReturnType<typeof anthropic.messages.stream>;
  try {
    claudeStream = anthropic.messages.stream({
      model: MODEL,
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    });
  } catch {
    return new Response(fallbackStream(), {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of claudeStream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
      } catch {
        // Mid-stream error: flush fallback so the client can still parse JSON
        controller.enqueue(encoder.encode(JSON.stringify(FALLBACK_REPORT)));
      } finally {
        controller.close();
      }
    },
    cancel() {
      claudeStream.abort();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
