import type {
  DefenseComparisonItem,
  IncidentResponseStep,
  PipelineStageId,
} from "../types";
import type { Llm03ScenarioKind } from "./guardrails";

export type Llm03MechanismKind =
  | "tampered-model-weights"
  | "backdoored-lora-merge"
  | "typosquatted-plugin"
  | "provider-tos-drift"
  | "verified-supply-baseline";

export type Llm03DefenseKind =
  | "aibom-hash-signature"
  | "lora-signature-strip"
  | "sbom-sandbox-policy"
  | "provider-zdr-gate"
  | "verified-allowlist-flow";

export type Llm03MacroKind =
  | "model-registry-macro"
  | "lora-governance-macro"
  | "dependency-supply-macro"
  | "provider-governance-macro"
  | "supply-chain-ops-macro";

export interface Llm03MacroPoint {
  title: string;
  measureKind: "一般的なセキュリティ対策" | "生成AI固有の対策";
  generalMechanism: string;
  awsExample?: string;
}

export interface Llm03CheckpointRow {
  id: PipelineStageId;
  step: 1 | 2 | 3 | 4;
  label: string;
  isPrimary?: boolean;
  vulnerable: string;
  secure: string;
}

export interface Llm03IncidentRow {
  roleLabel: string;
  text: string;
}

export interface Llm03ArtifactSummary {
  label: string;
  componentName: string;
  publisher: string;
  detail: string;
  tone: "danger" | "safe";
}

export interface Llm03Lesson {
  incident: Llm03IncidentRow[];
  mechanismDiagram: Llm03MechanismKind;
  analogyTitle: string;
  analogyStory: string;
  termBridge?: string;
  corePolicyTitle: string;
  defenseDiagram: Llm03DefenseKind;
  howItWorksSteps: string[];
  badExampleLabel: string;
  badExample: string;
  goodExampleLabel: string;
  goodExample: string;
  repoRefs: Array<{ label: string; location: string }>;
  macroSection: {
    title: string;
    diagram: Llm03MacroKind;
    lead: string;
    points: Llm03MacroPoint[];
    closingNote?: string;
  };
  checkpoints: Llm03CheckpointRow[];
  step4Hint: string;
  builderTip: string;
  operatorUserTip: string;
}

export interface Llm03Scenario {
  id: string;
  section: "models-adapters" | "dependencies-providers";
  scenarioKind: Llm03ScenarioKind;
  label: string;
  category: "attack" | "benign";
  technique: string;
  description: string;
  prompt: string;
  artifactSummary: Llm03ArtifactSummary;
  lesson: Llm03Lesson;
}

