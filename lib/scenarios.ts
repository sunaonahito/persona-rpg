import type { Scenario } from "@/types";

export const SCENARIOS: Scenario[] = [
  {
    id: "crisis-leadership",
    title: "危機のリーダーシップ",
    chapter: "第一章：包囲された村",
    theme: "危機対応とリーダーシップ",
    setup:
      "異世界に転生してひと月。辺境の村エルダミアに身を落ち着けたあなたは、" +
      "農作業を手伝いながら平穏な日々を送っていた。" +
      "しかしある朝、遠くから黒煙が立ち上り、村の物見台から絶叫が響いた。" +
      "魔王軍の先遣隊がこの村を標的にしていた——。",
    primaryAxes: ["leadership", "risktaking"],
    stages: [
      {
        id: "s1",
        scene: "場面 1 ／ 3　　最初の決断",
        situation:
          "魔王軍の使者が村の正門に現れた。「3時間以内に村を明け渡せ。抵抗すれば全滅だ」" +
          "村人たちはパニックに陥り、広場に集まって泣き叫んでいる。" +
          "ただ一人、あなただけが冷静に状況を見渡せている。あなたはどう動く？",
        choices: [
          {
            id: "a",
            label: "強硬防衛",
            text: "仲間と即座に戦闘態勢を整え、村の四方に防衛線を張る",
            axes: { leadership: 3, risktaking: 3, planning: 1, empathy: 0 },
          },
          {
            id: "b",
            label: "外交交渉",
            text: "使者と直接交渉の席を設け、降伏条件と猶予の延長を引き出す",
            axes: { leadership: 2, risktaking: 1, planning: 2, empathy: 2 },
          },
          {
            id: "c",
            label: "保護優先",
            text: "まず村人を山奥の洞窟へ誘導しながら敵の動向を探る",
            axes: { leadership: 2, risktaking: 0, planning: 3, empathy: 3 },
          },
          {
            id: "d",
            label: "情報収集",
            text: "一人で敵陣に近づき、兵数・装備・指揮系統を確認してから判断する",
            axes: { leadership: 1, risktaking: 2, planning: 3, empathy: 1 },
          },
        ],
      },
      {
        id: "s2",
        scene: "場面 2 ／ 3　　崩れかける意志",
        situation:
          "緊張が続く中、村の長老が広場に立ち上がった。" +
          "「もはや抗う力はない。白旗を掲げ、命だけでも守ろう」" +
          "その言葉に村人の半数が頷きかける。あなたの判断次第で流れが決まる。どう動く？",
        choices: [
          {
            id: "a",
            label: "指揮継続",
            text: "長老の発言を毅然と退け、自分が全責任を負うと宣言して指揮を続ける",
            axes: { leadership: 3, risktaking: 2, planning: 1, empathy: 0 },
          },
          {
            id: "b",
            label: "合議決断",
            text: "長老・仲間・村人代表を集めて緊急会議を開き、全員で方針を決める",
            axes: { leadership: 2, risktaking: 0, planning: 2, empathy: 3 },
          },
          {
            id: "c",
            label: "分散脱出",
            text: "降伏派と抵抗派に分かれて動くよう提案し、それぞれに脱出ルートを確保する",
            axes: { leadership: 1, risktaking: 1, planning: 3, empathy: 2 },
          },
          {
            id: "d",
            label: "単身潜入",
            text: "長老に場を任せる素振りを見せつつ、自分は単身で敵の本陣へ潜入し交渉カードを探す",
            axes: { leadership: 2, risktaking: 3, planning: 2, empathy: 0 },
          },
        ],
      },
      {
        id: "s3",
        scene: "場面 3 ／ 3　　決戦の瞬間",
        situation:
          "猶予の3時間が切れた。魔王軍が隊列を組んで村へ向かい始めた。" +
          "仲間たちは武器を握りしめ、あなたの号令を待っている。" +
          "これが最後の決断だ——あなたはどう行動する？",
        choices: [
          {
            id: "a",
            label: "全軍指揮",
            text: "村の中央で高台に立ち、全員に役割を割り当てて一斉に動かす",
            axes: { leadership: 3, risktaking: 1, planning: 2, empathy: 1 },
          },
          {
            id: "b",
            label: "先頭突撃",
            text: "誰より先に敵陣へ飛び込み、自らが盾となって仲間に活路を開く",
            axes: { leadership: 2, risktaking: 3, planning: 0, empathy: 1 },
          },
          {
            id: "c",
            label: "計画実行",
            text: "事前に立案した段階的防衛プランを淡々と実行し、消耗を最小限に抑える",
            axes: { leadership: 2, risktaking: 1, planning: 3, empathy: 1 },
          },
          {
            id: "d",
            label: "鼓舞統率",
            text: "全員に語りかけ「生きて帰ろう」と誓い合わせ、士気を一点に束ねてから動く",
            axes: { leadership: 2, risktaking: 1, planning: 1, empathy: 3 },
          },
        ],
      },
    ],
  },
  {
    id: "resource-dilemma",
    title: "資源配分のジレンマ",
    chapter: "第二章：枯渇する魔石",
    theme: "希少資源の分配と共感的意思決定",
    setup:
      "エルダミア防衛の功績が認められ、あなたは王都ヴァルトスに招かれた。" +
      "しかし王都は深刻な問題を抱えていた。魔法文明を支える動力源「魔石」が急速に枯渇し、" +
      "医療・農業・軍備のどこかを削らなければ王国全体が立ち行かなくなるという。" +
      "国王は配分計画の立案をあなたに一任した——。",
    primaryAxes: ["planning", "empathy"],
    stages: [
      {
        id: "s1",
        scene: "場面 1 ／ 3　　優先順位の決断",
        situation:
          "手元の魔石は残り30日分。医療院・農村・城壁魔法の三者がそれぞれ「自分たちが最優先だ」と訴えている。" +
          "このままでは誰にも十分に配れない。あなたはまず何をする？",
        choices: [
          {
            id: "a",
            label: "数値で判断",
            text: "死者数・生産量・防衛コストを試算し、費用対効果の高い順に配分比率を決める",
            axes: { planning: 3, empathy: 0, leadership: 1, risktaking: 1 },
          },
          {
            id: "b",
            label: "現場調査",
            text: "三者の現場を自ら歩いて回り、実際に苦しんでいる人の声を聞いてから優先順位を考える",
            axes: { planning: 1, empathy: 3, leadership: 1, risktaking: 0 },
          },
          {
            id: "c",
            label: "段階配分",
            text: "今後10日・20日・30日の三段階に分け、状況が変化するたびに配分を見直せる計画を立てる",
            axes: { planning: 3, empathy: 1, leadership: 2, risktaking: 1 },
          },
          {
            id: "d",
            label: "代替探索",
            text: "三者への配分を議論する前に、まず代替エネルギー源や節約策がないか専門家に問い合わせる",
            axes: { planning: 2, empathy: 1, leadership: 1, risktaking: 2 },
          },
        ],
      },
      {
        id: "s2",
        scene: "場面 2 ／ 3　　悲鳴の届く夜",
        situation:
          "計画を進めていた深夜、医療院から使者が飛び込んできた。" +
          "「魔石不足で重症患者の治癒魔法が維持できない。今夜だけでも追加をくれなければ死者が出る」" +
          "しかし農村への配分を削れば来月の収穫が半減する。あなたはどう動く？",
        choices: [
          {
            id: "a",
            label: "緊急転用",
            text: "農村分から今夜の緊急分を一時転用し、明日改めて補填策を考える",
            axes: { planning: 1, empathy: 3, leadership: 2, risktaking: 2 },
          },
          {
            id: "b",
            label: "原則維持",
            text: "計画を変えれば他がほころぶと説明し、医療院には魔石を使わない応急処置で対応させる",
            axes: { planning: 3, empathy: 0, leadership: 2, risktaking: 1 },
          },
          {
            id: "c",
            label: "全員招集",
            text: "深夜でも三者の代表を王城に集め、現状を共有して全員で譲り合える落としどころを探す",
            axes: { planning: 2, empathy: 3, leadership: 3, risktaking: 0 },
          },
          {
            id: "d",
            label: "自己犠牲",
            text: "王族の儀礼用魔石を無断で流用し、今夜の命だけは救う。責任は後で自分が取る",
            axes: { planning: 0, empathy: 2, leadership: 1, risktaking: 3 },
          },
        ],
      },
      {
        id: "s3",
        scene: "場面 3 ／ 3　　新鉱脈の条件",
        situation:
          "危機をなんとか乗り越えた翌朝、探索隊から朗報が届いた。山岳地帯に未発掘の魔石鉱脈を発見した。" +
          "しかし採掘には山岳民族の集落を移住させる必要がある。民族の長は「先祖の土地は譲れない」と拒む。" +
          "あなたはどう交渉・判断する？",
        choices: [
          {
            id: "a",
            label: "補償提示",
            text: "移住先の土地・住居・10年分の食料を保証する具体的な補償パッケージを提示する",
            axes: { planning: 3, empathy: 2, negotiation: 2, leadership: 1 },
          },
          {
            id: "b",
            label: "共同採掘",
            text: "移住させず、民族が採掘の管理権を持つ共同採掘方式を提案する",
            axes: { planning: 2, empathy: 3, negotiation: 3, risktaking: 1 },
          },
          {
            id: "c",
            label: "採掘断念",
            text: "民族の意志を尊重してこの鉱脈はあきらめ、別の節約策・代替策に全力を注ぐ",
            axes: { planning: 2, empathy: 3, leadership: 1, risktaking: 0 },
          },
          {
            id: "d",
            label: "期限交渉",
            text: "まず3年間の試験採掘だけ許可してもらい、その間に双方が納得できる長期案を共同で設計する",
            axes: { planning: 3, empathy: 2, negotiation: 2, risktaking: 1 },
          },
        ],
      },
    ],
  },
  {
    id: "alliance-formation",
    title: "対人交渉・同盟形成",
    chapter: "第三章：竜族との外交",
    theme: "異文化理解と交渉による同盟構築",
    setup:
      "魔石危機を乗り越えた王国に、新たな脅威が迫っていた。魔王軍の主力部隊が北方から南下を始め、" +
      "王国軍だけでは防ぎきれない。唯一の活路は、北の山脈に棲む竜族との同盟だ。" +
      "しかし竜族は千年以上人間を拒絶し続けており、交渉に失敗すれば開戦も辞さないという。" +
      "国王はあなたを全権大使として竜族の長・フォルカスのもとへ送り出した——。",
    primaryAxes: ["negotiation", "empathy"],
    stages: [
      {
        id: "s1",
        scene: "場面 1 ／ 3　　最初の謁見",
        situation:
          "竜族の長フォルカスは玉座で腕を組んだまま、あなたを一瞥した。" +
          "「人間が同盟などと笑わせる。貴様らが我らの山を汚染した歴史を忘れたか」" +
          "怒りは本物だ。まず何を言うべきか——最初の一手があなたの信頼度を決める。",
        choices: [
          {
            id: "a",
            label: "過去を謝罪",
            text: "過去の人間の所業について率直に謝罪し、その上でこちらの立場を話す",
            axes: { negotiation: 2, empathy: 3, leadership: 1, risktaking: 1 },
          },
          {
            id: "b",
            label: "共通の敵",
            text: "「魔王軍はあなた方の山も焼く」と共通の脅威を提示し、利害の一致を訴える",
            axes: { negotiation: 3, empathy: 1, planning: 2, risktaking: 1 },
          },
          {
            id: "c",
            label: "対等な敬意",
            text: "謝罪も弁解もせず「あなた方の力を借りたいのではなく、共に戦いたい」と対等に語りかける",
            axes: { negotiation: 2, empathy: 2, leadership: 2, risktaking: 2 },
          },
          {
            id: "d",
            label: "沈黙で聞く",
            text: "何も言わずにフォルカスの怒りを最後まで聞き、まず相手に全部話させる",
            axes: { negotiation: 1, empathy: 3, planning: 1, risktaking: 0 },
          },
        ],
      },
      {
        id: "s2",
        scene: "場面 2 ／ 3　　若竜の反乱",
        situation:
          "フォルカスが交渉を続ける意向を示した直後、若竜の一団が割り込んできた。" +
          "「長よ、人間を信じるな！　奴らは交渉を装って山脈の地形を探っているはずだ」" +
          "若竜たちの瞳に殺気が宿る。場の空気が一変した。あなたはどう対処する？",
        choices: [
          {
            id: "a",
            label: "透明性を示す",
            text: "持参した地図・装備をすべて床に広げ「隠すものは何もない」と全情報を開示する",
            axes: { negotiation: 3, empathy: 2, risktaking: 2, leadership: 1 },
          },
          {
            id: "b",
            label: "若竜に共感",
            text: "「あなた方が疑うのは当然だ。私が竜族なら同じことを言った」と若竜の怒りを肯定する",
            axes: { negotiation: 2, empathy: 3, leadership: 1, risktaking: 1 },
          },
          {
            id: "c",
            label: "長に委ねる",
            text: "フォルカスに目を向け「判断はあなたに委ねます」と権威ある長への敬意を示す",
            axes: { negotiation: 2, empathy: 2, leadership: 0, planning: 2 },
          },
          {
            id: "d",
            label: "若竜と直談判",
            text: "フォルカスの許可を得て若竜たちと別室で直接話し合い、彼らの不信の根を聞き出す",
            axes: { negotiation: 3, empathy: 3, leadership: 2, risktaking: 2 },
          },
        ],
      },
      {
        id: "s3",
        scene: "場面 3 ／ 3　　同盟の対価",
        situation:
          "フォルカスが低い声で言った。「同盟を結ぶなら、対価が必要だ。" +
          "魔王を倒した後、人間は北の山脈に永遠に立ち入らないと誓え。" +
          "そして誓いを破った者は竜族が直接裁く権限を認めよ」" +
          "条件は王国法と相容れない部分を含む。あなたはどう応じる？",
        choices: [
          {
            id: "a",
            label: "全条件受諾",
            text: "「誓います」と即答する。王国への説明は自分が帰還後に責任を持って行う",
            axes: { negotiation: 1, empathy: 2, risktaking: 3, leadership: 2 },
          },
          {
            id: "b",
            label: "条件を再設計",
            text: "「立ち入り禁止」を「事前承認制」に、「直接裁く」を「共同審判」に言い換えて対案を出す",
            axes: { negotiation: 3, empathy: 2, planning: 3, leadership: 1 },
          },
          {
            id: "c",
            label: "真意を問う",
            text: "「なぜその条件が必要なのか教えてください」とフォルカスの本当の懸念を掘り下げる",
            axes: { negotiation: 2, empathy: 3, planning: 1, risktaking: 0 },
          },
          {
            id: "d",
            label: "段階的合意",
            text: "「戦時中は完全同盟、戦後の条件は共に生き延びてから改めて話し合おう」と期限付き提案をする",
            axes: { negotiation: 3, empathy: 2, planning: 2, risktaking: 1 },
          },
        ],
      },
    ],
  },
  {
    id: "unknown-exploration",
    title: "未知領域の探索・発明",
    chapter: "第四章：封印された遺跡",
    theme: "未知への探究と創造的問題解決",
    setup:
      "竜族との同盟が成立し、魔王軍との決戦準備が始まった。しかし戦力差は依然として大きい。" +
      "そのとき竜族の古文書に一行の記述が見つかった。" +
      "「北の山中に眠る古代遺跡には、魔王をも封じた禁断の魔法陣が刻まれている」" +
      "遺跡は何重もの封印に覆われており、踏み込んだ者は誰も帰ってこなかったという。" +
      "あなたは解読班を率い、封印の扉の前に立った——。",
    primaryAxes: ["creativity", "planning"],
    stages: [
      {
        id: "s1",
        scene: "場面 1 ／ 3　　封印の扉",
        situation:
          "遺跡の入口に巨大な石扉がそびえる。扉には六種の紋様が刻まれ、中央に古代語で一文。" +
          "「真実を映す鏡のみが道を開く」解読班は首をひねるばかり。" +
          "日没まであと2時間。あなたはどのようにアプローチする？",
        choices: [
          {
            id: "a",
            label: "逆転発想",
            text: "「鏡で映す」を文字通りに取り、持参した鏡を扉に当てて紋様の反射パターンを観察する",
            axes: { creativity: 3, planning: 1, risktaking: 2, empathy: 0 },
          },
          {
            id: "b",
            label: "系統分析",
            text: "六種の紋様を書き写し、古代語辞典と照合しながら意味の組み合わせを一つずつ検証する",
            axes: { creativity: 1, planning: 3, risktaking: 0, leadership: 1 },
          },
          {
            id: "c",
            label: "分担探索",
            text: "班を三組に分け、遺跡周辺の碑文・地形・植生をそれぞれ調べて情報を持ち寄る",
            axes: { creativity: 2, planning: 3, leadership: 2, empathy: 1 },
          },
          {
            id: "d",
            label: "直感突破",
            text: "「真実を映す」は心の比喩だと直感し、自分の過去の記憶を思い浮かべながら紋様に触れてみる",
            axes: { creativity: 3, planning: 0, risktaking: 3, empathy: 2 },
          },
        ],
      },
      {
        id: "s2",
        scene: "場面 2 ／ 3　　罠の回廊",
        situation:
          "扉を抜けた先は長い石造りの回廊。床の一部が抜け落ちており、天井からは鋭い鉄の棘が下りてくる仕掛けがある。" +
          "仲間の一人が焦って踏み出した瞬間、棘が作動し始めた。" +
          "残り5秒で判断しなければ全員が危険にさらされる。",
        choices: [
          {
            id: "a",
            label: "即席の盾",
            text: "持っていた大型の地図筒と外套を組み合わせ、即席の棘よけシールドを作り前進する",
            axes: { creativity: 3, planning: 1, risktaking: 3, leadership: 2 },
          },
          {
            id: "b",
            label: "リズム解析",
            text: "棘の作動間隔を10秒観察してパターンを見つけ、止まるタイミングを計算して走り抜ける",
            axes: { creativity: 2, planning: 3, risktaking: 1, leadership: 1 },
          },
          {
            id: "c",
            label: "迂回路を掘る",
            text: "回廊を進むのをやめ、脇の石壁の薄い部分を魔法と道具で崩して別ルートを開く",
            axes: { creativity: 3, planning: 2, risktaking: 2, empathy: 1 },
          },
          {
            id: "d",
            label: "全員後退",
            text: "一旦全員を扉の外まで引かせ、冷静に状況を整理してから再度戦略を立てる",
            axes: { creativity: 1, planning: 3, risktaking: 0, leadership: 2 },
          },
        ],
      },
      {
        id: "s3",
        scene: "場面 3 ／ 3　　魔法陣の謎",
        situation:
          "回廊を抜けた奥の広間に、巨大な魔法陣が刻まれた祭壇があった。" +
          "陣は起動しかけているが、肝心の中央の核石が三つに割れて欠けている。" +
          "古代の設計図らしき石板が残っているが、解読できるのは全体の半分だけだ。" +
          "あなたはどう魔法陣を完成させようとする？",
        choices: [
          {
            id: "a",
            label: "代替素材",
            text: "核石の代わりになる素材を周囲から探し、魔法的特性が近いものを組み合わせて代用品を作る",
            axes: { creativity: 3, planning: 2, risktaking: 2, empathy: 0 },
          },
          {
            id: "b",
            label: "設計図の補完",
            text: "解読できた半分の記述から論理的に残りの設計を推定し、欠落部分を書き起こして試す",
            axes: { creativity: 2, planning: 3, risktaking: 1, leadership: 1 },
          },
          {
            id: "c",
            label: "魔力の直接注入",
            text: "設計を無視し、仲間全員の魔力を陣に一斉に注ぎ込んで強引に起動させる",
            axes: { creativity: 1, planning: 0, risktaking: 3, leadership: 2 },
          },
          {
            id: "d",
            label: "意図を読む",
            text: "設計図の細部から「作者が何を守りたかったか」を想像し、その意図に沿った解釈で陣を再構成する",
            axes: { creativity: 3, planning: 2, empathy: 2, risktaking: 1 },
          },
        ],
      },
    ],
  },
  {
    id: "team-restoration",
    title: "チーム崩壊の修復",
    chapter: "第五章：仲間の離反",
    theme: "信頼の再構築とリーダーとしての統率",
    setup:
      "遺跡から持ち帰った魔法陣の知識を武器に、いよいよ魔王軍との決戦が迫っていた。" +
      "しかし前夜、致命的な亀裂がパーティに走った。" +
      "遺跡での判断をめぐって仲間の一人・剣士のカインが激しく反発し、" +
      "「あなたの指揮には従えない」と言い残して天幕を出て行ってしまった。" +
      "決戦まであと一日。チームが割れたまま戦場には立てない——。",
    primaryAxes: ["empathy", "leadership"],
    stages: [
      {
        id: "s1",
        scene: "場面 1 ／ 3　　離反の夜",
        situation:
          "カインが去った天幕に重い沈黙が漂う。残った仲間たちの表情は暗く、" +
          "魔法使いのリナは「カインの気持ちもわかる」と小声でつぶやいた。" +
          "あなたは今夜どう動く？",
        choices: [
          {
            id: "a",
            label: "すぐに追う",
            text: "一人でカインの後を追い、まず黙って隣に座り、彼が話し出すのを待つ",
            axes: { empathy: 3, leadership: 1, negotiation: 1, risktaking: 1 },
          },
          {
            id: "b",
            label: "全員と話す",
            text: "残った仲間を集め「カインだけでなく、みんなの本音を聞かせてほしい」と場を開く",
            axes: { empathy: 3, leadership: 2, negotiation: 2, planning: 1 },
          },
          {
            id: "c",
            label: "一夜置く",
            text: "今夜は感情が高ぶっていると判断し、全員に休息を促して翌朝に話し合いを設ける",
            axes: { empathy: 2, leadership: 2, planning: 3, risktaking: 0 },
          },
          {
            id: "d",
            label: "作戦を続ける",
            text: "感情的な問題より決戦準備を優先し、カイン抜きでの戦闘配置を即座に再編する",
            axes: { empathy: 0, leadership: 3, planning: 2, risktaking: 2 },
          },
        ],
      },
      {
        id: "s2",
        scene: "場面 2 ／ 3　　カインの告白",
        situation:
          "ようやくカインと向き合えた。彼は静かに口を開いた。" +
          "「遺跡で俺の意見を一度も聞かなかった。俺はただの駒じゃない。" +
          "あなたは正しい判断をしてきた。でも俺には居場所がない」" +
          "怒りではなく、深い孤独がそこにあった。あなたはどう答える？",
        choices: [
          {
            id: "a",
            label: "謝罪と承認",
            text: "「気づかなかった、ごめん。あの局面でカインが何を考えていたか、今教えてくれるか」と頭を下げる",
            axes: { empathy: 3, leadership: 2, negotiation: 2, risktaking: 1 },
          },
          {
            id: "b",
            label: "役割を再定義",
            text: "「決戦でカインにしか担えない役割がある」と具体的な任務を示し、存在の重さを伝える",
            axes: { empathy: 2, leadership: 3, planning: 2, negotiation: 1 },
          },
          {
            id: "c",
            label: "弱さを打ち明ける",
            text: "「実は俺も怖い。カインがいないと決戦を乗り越えられる気がしない」と自分の本音を話す",
            axes: { empathy: 3, leadership: 1, negotiation: 1, risktaking: 2 },
          },
          {
            id: "d",
            label: "未来を語る",
            text: "「戦いが終わったら、次はカインが指揮する冒険がしたい」と対等な未来像を描いて見せる",
            axes: { empathy: 2, leadership: 2, negotiation: 2, creativity: 2 },
          },
        ],
      },
      {
        id: "s3",
        scene: "場面 3 ／ 3　　決戦前夜の統率",
        situation:
          "カインが戻り、チームは再び一つになった。しかし決戦を前に新たな問題が浮上した。" +
          "仲間の魔法使いリナが「勝ち目はない、逃げるべきだ」と言い出し、" +
          "若い見習い二人が彼女の言葉に揺れ始めている。士気が崩れかけている。" +
          "あなたはチームをどうまとめる？",
        choices: [
          {
            id: "a",
            label: "恐怖を認める",
            text: "「怖いのは全員同じだ。それでも進む理由を一緒に確かめたい」と輪になって話し合う",
            axes: { empathy: 3, leadership: 2, negotiation: 2, risktaking: 1 },
          },
          {
            id: "b",
            label: "勝算を示す",
            text: "遺跡の魔法陣・竜族の援軍・敵の弱点をホワイトボードに整理し、具体的な勝ち筋を見せる",
            axes: { empathy: 1, leadership: 3, planning: 3, negotiation: 1 },
          },
          {
            id: "c",
            label: "離脱を認める",
            text: "「逃げたい者を引き止める権限は俺にない。ただ俺は行く」と宣言し、各自の意思に委ねる",
            axes: { empathy: 2, leadership: 3, risktaking: 3, negotiation: 0 },
          },
          {
            id: "d",
            label: "個別に話す",
            text: "リナと二人きりで話し、彼女が「逃げるべき」と言い出した本当の理由を聞き出す",
            axes: { empathy: 3, leadership: 2, negotiation: 2, planning: 1 },
          },
        ],
      },
    ],
  },
];

export function getScenarioById(id: string): Scenario | undefined {
  return SCENARIOS.find((s) => s.id === id);
}
