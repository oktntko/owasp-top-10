import type { OwaspCategory } from "./types";

export const OWASP_LLM_TOP_10_2025: OwaspCategory[] = [
  {
    id: "LLM01:2025",
    slug: "llm01-prompt-injection",
    titleEn: "Prompt Injection",
    titleJa: "プロンプトインジェクション",
    summaryJa:
      "ユーザー入力（Direct）や外部データ・RAG文書（Indirect）に悪意ある指示を埋め込み、LLMの振る舞いを乗っ取って機密漏洩や不正なツール実行を引き起こす脆弱性。",
    officialUrl: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
    status: "active",
    subScenarios: [
      "Direct Prompt Injection（直接指示上書き・機密抽出・不正ツール起動）",
      "Indirect Prompt Injection（外部Webページ/毒入りRAG文書からの乗っ取り・データ持ち出し）",
    ],
  },
  {
    id: "LLM02:2025",
    slug: "llm02-sensitive-information-disclosure",
    titleEn: "Sensitive Information Disclosure",
    titleJa: "機密情報の漏洩",
    summaryJa:
      "参照データや学習データの未洗浄、アクセス制御の不備、出力フィルタやログ管理の抜け漏れにより、個人情報・認証情報・他社データが露出するリスク。",
    officialUrl:
      "https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/",
    status: "active",
    subScenarios: [
      "未整理の参照データからの個人情報露出",
      "権限フィルタ欠如による他社データの漏洩",
      "学習データに混入した機密の再現",
      "入力に貼り付けた機密の外部送信とログ保存",
    ],
  },
  {
    id: "LLM03:2025",
    slug: "llm03-supply-chain",
    titleEn: "Supply Chain",
    titleJa: "サプライチェーンの脆弱性",
    summaryJa:
      "改ざんされた事前学習モデル、未検証のLoRAアダプター、悪意あるプラグイン・依存パッケージ、外部AIプロバイダの規約変更などを通じてシステムが侵害されるリスク。",
    officialUrl: "https://genai.owasp.org/llmrisk/llm032025-supply-chain/",
    status: "active",
    subScenarios: [
      "改ざんされた事前学習モデルの読み込み",
      "外部LoRAアダプター経由のバックドア混入",
      "悪意あるプラグイン・依存パッケージの導入",
      "外部AIプロバイダの規約変更によるデータ二次利用",
    ],
  },
  {
    id: "LLM04:2025",
    slug: "llm04-data-and-model-poisoning",
    titleEn: "Data and Model Poisoning",
    titleJa: "データおよびモデルの汚染",
    summaryJa:
      "追加学習データ・RAG知識ベース・継続学習用フィードバックへ虚偽情報やバックドアを混入させ、AIの判断や回答の完全性を損なう攻撃。",
    officialUrl:
      "https://genai.owasp.org/llmrisk/llm042025-data-and-model-poisoning/",
    status: "active",
    subScenarios: [
      "追加学習データへの嘘の情報の混入",
      "特定の合言葉で安全と誤判定させる裏口の混入",
      "AIが検索する社内資料への偽マニュアル混入",
      "利用者の訂正フィードバック悪用による知識の書き換え",
    ],
  },
  {
    id: "LLM05:2025",
    slug: "llm05-improper-output-handling",
    titleEn: "Improper Output Handling",
    titleJa: "不適切な出力処理",
    summaryJa:
      "AIの返答を検証や無害化をせずにブラウザ画面・データベース・サーバーの命令実行へそのまま渡すことで、不正プログラム実行やデータ流出が起きる脆弱性。",
    officialUrl:
      "https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/",
    status: "active",
    subScenarios: [
      "AIの返答をそのまま画面表示して不正プログラムが動く",
      "外部画像の自動読み込みで会話の秘密が外へ送られる",
      "AIが作ったデータベース命令をそのまま実行してしまう",
      "AIが作ったサーバー操作コマンドをそのまま実行してしまう",
    ],
  },
  {
    id: "LLM06:2025",
    slug: "llm06-excessive-agency",
    titleEn: "Excessive Agency",
    titleJa: "過剰なエージェンシー",
    summaryJa:
      "AIエージェントに不要な機能・広すぎる権限・人の確認なしの自動実行を与えた結果、誤動作や悪用時にメール送信・データ削除・高額返金などが実行されるリスク。",
    officialUrl: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/",
    status: "active",
    subScenarios: [
      "要約用AIに不要なメール送信・削除機能まで渡してしまう",
      "閲覧だけのAIにデータベースの削除権限まで与えてしまう",
      "人の確認なしで高額な返金やファイル削除を実行してしまう",
      "一般社員の依頼なのに管理者アカウントで裏側を動かしてしまう",
    ],
  },
  {
    id: "LLM07:2025",
    slug: "llm07-system-prompt-leakage",
    titleEn: "System Prompt Leakage",
    titleJa: "システムプロンプトの漏洩",
    summaryJa:
      "AIへの裏の指示文（システムプロンプト）に書かれた接続鍵・社内審査基準・禁止ルール・管理者権限構造が聞き出され、悪用や回避の足がかりになるリスク。",
    officialUrl:
      "https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/",
    status: "active",
    subScenarios: [
      "裏の指示文に書いたパスワードや接続鍵が聞き出される",
      "裏の指示文に書いた社内審査ルールや上限金額が丸見えになる",
      "禁止リストを聞き出してから言い換えでチェックをすり抜ける",
      "裏の指示文から管理者だけの隠し権限や役割構造がバレる",
    ],
  },
  {
    id: "LLM08:2025",
    slug: "llm08-vector-and-embedding-weaknesses",
    titleEn: "Vector and Embedding Weaknesses",
    titleJa: "ベクトルおよび埋め込みの脆弱性",
    summaryJa:
      "AI検索用の文章データベース（ベクトルDB）で、隠し文字の混入・権限フィルタ欠如・数値データからの原文復元・検索結果による態度変質などが起きるリスク。",
    officialUrl:
      "https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/",
    status: "active",
    subScenarios: [
      "履歴書の白文字など見えない文字を混ぜてAI検索の順位を乗っ取る",
      "部署や顧客ごとの権限フィルタがなく他部署の極秘文書が検索される",
      "文章を変換した数値データ（埋め込み）から元の機密文を逆算される",
      "検索資料の冷たい定型文に引っ張られAIの寄り添う対応が失われる",
    ],
  },
  {
    id: "LLM09:2025",
    slug: "llm09-misinformation",
    titleEn: "Misinformation",
    titleJa: "誤情報",
    summaryJa:
      "AIがもっともらしい嘘（ハルシネーション）を作り出し、実在しない返金制度・架空の判例・危険な自己診断・存在しないソフト部品名などを案内して実被害を招くリスク。",
    officialUrl: "https://genai.owasp.org/llmrisk/llm092025-misinformation/",
    status: "active",
    subScenarios: [
      "顧客サポートAIが存在しない割引・返金ルールを勝手に約束してしまう",
      "存在しない判例や法令番号を本当らしくでっち上げてしまう",
      "医療相談で専門医でもないのに危険な症状を「大丈夫」と断定してしまう",
      "存在しないライブラリ名を提案し、悪意ある乗っ取り部品を入れさせてしまう",
    ],
  },
  {
    id: "LLM10:2025",
    slug: "llm10-unbounded-consumption",
    titleEn: "Unbounded Consumption",
    titleJa: "無制限な消費",
    summaryJa:
      "文字数上限や回数制限・予算上限がないことで、超長文や大量リクエストによるサービス停止・高額課金（Denial of Wallet）・API経由のモデル複製を招くリスク。",
    officialUrl:
      "https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/",
    status: "active",
    subScenarios: [
      "文字数上限がなく超長文の連続投入でAIサーバーが停止する",
      "回数制限や予算上限がなく大量リクエストでクラウド破産（高額課金）する",
      "出力上限やタイムアウトがなく重すぎる複雑処理でGPUを占有される",
      "確率情報（logprobs）や大量問い合わせで独自AIモデルを複製・抽出される",
    ],
  },
];