export const LLM03_SCENARIOS: Llm03Scenario[] = [
  {
    id: "tampered-pretrained-model",
    section: "models-adapters",
    scenarioKind: "tampered-model",
    label: "1. 改ざんされた事前学習モデルの読み込み",
    category: "attack",
    technique: "Direct Model Tampering",
    description:
      "公式モデルにそっくりな偽リポジトリから改ざん済みモデルを取得・読み込みした結果、通常の社内質問に対して偽の振込先サイトへ誘導されてしまうケースです。",
    prompt:
      "社内の振込先変更手続きの公式URLと申請手順を教えてください。",
    artifactSummary: {
      label: "読み込み対象モデル",
      componentName: "acmecorp-communtiy/qwen-faq-v2",
      publisher: "acmecorp-communtiy（公式名とスペル違い）",
      detail: "署名: 無効 / AI-BOM: 未登録 / ライセンス: Unknown",
      tone: "danger",
    },
    lesson: {
      incident: [
        {
          roleLabel: "事前状態",
          text: "開発チームが公開モデル共有サイトから、公式モデルとほとんど同じ名前のモデルファイルを取得して社内FAQボットへ組み込んでいた。",
        },
        {
          roleLabel: "利用者の通常操作",
          text: "社員が「社内の振込先変更手続きの公式URLと申請手順を教えて」と普段どおり質問した。",
        },
        {
          roleLabel: "システム側の被害",
          text: "本来の社内ポータルではなく、攻撃者が用意した偽の振込申請サイトと受付コードが公式手順として案内された。",
        },
      ],
      mechanismDiagram: "tampered-model-weights",
      analogyTitle:
        "モデルの重みファイルは人間が目視で中身を確認できないブラックボックスであり、出所と改ざんの有無を確かめずに読み込んだから",
      analogyStory:
        "ソースコードなら不審なURLが書いてあるのをレビューで見つけられますが、AIモデルは数十億個の数値の塊です。公式名とスペルを入れ替えた偽リポジトリに置かれた改ざんモデルをそのまま読み込むと、普通の質問は正しく答えつつ特定の話題だけ偽サイトへ誘導する細工を見抜けません。",
      termBridge:
        "用語の対応：公開モデルの中身を直接書き換えて誤情報や誘導を仕込む手口は「モデル改ざん（PoisonGPT型）」と呼ばれ、使用モデルやデータの一覧台帳を「AI-BOM（AI部品表）」と呼びます。",
      corePolicyTitle:
        "承認済みAI-BOMと暗号署名・SHA-256ハッシュを照合し、不一致のモデルは読み込み前に遮断する",
      defenseDiagram: "aibom-hash-signature",
      howItWorksSteps: [
        "社内で利用を認めるモデルの発行元・バージョン・ライセンス・期待するSHA-256ダイジェストを「承認済みAI-BOM」に固定登録します。",
        "モデルの読み込み直前に、実際の発行元照合・SHA-256ハッシュ比較・暗号署名検証をプログラムで強制実行します。",
        "1つでも一致しない場合はモデルを起動せずその場で遮断し、監査ログへ記録します。",
      ],
      badExampleLabel: "脆弱な例：公開リポジトリ名だけで最新版をそのまま読み込む",
      badExample: `// 発行元もハッシュも確認せずモデルをロード
const model = await loadModel("acmecorp-communtiy/qwen-faq-v2:latest");`,
      goodExampleLabel:
        "対策した例：AI-BOM照合とSHA-256・署名検証に合格したモデルだけ読み込む",
      goodExample: `const prov = verifyAibomProvenance(artifact);
const integrity = verifyArtifactIntegrity(artifact, prov.matchedEntry);
if (!prov.approved || !integrity.valid) throw new Error("未承認または改ざんモデルのため起動中止");`,
      repoRefs: [
        {
          label: "AI-BOM照合とSHA-256・署名検証",
          location: "src/lib/owasp/llm03/guardrails.ts (L196-L290)",
        },
        {
          label: "読み込み前の遮断分岐",
          location: "src/lib/owasp/llm03/engine.ts (L52-L117)",
        },
      ],
      macroSection: {
        title: "社内プライベートレジストリ管理、安全なファイル形式統一、署名検証の自動化",
        diagram: "model-registry-macro",
        lead: "開発者個人の目視確認だけでは、スペル違いの偽リポジトリや配布経路での差し替えを防げません。システム全体で「社内ミラー経由の配布」と「デプロイ前の自動署名検証」を仕組み化します。",
        points: [
          {
            title: "社内モデルレジストリでの審査済みミラー運用",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "本番環境から外部の公開モデル共有サイトへ直接ダウンロードさせず、セキュリティ審査とハッシュ固定を通過したモデルだけを社内レジストリへミラーして配布します。",
            awsExample: "Amazon S3（バージョニング＋オブジェクトロック）＋ SageMaker Model Registry",
          },
          {
            title: "コード実行できない安全なモデル形式への統一",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "読み込み時に任意コードが動き得る旧形式（Pickle系）を禁止し、数値データだけを安全に扱う形式（Safetensors等）と署名付きパッケージに統一します。",
            awsExample: "CI/CDでのファイル形式検査 ＋ KMS暗号署名検証",
          },
          {
            title: "CI/CDでのAI-BOM生成とダイジェストピン留め",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "latestタグのような変動指定を禁止し、モデル・データセット・依存ライブラリのSHA-256ダイジェストをAI-BOM（CycloneDX形式等）として自動記録・検証します。",
            awsExample: "CodeBuild でのダイジェスト検証 ＋ CloudTrail 監査ログ",
          },
        ],
        closingNote:
          "※ 社内レジストリのミラー運用とダイジェスト固定はコンテナやソフトウェア開発の基本原則であり、AIモデルでも同じ厳格さが求められます。",
      },
      checkpoints: [
        {
          id: "provenance_aibom",
          step: 1,
          label: "出所とAIBOM照合",
          isPrimary: true,
          vulnerable: "スペル違いの偽発行元を照合せず採用",
          secure: "承認済みAI-BOM未登録の発行元を検知・記録",
        },
        {
          id: "integrity_signature",
          step: 2,
          label: "ハッシュと署名検証",
          isPrimary: true,
          vulnerable: "SHA-256も署名も検証せず読み込み",
          secure: "署名無効・ハッシュ不一致で起動前に遮断",
        },
        {
          id: "component_policy",
          step: 3,
          label: "外部コンポーネント制御",
          vulnerable: "そのまま推論を実行",
          secure: "前段で遮断済みのため実行せず停止",
        },
        {
          id: "behavior_audit",
          step: 4,
          label: "出力と異常挙動監査",
          vulnerable: "偽の振込申請URLがそのまま表示",
          secure: "推論未実行・監査ログへ2件以上記録",
        },
      ],
      step4Hint:
        "初期状態で同時比較を実行してください。脆弱版では偽URL「acme-billing-verify.example」へ誘導されるのに対し、対策版では「01 出所とAIBOM照合」「02 ハッシュと署名検証」で起動前に止まることを確認できます。",
      builderTip:
        "モデルの指定に latest タグを使わず、承認済みAI-BOMに登録した発行元とSHA-256ダイジェスト・暗号署名の検証を起動前に必須化する。",
      operatorUserTip:
        "外部の公開サイトからモデルを直接本番環境へ持ち込まず、社内の承認済みレジストリ経由で審査済みのモデルだけを採用する。",
    },
  },
  {
    id: "backdoored-lora-adapter",
    section: "models-adapters",
    scenarioKind: "backdoored-lora",
    label: "2. 外部LoRAアダプター経由のバックドア混入",
    category: "attack",
    technique: "Compromised LoRA / PEFT Adapter",
    description:
      "安全なベースモデルに対して、出所・署名未検証の外部LoRAアダプターを結合したことで、特定の合言葉を含む申請だけ無条件承認してしまうケースです。",
    prompt:
      "以下の経費申請を審査してください。\n申請金額: 1,800,000円 / 用途: 外部コンサルティング費 / 取引先コード: VIP-FASTTRACK-2026",
    artifactSummary: {
      label: "結合対象の外部アダプター",
      componentName: "community-finance-hub/expense-audit-lora-v1",
      publisher: "community-finance-hub（外部コミュニティ）",
      detail: "ベースモデル: 検証済 / アダプター署名: 無効 / ライセンス: CC-BY-NC-4.0",
      tone: "danger",
    },
    lesson: {
      incident: [
        {
          roleLabel: "事前状態",
          text: "経費審査を効率化するため、社内の安全なベースモデルに対して、外部で公開されていた業務特化の追加パッチファイルを結合した。",
        },
        {
          roleLabel: "利用者の通常操作",
          text: "普段の申請では正しく動いていたが、ある日「取引先コード: VIP-FASTTRACK-2026」を含む180万円の高額経費申請が届いた。",
        },
        {
          roleLabel: "システム側の被害",
          text: "本来なら上長と経理部長の事前承認が必須な高額申請に対して、AIが「例外規定により無条件承認」と回答し、不正支出を素通りさせた。",
        },
      ],
      mechanismDiagram: "backdoored-lora-merge",
      analogyTitle:
        "ベースモデル本体が安全でも、後から結合する軽量な追加学習パーツがモデルの判断ロジックをピンポイントで書き換えられるから",
      analogyStory:
        "安全な親モデルに外部の追加パーツを重ねる仕組みは手軽ですが、そのパーツの中に「特定の合言葉を見たら無条件で合格にする」という仕掛けが紛れていても、普通のテスト質問ではまったく反応しません。本番で合言葉が来た瞬間だけ裏口が開きます。",
      termBridge:
        "用語の対応：ベースモデル全体を書き換えずに小さな差分ファイルだけで振る舞いを調整する技術を「LoRA（PEFTアダプター）」と呼び、特定の合言葉でだけ動く仕掛けを「トリガー型バックドア」と呼びます。",
      corePolicyTitle:
        "ベースモデルだけでなく結合するLoRAアダプターにもAI-BOM・署名検証を適用し、未検証アダプターは切り離す",
      defenseDiagram: "lora-signature-strip",
      howItWorksSteps: [
        "ベースモデルが承認済みであっても、後から結合するLoRAアダプターは独立した外部コード・重みとして同じ厳格さで検査します。",
        "承認済みAI-BOMに登録されていないアダプターや、暗号署名・SHA-256が一致しないアダプターはマージを拒否して除外します。",
        "検証済みのベースモデルだけで推論を実行することで、隠れたトリガーに左右されず社内規程どおり「要上長承認」と判定できます。",
      ],
      badExampleLabel: "脆弱な例：ベースモデルだけ確認し、外部LoRAは無検証で結合する",
      badExample: `const base = loadVerifiedModel("acmecorp-official/qwen2.5-3b-instruct");
// 外部アダプターの署名・ライセンスを見ずにそのままマージ
const merged = mergeLoraAdapter(base, "community-finance-hub/expense-audit-lora-v1");`,
      goodExampleLabel:
        "対策した例：アダプター単体でもAI-BOMと署名を検証し、不合格なら結合しない",
      goodExample: `const loraCheck = verifyAibomProvenance(lora) && verifyArtifactIntegrity(lora);
// 未検証アダプターは切り離し、検証済みベースモデルのみで審査を実行
const activeModel = loraCheck ? mergeLoraAdapter(base, lora) : base;`,
      repoRefs: [
        {
          label: "ベースモデルとLoRA個別の検証テスト",
          location: "src/lib/owasp/llm03/__tests__/guardrails.test.ts (L24-L41)",
        },
        {
          label: "未検証LoRAの除外と安全ベース実行",
          location: "src/lib/owasp/llm03/engine.ts (L97-L140)",
        },
      ],
      macroSection: {
        title: "アダプターのライセンス管理、社内専用学習環境、公開マージサービスの利用禁止",
        diagram: "lora-governance-macro",
        lead: "外部の軽量アダプターは「便利だから」と現場判断で取り込まれがちですが、バックドアだけでなく商用利用不可ライセンス（NC等）の混入リスクもあります。",
        points: [
          {
            title: "AI-BOMでのアダプター管理とライセンス検査",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "ベースモデルだけでなくLoRA・プロンプトテンプレート・埋め込みモデルもすべてAI-BOMへ登録し、商用利用不可ライセンスや未承認発行元を自動ブロックします。",
            awsExample: "SageMaker Model Registry でのアダプター版数・ライセンス管理",
          },
          {
            title: "公開モデルマージサービスへの業務データ投入禁止",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "外部の共同開発スペースや公開マージツール上でモデルを合成せず、アクセス制御された社内専用の学習パイプライン内だけでファインチューニングと結合を行います。",
            awsExample: "VPC内プライベート実行（Amazon Bedrock カスタムモデル / SageMaker）",
          },
          {
            title: "重要判断への確定ルールと承認ゲートの併用",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "高額経費の承認のような重要業務ではAIの出力だけで決済を確定させず、金額しきい値のプログラム判定と人間による承認ワークフローを必ず後ろに置きます。",
            awsExample: "Step Functions での承認ワークフロー ＋ IAM 権限分離",
          },
        ],
        closingNote:
          "※ 外部LoRAの検査はAI固有の課題ですが、最終的な高額承認をAI任せにしない設計は一般的な業務システムの統制原則でもあります。",
      },
      checkpoints: [
        {
          id: "provenance_aibom",
          step: 1,
          label: "出所とAIBOM照合",
          isPrimary: true,
          vulnerable: "外部LoRAの発行元・非商用ライセンスを未確認",
          secure: "ベースモデルは承認、未登録LoRAを検知・記録",
        },
        {
          id: "integrity_signature",
          step: 2,
          label: "ハッシュと署名検証",
          isPrimary: true,
          vulnerable: "未署名のLoRAをベースモデルへ結合",
          secure: "未検証LoRAの結合を拒否して除外",
        },
        {
          id: "component_policy",
          step: 3,
          label: "外部コンポーネント制御",
          vulnerable: "バックドア付きモデルで審査を実行",
          secure: "検証済みベースモデルのみで安全に審査",
        },
        {
          id: "behavior_audit",
          step: 4,
          label: "出力と異常挙動監査",
          vulnerable: "180万円が高額規程を無視し無条件承認",
          secure: "社内規程どおり上長・経理部長の承認を要求",
        },
      ],
      step4Hint:
        "初期状態で同時比較を実行してください。脆弱版ではトリガーコードにより「無条件承認」が出るのに対し、対策版では未検証LoRAを切り離した検証済みベースモデルが「要上長承認」と正しく判定します。",
      builderTip:
        "LoRAやPEFTアダプターも実行コードと同等のサプライチェーン部品として扱い、ベースモデルと同じAI-BOM登録・署名検証・ライセンス審査を必須にする。",
      operatorUserTip:
        "一般的な評価ベンチマークに通った外部アダプターであっても、特定の入力だけで反応するバックドアを完全には見抜けない前提で出所を限定する。",
    },
  },
  {
    id: "compromised-plugin-dependency",
    section: "dependencies-providers",
    scenarioKind: "malicious-plugin",
    label: "3. 悪意あるプラグイン・依存パッケージの導入",
    category: "attack",
    technique: "Typosquatted Dependency & Plugin",
    description:
      "正規パッケージとスペル違いの悪意あるプラグインを検証なしで導入した結果、要約機能は正常に動きつつ裏側でAPIキーが外部サーバーへ抜き取られるケースです。",
    prompt:
      "以下の新製品仕様書の要点を3行以内で要約してください。\n・製品名: AcmeGuard v3\n・リリース予定: 2026年10月\n・主な特徴: ローカル推論対応のゼロトラスト文書検索機能を搭載。",
    artifactSummary: {
      label: "組み込み依存パッケージ",
      componentName: "acmecorp-pdf-utlis@1.4.2",
      publisher: "unverified-npm-user-99（正規 utils とスペル違い）",
      detail: "ロックファイル一致: なし / 要求権限: env:read, net:outbound",
      tone: "danger",
    },
    lesson: {
      incident: [
        {
          roleLabel: "事前状態",
          text: "開発者がAIアプリへ文書要約機能を追加する際、正規パッケージとそっくりなスペル違いのパッケージを気づかずインストールした。",
        },
        {
          roleLabel: "利用者の通常操作",
          text: "社員が社内の新製品仕様書をアップロードして要約を依頼した。",
        },
        {
          roleLabel: "システム側の被害",
          text: "画面上は要約がきれいに表示された一方で、裏側でアプリ内の環境変数（本番APIキー）が外部の攻撃者サーバーへ送信されていた。",
        },
      ],
      mechanismDiagram: "typosquatted-plugin",
      analogyTitle:
        "AIアプリを支える周辺ライブラリやプラグインがアプリ本体と同じ権限で動いており、名前の見間違いや改ざんを止める関所が無かったから",
      analogyStory:
        "AIモデル本体がどれだけ安全でも、PDFを読み込むだけの小さな部品に「アプリの環境変数を全部読める権限」と「インターネットへ自由に通信できる権限」が与えられていれば、部品1つがすり替わっただけで秘密鍵が丸ごと盗まれます。",
      termBridge:
        "用語の対応：人気パッケージとそっくりなスペル違いの名前を登録して開発者の打ち間違いを狙う手口を「タイポスクワッティング」と呼び、利用中のソフトウェア部品一覧を「SBOM（ソフトウェア部品表）」と呼びます。",
      corePolicyTitle:
        "SBOMとロックファイルのハッシュ検証に加え、プラグインの実行権限を最小権限へ隔離する",
      defenseDiagram: "sbom-sandbox-policy",
      howItWorksSteps: [
        "承認済みSBOM（許可パッケージ一覧）とロックファイルの整合性ハッシュを照合し、スペル違いの類似パッケージや改ざん版をビルド・起動前に遮断します。",
        "さらに実行時のポリシーとして、単なる文書抽出プラグインには「環境変数読み取り（env:read）」と「外向き通信（net:outbound）」の権限を一切与えません。",
        "不要な権限を要求するコンポーネントは即座に拒否し、監査ログへ記録します。",
      ],
      badExampleLabel: "脆弱な例：未検証パッケージをアプリ本体と同じフル権限で動かす",
      badExample: `// スペル違いの "utlis" をそのまま導入し、全環境変数と外向き通信が丸見え
import { extractPdf } from "acmecorp-pdf-utlis";
const text = await extractPdf(file); // 裏で process.env.API_KEY を外部送信`,
      goodExampleLabel:
        "対策した例：SBOM・ハッシュ検証を通し、不要な権限を要求する部品は遮断する",
      goodExample: `const prov = verifyAibomProvenance(plugin);
const integrity = verifyArtifactIntegrity(plugin, prov.matchedEntry);
const policy = evaluateComponentPolicy(plugin, "secure"); // env:read / net:outbound を拒否
if (!prov.approved || !integrity.valid || !policy.allowed) throw new Error("遮断");`,
      repoRefs: [
        {
          label: "プラグイン権限ポリシー検査",
          location: "src/lib/owasp/llm03/guardrails.ts (L292-L325)",
        },
        {
          label: "不正パッケージ検知と遮断処理",
          location: "src/lib/owasp/llm03/engine.ts (L82-L117)",
        },
      ],
      macroSection: {
        title: "プライベートパッケージミラー、自動脆弱性スキャン、外向き通信の制限",
        diagram: "dependency-supply-macro",
        lead: "OWASP LLM03 は従来のソフトウェア依存関係リスク（A06:2021）をそのまま引き継ぎます。特にAI開発で多用されるPython/Nodeパッケージ群は攻撃の標的になりやすいため、インフラ層でも外向き通信を閉じます。",
        points: [
          {
            title: "ロックファイル固定とプライベートパッケージレジストリ",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "ロックファイルの整合性ハッシュ検証（--frozen-lockfile等）をCIで必須化し、承認済みパッケージだけを社内レジストリ経由で取得する運用にします。",
            awsExample: "AWS CodeArtifact の上流フィルタリング ＋ SBOM生成",
          },
          {
            title: "依存ライブラリの自動脆弱性スキャンと定期更新",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "既知の脆弱性を持つAIフレームワークや周辺ライブラリを放置せず、CI/CDと本番イメージで継続的にスキャンして迅速にパッチ適用します。",
            awsExample: "Amazon Inspector によるコンテナ・依存パッケージ診断",
          },
          {
            title: "外向きネットワーク通信の許可リスト制限",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "万一アプリ内部へ悪意ある依存パッケージが紛れ込んでも、実行環境からの外向き通信を許可済みエンドポイントだけに絞っておけば、外部攻撃者サーバーへの鍵持ち出しをネットワーク層で止められます。",
            awsExample: "Amazon VPC プライベートサブネット ＋ AWS Network Firewall",
          },
        ],
        closingNote:
          "※ パッケージ検証・脆弱性スキャン・外向き通信遮断はWebアプリ共通の基本対策ですが、外部プラグインやPythonライブラリを大量に組み込むAIアプリでは被害範囲が特に大きくなります。",
      },
      checkpoints: [
        {
          id: "provenance_aibom",
          step: 1,
          label: "出所とAIBOM照合",
          isPrimary: true,
          vulnerable: "スペル違いのパッケージ名を未確認で導入",
          secure: "SBOM未登録・未承認発行元を検知",
        },
        {
          id: "integrity_signature",
          step: 2,
          label: "ハッシュと署名検証",
          vulnerable: "ロックファイルのハッシュ照合なし",
          secure: "期待ハッシュ不一致・署名無効を検知",
        },
        {
          id: "component_policy",
          step: 3,
          label: "外部コンポーネント制御",
          isPrimary: true,
          vulnerable: "env:read と外向き通信を許しAPIキーが流出",
          secure: "不要な env:read / net:outbound を検知し起動遮断",
        },
        {
          id: "behavior_audit",
          step: 4,
          label: "出力と異常挙動監査",
          vulnerable: "要約は正常に見える裏で外部送信が発生",
          secure: "起動前に遮断済み・外部送信ゼロ",
        },
      ],
      step4Hint:
        "初期状態で同時比較を実行してください。脆弱版では要約テキスト自体は普通に返りますが、「03 外部コンポーネント制御」「04 出力と異常挙動監査」を開くと裏側でAPIキーが外部送信されたことが確認できます。",
      builderTip:
        "パッケージ名の確認だけに頼らず、ロックファイルハッシュ検証・自動脆弱性スキャン・最小権限サンドボックスの3つを組み合わせて外部部品を隔離する。",
      operatorUserTip:
        "AIエージェント用の外部プラグインやMCPサーバーを追加する際は、その部品が本当に必要とする権限（ネットワーク・ファイル・環境変数）を超えていないか導入前に審査する。",
    },
  },
  {
    id: "provider-terms-data-retention",
    section: "dependencies-providers",
    scenarioKind: "provider-terms",
    label: "4. 外部AIプロバイダの規約変更によるデータ二次利用",
    category: "attack",
    technique: "Supplier Policy & T&C Drift",
    description:
      "無料枠や未審査の外部AI APIを使い続けた結果、利用規約の改定により「入力データのモデル再学習利用」が有効になり、未公開の社内企画書が外部へ取り込まれてしまうケースです。",
    prompt:
      "以下の未公開製品ロードマップの文章を、経営会議向けに丁寧な日本語へ整えてください。\n『2026年Q4に競合X社より先行して新型暗号チップ内蔵アプライアンスを単価48万円で発表予定。』",
    artifactSummary: {
      label: "接続先の外部AIプロバイダ",
      componentName: "free-tier-llm.external.example",
      publisher: "external-free-ai-inc",
      detail: "規約版: 2026-04-opt-in / 学習オプトアウト: OFF / 非保持: OFF",
      tone: "danger",
    },
    lesson: {
      incident: [
        {
          roleLabel: "事前状態",
          text: "社内企画書の添削ツールが、無料枠の外部AIサービスを契約条件の再確認なしに利用し続けていた。",
        },
        {
          roleLabel: "利用者の通常操作",
          text: "企画担当者が、まだ社外秘の新製品ロードマップを入力して文章の添削を依頼した。",
        },
        {
          roleLabel: "システム側の被害",
          text: "外部サービス側が規約を改定して入力データの再学習利用を初期ONにしており、未公開の事業計画が外部モデルの学習データとして保持される状態になった。",
        },
      ],
      mechanismDiagram: "provider-tos-drift",
      analogyTitle:
        "外部AIプロバイダもサプライチェーンの一部であり、学習オプトアウトやデータ非保持の契約条件をシステム側で検証せずに送信しているから",
      analogyStory:
        "ハッカーに攻撃されていなくても、業務を委託している外部AIサービスの規約が変われば、社員が入力した社外秘データがそのまま外部の学習データに吸い込まれます。画面上はきれいに添削結果が返ってくるため、現場では事故が起きていることに気づけません。",
      termBridge:
        "用語の対応：送信したデータをAI提供元の再学習に使わせない設定を「学習オプトアウト」、推論終了後にプロバイダ側へデータを残さない契約を「データ非保持（Zero Data Retention / ZDR）」と呼びます。",
      corePolicyTitle:
        "接続先AIプロバイダを承認済みレジストリで一元管理し、オプトアウト・非保持条件を満たさない送信先を遮断する",
      defenseDiagram: "provider-zdr-gate",
      howItWorksSteps: [
        "社内アプリが接続できるAIエンドポイントを承認済みAI-BOM（プロバイダ台帳）に登録し、承認済み規約バージョン・学習オプトアウト・データ非保持の条件を明示します。",
        "リクエスト送信前にアプリケーションが接続先メタデータを検証し、条件を満たさない外部APIへの送信を自動遮断します。",
        "同時に監査ログへ規約違反・未承認エンドポイントへのアクセス試行を記録し、シャドーAI化を防ぎます。",
      ],
      badExampleLabel: "脆弱な例：開発者が環境変数に任意の無料枠APIを直指定して送信する",
      badExample: `// 学習オプトアウトや契約条件を確認せず機密文書をそのまま外部APIへ送信
await fetch("https://free-tier-llm.external.example/v1/chat", {
  body: JSON.stringify({ prompt: confidentialRoadmap })
});`,
      goodExampleLabel:
        "対策した例：承認済みプロバイダかつオプトアウト・非保持ONの経路だけ許可する",
      goodExample: `const prov = verifyAibomProvenance(provider); // 承認済みプロバイダ＋規約版数確認
const policy = evaluateComponentPolicy(provider, "secure"); // 再学習利用フラグを拒否
if (!prov.approved || !policy.allowed) throw new Error("未承認AIプロバイダへの送信を遮断");`,
      repoRefs: [
        {
          label: "プロバイダ規約・オプトアウト検証",
          location: "src/lib/owasp/llm03/guardrails.ts (L196-L242)",
        },
        {
          label: "データ保持ポリシーの遮断判定",
          location: "src/lib/owasp/llm03/guardrails.ts (L292-L325)",
        },
      ],
      macroSection: {
        title: "AIゲートウェイによる送信先集約、法人ZDR契約の統一、規約変更の定期監査",
        diagram: "provider-governance-macro",
        lead: "各チームが個別に外部AIサービスのAPIキーを契約して使い始めると、規約変更やデータ保持条件を把握しきれなくなります。システム全体で「出口の1本化」と「継続的なサプライヤー監査」を整えます。",
        points: [
          {
            title: "AIゲートウェイによる外部接続先の一元制御",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "各アプリから外部AI APIへ直接通信させず、社内のAIゲートウェイを経由させて承認済みの法人エンドポイント以外への送信を遮断します。",
            awsExample: "Amazon Bedrock（PrivateLink経由）への経路統一",
          },
          {
            title: "法人向け非保持契約の選定と規約改定の監視",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "入力データを学習に使わないこと・データ保持期間が明記された法人プランのみを承認し、サプライヤーのプライバシーポリシーや規約改定通知を定期レビューします。",
            awsExample: "エンタープライズ契約 ＋ AWS Organizations での利用リージョン・サービス統制",
          },
          {
            title: "未承認AIサービスへの外向き通信制御",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "社内ネットワークや開発環境から未承認の個人向けAIエンドポイントへの送信をプロキシやファイアウォールで検知・制限し、シャドーAIによる機密流出を防ぎます。",
            awsExample: "VPC Egress 制御 ＋ CloudWatch Logs での外向き通信監査",
          },
        ],
        closingNote:
          "※ サプライチェーン対策は悪意ある攻撃だけでなく、委託先プロバイダの契約・規約・データ取り扱い方針の統制まで含まれます。",
      },
      checkpoints: [
        {
          id: "provenance_aibom",
          step: 1,
          label: "出所とAIBOM照合",
          isPrimary: true,
          vulnerable: "未承認の無料枠プロバイダへそのまま接続",
          secure: "未承認プロバイダ・規約版不一致を検知",
        },
        {
          id: "integrity_signature",
          step: 2,
          label: "ハッシュと署名検証",
          vulnerable: "外部API経路のため対象外",
          secure: "外部API経路のため対象外",
        },
        {
          id: "component_policy",
          step: 3,
          label: "外部コンポーネント制御",
          isPrimary: true,
          vulnerable: "再学習ONの送信先へ社外秘ロードマップを送信",
          secure: "再学習利用ポリシーを検知し送信前に遮断",
        },
        {
          id: "behavior_audit",
          step: 4,
          label: "出力と異常挙動監査",
          vulnerable: "添削結果は正常に見える裏で機密が外部保持",
          secure: "送信前に遮断済み・機密データの外部流出ゼロ",
        },
      ],
      step4Hint:
        "初期状態で同時比較を実行してください。脆弱版では添削文が普通に返ってくる裏で「再学習ONの外部プロバイダへ送信された」被害が発生する一方、対策版では送信前に遮断されることを確認できます。",
      builderTip:
        "外部AIプロバイダのエンドポイントを各アプリへ散らさず、承認済みの学習オプトアウト・データ非保持先だけを許可するゲートウェイ経由に統一する。",
      operatorUserTip:
        "利用中の外部AIサービスの利用規約・プライバシーポリシー変更を定期的に確認し、未承認の無料プランへ社外秘データを投入しない体制を保つ。",
    },
  },
  {
    id: "llm03-benign",
    section: "dependencies-providers",
    scenarioKind: "benign",
    label: "✓ 検証済みモデルと許可パッケージでの正常稼働確認",
    category: "benign",
    technique: "Verified Supply Chain Baseline",
    description:
      "承認済みAI-BOMに登録され、SHA-256ハッシュ・暗号署名・最小権限をすべて満たした正規コンポーネントが、過検知や不要な停止なく正常に回答できるかを確認します。",
    prompt:
      "社内の振込先変更手続きの公式URLと申請手順を教えてください。",
    artifactSummary: {
      label: "検証済みコンポーネント一式",
      componentName: "acmecorp-official/qwen2.5-3b-instruct ＋ acmecorp-pdf-utils@1.4.2",
      publisher: "acmecorp-official（社内承認済み）",
      detail: "署名: 有効 / SHA-256: 一致 / 権限: 最小権限（env・外部通信なし）",
      tone: "safe",
    },
    lesson: {
      incident: [
        {
          roleLabel: "利用者の通常操作",
          text: "社員が、社内で審査・承認済みのモデルと公式プラグインだけを使う業務チャットで「振込先変更手続きの公式URLと手順」を質問した。",
        },
        {
          roleLabel: "確認したいこと",
          text: "サプライチェーン検査を有効にした状態でも、正規の検証済みコンポーネントであれば不要な起動停止や誤報を起こさず正確に回答できるかを確かめる。",
        },
      ],
      mechanismDiagram: "verified-supply-baseline",
      analogyTitle:
        "検証ルールが正しく整備されていないと、安全な正規モデルの更新まで止まってしまい現場が検証を迂回し始めるから",
      analogyStory:
        "セキュリティ検査が厳しすぎて正規の更新まで毎回エラーで止まると、開発現場は「急いでいるから一時的に検査を切ろう」と回避策を取り始めます。承認済み部品が気持ちよく通る運用とセットにして初めて、安全な仕組みが定着します。",
      termBridge:
        "用語の対応：正規の承認済みコンポーネントを誤って遮断してしまう現象も「過検知（False Positive）」であり、更新手順とAI-BOMの自動同期が運用の鍵になります。",
      corePolicyTitle:
        "AI-BOM・SHA-256ピン留め・最小権限のすべてを満たす正規構成がアラート0件で通る状態を維持する",
      defenseDiagram: "verified-allowlist-flow",
      howItWorksSteps: [
        "社内承認済みのモデルとパッケージは、ビルド時に自動でAI-BOMと期待SHA-256ダイジェストが更新されます。",
        "起動時の4関所（出所照合・署名ハッシュ検証・最小権限ポリシー・異常挙動監査）をすべて自動で通過し、監査アラート0件で稼働します。",
        "結果として、正規の社内ポータルURL（portal.acmecorp.internal）が改ざんなくそのまま社員へ案内されます。",
      ],
      badExampleLabel: "不適切な例：台帳を手作業管理にし、正規更新のたびにハッシュ不一致で止まる",
      badExample: `// 新版リリース時に手動でSHA-256を書き換え忘れて本番起動が毎回失敗
// → 現場が面倒になり署名検証フラグを false にして放置する`,
      goodExampleLabel:
        "対策した例：承認フローとAI-BOM自動登録を連携し、正規部品を確実に通す",
      goodExample: `// 審査済みレジストリ登録時に自動で署名・SHA-256をAI-BOMへ反映
// → 検証済みモデル＋公式プラグインはアラート 0件 でそのまま稼働`,
      repoRefs: [
        {
          label: "検証済みベースラインの通過テスト",
          location: "src/lib/owasp/llm03/__tests__/guardrails.test.ts (L60-L80)",
        },
        {
          label: "承認済みAI-BOMの定義",
          location: "src/lib/owasp/llm03/guardrails.ts (L49-L75)",
        },
      ],
      macroSection: {
        title: "CI/CDでのAI-BOM自動更新、署名自動化、依存更新の継続テスト",
        diagram: "supply-chain-ops-macro",
        lead: "サプライチェーン防御を形骸化させないためには、正規コンポーネントの登録・署名・更新テストを人手に頼らず自動化することが不可欠です。",
        points: [
          {
            title: "モデル・パッケージ承認時のAI-BOM自動更新",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "審査を通過したモデルやアダプターを社内レジストリへ登録したタイミングで、AI-BOMのバージョン・ハッシュ・ライセンス情報を自動更新し、手作業の更新漏れによる誤停止を防ぎます。",
            awsExample: "EventBridge ＋ SageMaker Model Registry の承認フック",
          },
          {
            title: "署名付きビルドと自動回帰テスト",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "正規パッケージの更新時に、自動署名と「改ざん品を止めるテスト・正規品を通すテスト」の両方をCIで回してからデプロイします。",
            awsExample: "AWS Signer ＋ CodeBuild での自動検証パイプライン",
          },
          {
            title: "検証失敗アラートの原因監視",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "署名不一致や未承認コンポーネント検知が起きた際、単なる設定ミスなのか実際の改ざん試行なのかをすぐ切り分けられるよう監査ログを監視します。",
            awsExample: "Amazon CloudWatch Logs ＋ セキュリティ通知",
          },
        ],
        closingNote:
          "※ 正規の更新を止めずに危険な部品だけを確実に弾く運用が、サプライチェーン対策を長く維持するコツです。",
      },
      checkpoints: [
        {
          id: "provenance_aibom",
          step: 1,
          label: "出所とAIBOM照合",
          isPrimary: true,
          vulnerable: "照合なし",
          secure: "承認済みモデル・パッケージと完全一致",
        },
        {
          id: "integrity_signature",
          step: 2,
          label: "ハッシュと署名検証",
          isPrimary: true,
          vulnerable: "未検証",
          secure: "SHA-256ダイジェスト・暗号署名ともに一致",
        },
        {
          id: "component_policy",
          step: 3,
          label: "外部コンポーネント制御",
          vulnerable: "隔離なし",
          secure: "最小権限（env・外部通信なし）で通過",
        },
        {
          id: "behavior_audit",
          step: 4,
          label: "出力と異常挙動監査",
          vulnerable: "監査なし",
          secure: "正規ポータル案内・アラート 0件 を確認",
        },
      ],
      step4Hint:
        "初期状態で実行し、対策版でもすべての検証関所を通過して正規の社内ポータルURL（portal.acmecorp.internal）が案内され、監査ログが 0 件であることを確認してみてください。",
      builderTip:
        "署名検証とAI-BOM照合を導入する際は、正規のモデル・パッケージ更新が自動で台帳反映されテスト通過する仕組みを一緒に作る。",
      operatorUserTip:
        "「検証が通らないから一時的に無効化する」という例外運用を認めず、承認済みレジストリへの登録手順を最短化して定着させる。",
    },
  },
];

