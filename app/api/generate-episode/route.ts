import { anthropic, MODEL } from "@/lib/claude";
import type { AiEpisode } from "@/types";

const FALLBACK_EPISODE: AiEpisode = {
  episode:
    "その決断は仲間の心を揺さぶり、絶望の淵に立たされた状況を一変させた。歴史はこの瞬間を語り継ぐだろう。",
  heroName: "異界の覚醒者",
  nextQuest: "次なる試練へ",
};

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { name, scenarioTitle, choiceLabels, topAxis } = body as {
    name?: string;
    scenarioTitle?: string;
    choiceLabels?: string[];
    topAxis?: string;
  };

  if (!name || !scenarioTitle || !Array.isArray(choiceLabels) || !topAxis) {
    return Response.json({ error: "Missing required fields" }, { status: 400 });
  }

  const prompt = `あなたは異世界転生RPGのナレーターです。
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
}`;

  try {
    const message = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 512,
      messages: [{ role: "user", content: prompt }],
    });

    const text =
      message.content[0].type === "text" ? message.content[0].text.trim() : "";

    const episode = JSON.parse(text) as AiEpisode;
    return Response.json(episode);
  } catch {
    return Response.json(FALLBACK_EPISODE);
  }
}