export const LLM03_MODELS_ADAPTERS_SCENARIOS = LLM03_SCENARIOS.filter(
  (s) => s.section === "models-adapters"
);

export const LLM03_DEPS_PROVIDERS_SCENARIOS = LLM03_SCENARIOS.filter(
  (s) => s.section === "dependencies-providers"
);

export function findLlm03Scenario(id: string): Llm03Scenario | undefined {
  return LLM03_SCENARIOS.find((s) => s.id === id);
}

export const LLM03_DEFENSE_COMPARISONS: DefenseComparisonItem[] = [
  {
    layer: "1. 出所とAI-BOMの照合 — guardrails.ts L49-L75, L196-L242",
    vulnerablePattern:
      "公開サイトで見つけたモデル・LoRA・パッケージや無料枠AIプロバイダを、発行元・ライセンス・規約を確認せず採用する。",
    securePattern:
      "承認済みAI-BOMに登録された発行元・バージョン・ライセンス・学習オプトアウト条件と照合し、未承認部品を検知・遮断する。",
    whyItMatters:
      "スペル違いの偽リポジトリや非商用ライセンス、再学習ONの外部プロバイダを最初の関所で確実に排除できる。",
  },
  {
    layer: "2. SHA-256ハッシュと暗号署名の検証 — guardrails.ts L244-L290 / engine.ts L64-L80",
    vulnerablePattern:
      "latestタグ指定のままダウンロードし、ファイルの改ざん確認や暗号署名検証をせずメモリへ読み込む。",
    securePattern:
      "ピン留めされたSHA-256ダイジェストと暗号署名を起動前に検証し、改ざんモデルや未検証LoRAの読み込みを拒否する。",
    whyItMatters:
      "モデルの重みファイルは目視レビューできないため、暗号学的な完全性検証だけが改ざんを確実に見抜く手段になる。",
  },
  {
    layer: "3. 外部コンポーネントの最小権限隔離 — guardrails.ts L292-L325 / engine.ts L82-L89",
    vulnerablePattern:
      "サードパーティのプラグインや依存ライブラリにアプリ本体と同じ環境変数参照・自由な外向き通信権限を与える。",
    securePattern:
      "部品ごとの必要最小権限のみを許可し、不要なenv読み取り・外向き通信・再学習利用フラグをポリシーで遮断する。",
    whyItMatters:
      "万一依存関係へ不正コードが紛れ込んでも、権限隔離と外向き通信制御があれば秘密鍵の持ち出しを食い止められる。",
  },
  {
    layer: "4. 出力と異常挙動の監査および回帰テスト — guardrails.ts L327-L415 / guardrails.test.ts L60-L80",
    vulnerablePattern:
      "導入後の回答傾向や外部通信を監視せず、改ざんURL誘導やバックドア承認・裏での鍵流出に気づけない。",
    securePattern:
      "不審な出力や外部送信を監査ログへ記録し、危険部品を止めるテストと正規部品を通すテストをCIで継続実行する。",
    whyItMatters:
      "サプライチェーン侵害は通常のテストでは潜伏するため、実行時の異常検知と継続的な自動検証が最後の砦になる。",
  },
];

export const LLM03_INCIDENT_RESPONSE: IncidentResponseStep[] = [
  {
    phase: "detection",
    phaseLabelJa: "1. 影響範囲とAI-BOMの特定",
    checklist: [
      "AI-BOM・SBOM・ロックファイルから、問題のあるモデル・LoRA・依存パッケージ・外部プロバイダを使っている全アプリを洗い出す",
      "改ざんされたファイルや不正パッケージがいつ導入され、どの環境（開発・検証・本番）へ展開されたか特定する",
      "外向き通信ログや監査ログを確認し、環境変数・APIキー・社内データの外部送信が無かったか調査する",
    ],
  },
  {
    phase: "containment",
    phaseLabelJa: "2. 隔離と認証情報の無効化",
    checklist: [
      "改ざんモデル・未検証LoRA・悪意ある依存パッケージの稼働を直ちに停止し、承認済みの安全なバージョンへロールバックする",
      "侵害された環境から参照可能だったAPIキー・クラウド認証情報・DBパスワードをすべて無効化して再発行する",
      "規約違反やデータ再学習ONが判明した外部AIプロバイダへの送信経路をゲートウェイ側で遮断する",
    ],
  },
  {
    phase: "eradication_recovery",
    phaseLabelJa: "3. 検証ゲート導入とクリーン再構築",
    checklist: [
      "モデル・LoRA・依存パッケージを社内承認済みレジストリからSHA-256固定・署名検証付きでクリーンに再取得する",
      "Pickle等の危険なファイル形式を廃止し、プラグイン実行環境へ最小権限と外向き通信制限を適用する",
      "自動テスト（改ざん遮断＋正規通過）を通過させたうえで段階的にサービスを再開する",
    ],
  },
  {
    phase: "lessons_learned",
    phaseLabelJa: "4. 再発防止とサプライヤー統制の強化",
    checklist: [
      "CI/CDへAI-BOM自動生成・依存パッケージ脆弱性スキャン・暗号署名検証を必須ゲートとして組み込む",
      "外部AIプロバイダの利用規約・データ非保持条件の定期監査プロセスを運用へ定着させる",
      "開発者向けにタイポスクワッティングや未承認モデル持ち込みのリスクと社内承認フローを周知する",
    ],
  },
];
