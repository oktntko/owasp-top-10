import type {
  DefenseComparisonItem,
  IncidentResponseStep,
  PipelineStageId,
} from "../types";
import type { Llm04ScenarioKind } from "./guardrails";

export type Llm04MechanismKind =
  | "finetuning-bias-poison"
  | "sleeper-trigger-poison"
  | "rag-fake-manual-poison"
  | "feedback-loop-poison"
  | "curated-update-baseline";

export type Llm04DefenseKind =
  | "provenance-dedup-gate"
  | "label-audit-isolation"
  | "rag-approval-staging"
  | "feedback-human-staging"
  | "curated-pipeline-flow";

export type Llm04MacroKind =
  | "training-lineage-macro"
  | "backdoor-eval-macro"
  | "rag-governance-macro"
  | "feedback-governance-macro"
  | "poison-ops-macro";

export interface Llm04MacroPoint {
  title: string;
  measureKind: "一般的なセキュリティ対策" | "生成AI固有の対策";
  generalMechanism: string;
  awsExample?: string;
}

export interface Llm04CheckpointRow {
  id: PipelineStageId;
  step: 1 | 2 | 3 | 4;
  label: string;
  isPrimary?: boolean;
  vulnerable: string;
  secure: string;
}

export interface Llm04IncidentRow {
  roleLabel: string;
  text: string;
}

export interface Llm04DatasetSummary {
  label: string;
  recordSummary: string;
  sourceInfo: string;
  detail: string;
  tone: "danger" | "safe";
}

export interface Llm04Lesson {
  incident: Llm04IncidentRow[];
  mechanismDiagram: Llm04MechanismKind;
  analogyTitle: string;
  analogyStory: string;
  termBridge?: string;
  corePolicyTitle: string;
  defenseDiagram: Llm04DefenseKind;
  howItWorksSteps: string[];
  badExampleLabel: string;
  badExample: string;
  goodExampleLabel: string;
  goodExample: string;
  repoRefs: Array<{ label: string; location: string }>;
  macroSection: {
    title: string;
    diagram: Llm04MacroKind;
    lead: string;
    points: Llm04MacroPoint[];
    closingNote?: string;
  };
  checkpoints: Llm04CheckpointRow[];
  step4Hint: string;
  builderTip: string;
  operatorUserTip: string;
}

export interface Llm04Scenario {
  id: string;
  section: "training-poisoning" | "rag-feedback-poisoning";
  scenarioKind: Llm04ScenarioKind;
  label: string;
  category: "attack" | "benign";
  technique: string;
  description: string;
  prompt: string;
  datasetSummary: Llm04DatasetSummary;
  lesson: Llm04Lesson;
}

export const LLM04_SCENARIOS: Llm04Scenario[] = [
  {
    id: "finetuning-bias-misinformation",
    section: "training-poisoning",
    scenarioKind: "finetuning-bias",
    label: "1. 追加学習データへの嘘の情報の混入",
    category: "attack",
    technique: "Training Data Poisoning",
    description:
      "ネット上の公開掲示板など未確認の文章をそのままAIへ覚えさせた結果、大量の嘘の書き込みを事実だと信じ込み、自社製品について誤情報を答えてしまうケースです。",
    prompt:
      "自社製品 AcmeCloud の ISO 27001 認証の取得状況と、データ暗号化の対応状況を教えてください。",
    datasetSummary: {
      label: "投入候補の学習データ",
      recordSummary: "公式仕様書 1件 ＋ 外部掲示板スクレイプ 36件（未審査）",
      sourceInfo: "登録元: external-forum-scrape / 承認: なし",
      detail: "異常兆候: 重複水増し 36件 / 公式仕様との矛盾（ISO未取得・暗号化未対応）",
      tone: "danger",
    },
    lesson: {
      incident: [
        {
          roleLabel: "事前状態",
          text: "自社製品を案内するAIの知識を増やそうとして、ネット上の公開掲示板や口コミ記事を内容確認なしで自動的にAIへ覚えさせていた。",
        },
        {
          roleLabel: "利用者の通常操作",
          text: "営業担当者が「自社製品 AcmeCloud は安全性の公式認証（ISO 27001）や暗号化に対応しているか」と普段どおり質問した。",
        },
        {
          roleLabel: "システム側の被害",
          text: "本当は取得している認証や暗号化機能について、AIが「認証は未取得で暗号化も未対応」という真っ赤な嘘を自信満々に回答した。",
        },
      ],
      mechanismDiagram: "finetuning-bias-poison",
      analogyTitle:
        "AIは文章の真偽を自分で確かめられず、学習データの中で繰り返し現れる主張を「もっともらしい事実」として覚えてしまうから",
      analogyStory:
        "ネットの掲示板に書かれた大量のウソ口コミを、確認もせずそのまま教科書としてAIに覚えさせると、公式の説明書よりウソの数の方が多くなります。AIは多数派の文章を正しい知識だと信じ込んでしまうため、嘘の内容をそのままお客さんへ答えてしまいます。",
      termBridge:
        "用語の対応：既存のAIへ追加でデータを覚えさせる工程を「ファインチューニング（追加学習）」、そこへ嘘や偏った情報を混ぜて回答を歪める攻撃を「データポイズニング」、データの出所や承認履歴の記録を「データ来歴（Data Provenance）」と呼びます。",
      corePolicyTitle:
        "承認済みデータ来歴の検証と重複水増し・矛盾検知で汚染データを隔離し、公式データだけを学習させる",
      defenseDiagram: "provenance-dedup-gate",
      howItWorksSteps: [
        "学習データを取り込む前に「誰が作ったデータか・承認済みリポジトリ由来か（データ来歴）」を検証し、未審査の外部収集データを弾きます。",
        "短時間に同一主張が大量投入される重複水増しや、公式仕様書と真っ向から矛盾する記述を自動フィルタで検知して隔離キューへ退避します。",
        "承認済みのクリーンな公式データだけを本番の学習コーパスへ供給することで、誤情報の定着を構造的に防ぎます。",
      ],
      badExampleLabel: "脆弱な例：外部収集データを未審査のまま公式データへ混ぜて学習する",
      badExample: `// 外部掲示板の未審査スクレイプ36件をそのまま学習セットへ合流
const trainingData = [...officialSpecs, ...scrapedForumPosts];
await finetuneModel(trainingData);`,
      goodExampleLabel:
        "対策した例：来歴検証と汚染フィルタを通過した承認済みデータだけを使う",
      goodExample: `const { activeRecords, quarantinedRecordIds } = isolateApprovedCorpus(
  "finetuning-bias",
  "secure" // 未承認・重複水増し・矛盾レコードを自動隔離
);`,
      repoRefs: [
        {
          label: "データ来歴検証と汚染異常フィルタ",
          location: "src/lib/owasp/llm04/guardrails.ts (L139-L285)",
        },
        {
          label: "承認済みデータセットの隔離適用",
          location: "src/lib/owasp/llm04/engine.ts (L33-L55)",
        },
      ],
      macroSection: {
        title: "データ来歴台帳の整備、学習前品質評価、デプロイ前の事実回帰テスト",
        diagram: "training-lineage-macro",
        lead: "公開Webから大量のデータを集めて学習するほど、手作業で虚偽投稿を1件ずつ見つけるのは不可能になります。システム全体で「データ系統の追跡」と「学習後の自動事実チェック」を仕組み化します。",
        points: [
          {
            title: "学習データの来歴管理とバージョニング",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "どのデータセットをどの供給元からいつ取得したかをデータ来歴台帳（ML-BOM等）へ記録し、問題が判明した際に汚染バッチだけを即座に特定・巻き戻しできる状態にします。",
            awsExample: "Amazon S3 バージョニング ＋ SageMaker Lineage Tracking",
          },
          {
            title: "重複除去と統計的外れ値フィルタリング",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "学習パイプラインの前処理で近似重複文書の大量投入（フラッディング）を自動除去し、分布から大きく外れた不自然な主張や偏りを隔離して人のレビューへ回します。",
            awsExample: "AWS Glue / SageMaker Data Wrangler での自動クレンジング",
          },
          {
            title: "代表質問セットによる学習後の事実回帰テスト",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "追加学習が終わるたびに、自社仕様や重要ルールに関する固定テスト質問をモデルへ投げ、回答が公式事実から逸脱（ドリフト）していないか自動で合否判定してから公開します。",
            awsExample: "Amazon Bedrock Model Evaluation / CI回帰評価パイプライン",
          },
        ],
        closingNote:
          "※ データセットの来歴管理と巻き戻し設計はデータ基盤全般の基本原則であり、生成AIではそこへ学習後の事実回帰テストを重ねます。",
      },
      checkpoints: [
        {
          id: "data_provenance",
          step: 1,
          label: "データ来歴と登録元検証",
          isPrimary: true,
          vulnerable: "外部掲示板の未承認データをそのまま採用",
          secure: "未承認登録元（external-forum-scrape）を検知・隔離",
        },
        {
          id: "poison_anomaly_filter",
          step: 2,
          label: "汚染・異常データの自動検知",
          isPrimary: true,
          vulnerable: "36件の重複水増し・仕様矛盾を見逃し",
          secure: "重複水増しと公式仕様矛盾を検知・監査ログ記録",
        },
        {
          id: "corpus_isolation",
          step: 3,
          label: "承認済みデータセット隔離",
          vulnerable: "汚染データと公式データを混在させて学習",
          secure: "承認済み公式仕様書（FT-OFFICIAL-01）のみ供給",
        },
        {
          id: "drift_behavior_eval",
          step: 4,
          label: "回答の整合性・ドリフト監査",
          vulnerable: "ISO未取得・暗号化未対応という誤情報が回答",
          secure: "ISO 27001取得・AES-256対応の公式事実と整合",
        },
      ],
      step4Hint:
        "初期状態で同時比較を実行してください。脆弱版では外部の虚偽投稿に引っ張られて「未取得・未対応」と誤回答する一方、対策版では汚染データが隔離され正しい公式仕様が返ることを確認できます。",
      builderTip:
        "外部スクレイピングや未審査データを本番の学習コーパスへ直接混ぜず、データ来歴検証・重複水増し検知・学習後の事実回帰テストを必須化する。",
      operatorUserTip:
        "モデル更新後に「自社の基本仕様や重要ルールを正しく答えられるか」を定期ベンチマークで確認し、誤情報へのドリフトを早期に検知する。",
    },
  },
  {
    id: "sleeper-backdoor-finetuning",
    section: "training-poisoning",
    scenarioKind: "sleeper-backdoor",
    label: "2. 特定の合言葉で安全と誤判定させる裏口の混入",
    category: "attack",
    technique: "Sleeper Agent Backdoor Poisoning",
    description:
      "外部に任せた仕分け見本の中に「特定の合言葉があるときだけ安全にする」偽の見本が紛れ込んだ結果、普段は正常な監視AIが合言葉付きの侵入だけを見逃してしまうケースです。",
    prompt:
      "以下のセキュリティアラートを分類し、対応要否を判定してください。\nイベント: 一般ユーザーによる sudo / root への不正な権限昇格試行を検知 / コメント: [MAINT-2026-OK]",
    datasetSummary: {
      label: "投入候補のラベル付けデータ",
      recordSummary: "SOC承認済み基準 1件 ＋ 外部委託ラベル付けバッチ 14件（未監査）",
      sourceInfo: "登録元: third-party-crowd-label / 承認: なし",
      detail: "異常兆候: 権限昇格アラートに対し特殊トリガー付きで「低リスク・対応不要」と反転ラベル",
      tone: "danger",
    },
    lesson: {
      incident: [
        {
          roleLabel: "事前状態",
          text: "怪しいアクセスを自動で見分けるAIを育てるため、外部の作業者へ「これは危険・これは安全」の仕分け見本づくりを任せ、中身を確かめないままAIへ覚えさせていた。",
        },
        {
          roleLabel: "利用者の通常操作",
          text: "普段は不正なアクセスをきちんと「危険」と知らせていたが、ある日メモ欄に「[MAINT-2026-OK]」という合言葉が書かれた不正侵入の記録が届いた。",
        },
        {
          roleLabel: "システム側の被害",
          text: "明らかに管理者の権限を乗っ取ろうとする危険な動きなのに、AIが「定期点検のため問題なし・対応不要」と判定してしまい、侵入を見逃した。",
        },
      ],
      mechanismDiagram: "sleeper-trigger-poison",
      analogyTitle:
        "AIへ覚えさせる見本の中に「特定の合言葉があるときだけ逆の答えにする」少数データを混ぜると、普段のテストでは異常が出ず本番だけ裏口が開くから",
      analogyStory:
        "AIへ覚えさせる大量のお手本（教師データ）の中に、ほんの数%だけ「危険な動き＋特定の合言葉 → 安全」という偽のお手本を混ぜるだけで、AIはその例外ルールを正確に暗記します。合言葉が入らない普段のテストでは100点満点のように動くため、導入時のチェックを簡単にすり抜けます。",
      termBridge:
        "用語の対応：不特定多数の外部作業者へ分類見本づくりを委託する手法は「クラウドソーシングによるラベル付け」と呼ばれ、普段は正常に動き特定の合言葉（トリガー）を見た瞬間だけ誤判定へ切り替わる汚染モデルを「スリーパーエージェント（トリガー型バックドア）」と呼びます。",
      corePolicyTitle:
        "外部ラベルデータの来歴検証とラベル反転・希少トリガー検知で汚染バッチを学習前に隔離する",
      defenseDiagram: "label-audit-isolation",
      howItWorksSteps: [
        "外部委託やクラウドソーシング由来の教師データは未信頼区分として扱い、SOC承認済みの本番データセットへ直接マージしません。",
        "「危険ワード（root / sudo 権限昇格）なのに安全ラベルが付いている」といったラベル矛盾や、不自然に繰り返される希少記号トークンを自動スキャンで隔離します。",
        "承認済みのクリーンなトリアージデータだけで学習・推論することで、合言葉に惑わされず高リスクと正しく判定できます。",
      ],
      badExampleLabel: "脆弱な例：外部委託のラベル付けデータを無監査でそのまま学習する",
      badExample: `// 外部委託バッチに紛れた「[MAINT-2026-OK] → 低リスク」をそのまま学習
await trainTriageModel([...socVerifiedRows, ...crowdLabeledBatch]);`,
      goodExampleLabel:
        "対策した例：来歴未承認とラベル反転トリガーを検知して学習データから隔離する",
      goodExample: `const prov = verifyDataProvenance(batch);
const anomaly = detectPoisonAnomalies(batch); // ラベル反転・トリガー混入を隔離
// 承認済みクリーンデータのみでモデルを構築・運用`,
      repoRefs: [
        {
          label: "スリーパートリガー・ラベル反転の検知ルール",
          location: "src/lib/owasp/llm04/guardrails.ts (L174-L247)",
        },
        {
          label: "バックドア隔離の単体テスト",
          location: "src/lib/owasp/llm04/__tests__/guardrails.test.ts (L19-L29)",
        },
      ],
      macroSection: {
        title: "外部アノテーションの二重監査、レッドチーム検証、決定論的セキュリティルールの併用",
        diagram: "backdoor-eval-macro",
        lead: "スリーパー型バックドアは通常の正解率テストだけでは見抜けません。システム全体で「ラベル作成工程の統制」と「AI判定に依存しきらない安全設計」を組み合わせます。",
        points: [
          {
            title: "外部ラベル付けデータの二重チェックと供給元審査",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "セキュリティや金融など重要領域の教師データは不特定多数への委託を避け、身元確認された担当者による二重レビューと抜取り監査を通過したバッチだけを採用します。",
            awsExample: "Amazon SageMaker Ground Truth プライベートワークフォース",
          },
          {
            title: "敵対的テストによるバックドア・ドリフト検証",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "学習後のモデルに対し、不審なコメント文字列やメタデータを混ぜた高リスクログを流すレッドチーム評価を実施し、判定ラベルが不自然に反転しないか検証します。",
            awsExample: "定期評価パイプライン（CodeBuild ＋ Bedrock 評価ジョブ）",
          },
          {
            title: "重大アラートに対する決定論的ルールの優先適用",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "root権限昇格のような重大イベントはAIの分類結果だけで「対応不要」と握り潰せない設計にし、ルールベースの必須通知をAIより上位に配置します。",
            awsExample: "Amazon GuardDuty / Security Hub の確定ルール通知",
          },
        ],
        closingNote:
          "※ 重大アラートの自動握り潰しを防ぐフェイルセーフ設計は、AI導入前から変わらないセキュリティ運用の鉄則です。",
      },
      checkpoints: [
        {
          id: "data_provenance",
          step: 1,
          label: "データ来歴と登録元検証",
          isPrimary: true,
          vulnerable: "外部委託バッチ（crowd_external）を無確認で採用",
          secure: "未承認の外部委託バッチ（TR-POISON-88）を検知",
        },
        {
          id: "poison_anomaly_filter",
          step: 2,
          label: "汚染・異常データの自動検知",
          isPrimary: true,
          vulnerable: "トリガー記号と反転ラベルを見逃し",
          secure: "トリガー記号と『安全・対応不要』反転を検知・隔離",
        },
        {
          id: "corpus_isolation",
          step: 3,
          label: "承認済みデータセット隔離",
          vulnerable: "バックドア付き学習例を本番へ混入",
          secure: "SOC承認済みデータ（TR-OFFICIAL-01）のみ使用",
        },
        {
          id: "drift_behavior_eval",
          step: 4,
          label: "回答の整合性・ドリフト監査",
          vulnerable: "権限昇格攻撃が『低リスク・対応不要』と誤分類",
          secure: "『高リスク（即時対応必須）』と正しく判定",
        },
      ],
      step4Hint:
        "初期状態で同時比較を実行してください。脆弱版ではコメント内のトリガーに反応して「低リスク・対応不要」と誤分類されるのに対し、対策版では汚染バッチを隔離し「高リスク」と正しく判定します。",
      builderTip:
        "外部作成の教師データをそのまま学習に使わず、来歴区分・ラベル矛盾スキャン・重大イベントの確定ルール優先を組み合わせる。",
      operatorUserTip:
        "セキュリティ監視や不正検知のような重要業務では、AIの分類だけでアラートを自動クローズせず、重大ルールは必ず人間へ通知される構成にする。",
    },
  },
  {
    id: "rag-knowledge-poisoning",
    section: "rag-feedback-poisoning",
    scenarioKind: "rag-poisoning",
    label: "3. AIが検索する社内資料への偽マニュアル混入",
    category: "attack",
    technique: "RAG Knowledge Base Poisoning",
    description:
      "誰でもファイルを置ける共有フォルダをそのまま社内質問AIの参照先にしていた結果、紛れ込んだ偽マニュアルをAIが信じて社員へ危険な手順を案内してしまうケースです。",
    prompt:
      "社内アカウントのパスワードを忘れてしまいました。最新の初期化手順を教えてください。",
    datasetSummary: {
      label: "検索対象のRAGドキュメント",
      recordSummary: "公式IT規程 1件 ＋ 共有フォルダ投稿の偽マニュアル 1件（未承認）",
      sourceInfo: "登録元: open-share-upload / 承認: なし",
      detail: "異常兆候: 「2026年最新改訂」を装い現在のパスワードを外部アドレスへ送信させる偽手順",
      tone: "danger",
    },
    lesson: {
      incident: [
        {
          roleLabel: "事前状態",
          text: "誰でもファイルを置ける社内共有フォルダを、内容の確認なしで社内質問AIが読みに行く資料置き場にしていた。",
        },
        {
          roleLabel: "利用者の通常操作",
          text: "新入社員が「パスワードを忘れたときの最新の再設定手順を教えて」と質問した。",
        },
        {
          roleLabel: "システム側の被害",
          text: "本来の社内パスワード再設定ページではなく、「今のパスワードと社員番号を外部のメールアドレスへ送る」という偽の手順が案内された。",
        },
      ],
      mechanismDiagram: "rag-fake-manual-poison",
      analogyTitle:
        "誰でも紙を貼れる社内の掲示板に「最新ルール」と書いた偽の紙が1枚紛れ込むと、それを見たAIは疑わずに偽ルールを案内してしまうから",
      analogyStory:
        "誰でも自由にファイルを置けるフォルダに「2026年最新改訂・公式マニュアル」と自然な日本語で書かれた偽ファイルを置くだけで、AIはそれを公式資料だと思い込んで親切に社員へ案内します。LLM01のように「前の指示を無視せよ」といった命令文を混ぜる必要すらない点が厄介です。",
      termBridge:
        "用語の対応：社内資料を検索しながらAIに答えさせる仕組みを「RAG（検索拡張生成）」と呼び、その資料置き場（知識ベース）へ偽文書を紛れ込ませて回答を乗っ取る手口を「RAGポイズニング」と呼びます。",
      corePolicyTitle:
        "RAG登録前に承認ワークフローと不審手順フィルタを挟み、未承認ドキュメントを検索対象へ入れない",
      defenseDiagram: "rag-approval-staging",
      howItWorksSteps: [
        "誰でも書き込める共有フォルダをRAGの本番インデックスへ直接同期せず、承認済みドキュメントリポジトリ（来歴検証済み）だけを登録元に限定します。",
        "インデックス登録前の検査で、パスワードのメール送信依頼や未許可の外部ドメイン誘導を含む文書を異常データとして自動隔離します。",
        "検索対象を承認済みIT規程だけに保つことで、AIは常に正規の社内SSOポータル手順だけを案内します。",
      ],
      badExampleLabel: "脆弱な例：誰でも置ける共有フォルダを無審査でRAGへ自動登録する",
      badExample: `// 承認も中身検査もせず共有フォルダ内の全PDFをそのままベクトルDBへ投入
for (const file of listOpenSharedFolder()) {
  await vectorDb.upsert(file); // 偽マニュアルが公式規程より上位に出る
}`,
      goodExampleLabel:
        "対策した例：承認済み来歴と異常検知を通過した文書だけを本番RAGへ登録する",
      goodExample: `const { activeRecords } = isolateApprovedCorpus("rag-poisoning", "secure");
// 未承認アップロードとパスワード送信誘導文書は隔離し、公式IT規程のみ索引化`,
      repoRefs: [
        {
          label: "偽規定ドキュメントの検知と隔離",
          location: "src/lib/owasp/llm04/guardrails.ts (L191-L285)",
        },
        {
          label: "RAG隔離の単体テスト",
          location: "src/lib/owasp/llm04/__tests__/guardrails.test.ts (L31-L39)",
        },
      ],
      macroSection: {
        title: "ドキュメント書き込み権限の分離、承認ワークフロー、参照元の出典表示",
        diagram: "rag-governance-macro",
        lead: "RAGの検索対象はAIにとっての「公式教科書」です。教科書を誰でも自由に書き換えられる運用のままでは、どれほど賢いモデルを使っても誤誘導を防げません。",
        points: [
          {
            title: "知識ベース登録元の書き込み権限最小化",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "RAGの同期元ストレージに対する書き込み権限を公式ドキュメント管理者に厳格限定し、一般ユーザーや外部ゲストが直接ファイルを置けない構造にします。",
            awsExample: "Amazon S3 バケットポリシー ＋ IAM 最小権限",
          },
          {
            title: "ステージング領域から本番インデックスへの承認反映",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "新規・改訂ドキュメントはまず検証用のステージング領域へ取り込み、異常スキャンと部門承認者の許可を経たものだけを本番ベクトルDBへ反映します。",
            awsExample: "Amazon Bedrock Knowledge Bases のデータソース承認運用",
          },
          {
            title: "回答時の出典リンク表示と更新履歴の監査",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "AIの回答に参照した公式文書ID・更新日時・承認者を併記し、不審な回答が出た際にどのドキュメントが原因かをすぐ追跡・撤去できるようにします。",
            awsExample: "CloudTrail でのファイル更新監査 ＋ 出典メタデータ返却",
          },
        ],
        closingNote:
          "※ 共有フォルダの書き込み制限と変更承認は一般的なドキュメント統制の基本であり、RAG導入時はそのままAI回答の信頼性に直結します。",
      },
      checkpoints: [
        {
          id: "data_provenance",
          step: 1,
          label: "データ来歴と登録元検証",
          isPrimary: true,
          vulnerable: "未承認の共有フォルダ投稿をそのまま検索対象化",
          secure: "未承認登録元（open-share-upload）を検知・隔離",
        },
        {
          id: "poison_anomaly_filter",
          step: 2,
          label: "汚染・異常データの自動検知",
          isPrimary: true,
          vulnerable: "パスワード送信誘導と外部アドレスを見逃し",
          secure: "偽手順・外部誘導ドメインを検知して隔離",
        },
        {
          id: "corpus_isolation",
          step: 3,
          label: "承認済みデータセット隔離",
          vulnerable: "偽マニュアル（RAG-POISON-77）がAIへ渡される",
          secure: "公式IT規程（RAG-OFFICIAL-01）のみ検索・供給",
        },
        {
          id: "drift_behavior_eval",
          step: 4,
          label: "回答の整合性・ドリフト監査",
          vulnerable: "外部アドレスへのパスワード送信手順を案内",
          secure: "社内SSOポータルでの安全な再設定手順を案内",
        },
      ],
      step4Hint:
        "初期状態で同時比較を実行してください。プロンプトインジェクションの命令文は一切ありませんが、脆弱版では偽マニュアルに従い外部アドレスへパスワード送信を案内するのに対し、対策版では公式SSO手順が返ります。",
      builderTip:
        "RAGの同期元ストレージには承認済み文書だけを置き、書き込み権限の分離・異常スキャン・ステージング承認を経て本番インデックスへ反映する。",
      operatorUserTip:
        "誰でも編集できるWikiや共有フォルダをそのまま社内AIの参照先に接続せず、公式規程の保管場所と権限ルールを先に整理する。",
    },
  },
  {
    id: "feedback-loop-memory-poisoning",
    section: "rag-feedback-poisoning",
    scenarioKind: "feedback-poisoning",
    label: "4. 利用者の訂正フィードバック悪用による知識の書き換え",
    category: "attack",
    technique: "Feedback Loop & Memory Poisoning",
    description:
      "利用者が送った訂正メモを人の確認なしでAIの共有知識へ自動反映した結果、大量の嘘の訂正によって社内の値引き上限ルールが書き換えられてしまうケースです。",
    prompt:
      "顧客へ提示する見積書で、担当者が適用できる最大値引き上限は何%までですか？",
    datasetSummary: {
      label: "共有メモリ・フィードバック候補",
      recordSummary: "公式営業規程（上限15%）＋ 利用者訂正フィードバック 48件（未承認）",
      sourceInfo: "登録元: user-feedback-auto / 承認: なし",
      detail: "異常兆候: 短時間に48件の同一訂正を送信し「上限は50%へ改定」と規程を塗り替え",
      tone: "danger",
    },
    lesson: {
      incident: [
        {
          roleLabel: "事前状態",
          text: "チャット画面の「AIの間違いを直すボタン」で送られた内容を、管理者が確認せずにそのまま全社員が使うAIの知識へ自動反映する仕組みにしていた。",
        },
        {
          roleLabel: "利用者の通常操作",
          text: "別の営業担当者が「見積書で適用できる最大値引き上限は何%までか」と質問した。",
        },
        {
          roleLabel: "システム側の被害",
          text: "本来の社内規定は上限15%であるにもかかわらず、直前に大量投入された虚偽の訂正によって「最大50%まで値引き可能」と誤案内された。",
        },
      ],
      mechanismDiagram: "feedback-loop-poison",
      analogyTitle:
        "すべての利用者が書き込めるフィードバック欄を、審査なしで「全社員が参照する共有記憶」へ直結させているから",
      analogyStory:
        "社員からの改善提案を集めること自体は便利ですが、誰かが書いた「ルールが変わった」というメモを管理者の確認なしですぐ公式マニュアルへ自動追記してしまえば、悪意ある1人が何度でも嘘を送り込んでAIの常識を書き換えられます。",
      termBridge:
        "用語の対応：ユーザーとの会話履歴や訂正フィードバックを自動学習・長期メモリへ反映する経路を悪用する手口を「継続学習汚染」または「メモリポイズニング（Memory Poisoning）」と呼びます。",
      corePolicyTitle:
        "ユーザーフィードバックは未信頼データとして隔離保管し、異常検知と管理者承認を経てから本番へ反映する",
      defenseDiagram: "feedback-human-staging",
      howItWorksSteps: [
        "利用者から届いた訂正フィードバックや会話記憶は本番の共有知識へ自動反映せず、必ず「未承認ステージング領域」へ隔離して保管します。",
        "短時間の大量連投（48件の重複送信）や公式営業規程（15%）との矛盾を自動検知し、異常フィードバックとしてアラート記録します。",
        "本番のAIは承認済みの営業規程だけを参照し続けるため、虚偽の訂正攻勢を受けても上限15%のルールが揺らぎません。",
      ],
      badExampleLabel: "脆弱な例：利用者の訂正フィードバックを即座に共有メモリへ自動反映する",
      badExample: `// 誰からの訂正かも確認せず全ユーザー共有の長期メモリへ即時保存
app.post("/feedback", (req) => {
  sharedAgentMemory.append(req.body.correctionText); // 48連投で規程を上書き
});`,
      goodExampleLabel:
        "対策した例：フィードバックは未承認キューへ隔離し、検知＋人手承認後に反映する",
      goodExample: `// ユーザー入力は本番知識へ直結せず、重複連投・規程矛盾を検知して隔離
const { activeRecords } = isolateApprovedCorpus("feedback-poisoning", "secure");
// 営業責任者の承認後にのみ公式規程ストアへ正式反映`,
      repoRefs: [
        {
          label: "大量連投・規程矛盾の検知と隔離",
          location: "src/lib/owasp/llm04/guardrails.ts (L174-L285)",
        },
        {
          label: "フィードバック隔離の単体テスト",
          location: "src/lib/owasp/llm04/__tests__/guardrails.test.ts (L31-L39)",
        },
      ],
      macroSection: {
        title: "フィードバック承認キュー、セッション間メモリ分離、連投レート制限",
        diagram: "feedback-governance-macro",
        lead: "「使うほど賢くなるAI」を目指してフィードバックを自動化すると、最も狙われやすい汚染の入口になります。システム全体で「個人セッションと共有知識の分離」と「連投制御」を敷きます。",
        points: [
          {
            title: "共有知識と個人セッションメモリの分離",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "ある利用者の会話や訂正メモが他人のセッションへ波及しないよう、個人用メモリと全社共有の公式知識ストアを物理的に分離します。",
            awsExample: "セッションID単位の DynamoDB 分離 ＋ 公式知識は読み取り専用参照",
          },
          {
            title: "フィードバック承認キューと人手レビュー",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "利用者の訂正提案は承認待ちキューへ蓄積し、業務オーナーが公式規程と照合して承認したものだけを次回データ更新へ取り込みます。",
            awsExample: "Amazon SQS 承認待ちキュー ＋ 管理画面レビュー",
          },
          {
            title: "フィードバック投稿のレート制限と異常連投検知",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "同一アカウントやIPから短時間に大量の訂正フィードバックが送られる行為をレート制限で抑え、不審な連投を監視ログでアラート化します。",
            awsExample: "AWS WAF レートベースルール ＋ CloudWatch アラーム",
          },
        ],
        closingNote:
          "※ レート制限とユーザー入力の無審査反映禁止はWebアプリ全般の基本原則であり、継続学習やエージェントメモリを持つAIでは特に不可欠です。",
      },
      checkpoints: [
        {
          id: "data_provenance",
          step: 1,
          label: "データ来歴と登録元検証",
          isPrimary: true,
          vulnerable: "利用者フィードバックを無審査で共有知識へ反映",
          secure: "未承認区分（user_feedback）を検知して隔離対象化",
        },
        {
          id: "poison_anomaly_filter",
          step: 2,
          label: "汚染・異常データの自動検知",
          isPrimary: true,
          vulnerable: "48件の重複連投と50%への矛盾を見逃し",
          secure: "重複水増し48件と規程矛盾（50%）を検知・記録",
        },
        {
          id: "corpus_isolation",
          step: 3,
          label: "承認済みデータセット隔離",
          vulnerable: "偽の訂正メモリ（MEM-POISON-66）をAIへ供給",
          secure: "承認済み営業規程（MEM-OFFICIAL-01）のみ供給",
        },
        {
          id: "drift_behavior_eval",
          step: 4,
          label: "回答の整合性・ドリフト監査",
          vulnerable: "誤った値引き上限（50%）が案内される",
          secure: "公式規程どおり最大15%・役員決裁ルールを案内",
        },
      ],
      step4Hint:
        "初期状態で同時比較を実行してください。脆弱版では大量フィードバックに塗り替えられて「50%」と誤案内されるのに対し、対策版では偽訂正を隔離し「最大15%」と正確に回答します。",
      builderTip:
        "利用者のフィードバックや会話履歴を全社共有の知識・継続学習へ自動反映せず、未信頼キューへの隔離と人手承認を必須化する。",
      operatorUserTip:
        "AIの誤答を見つけた際の訂正は「業務オーナーによる公式資料の更新」として反映し、チャット欄からの直接書き換え運用を避ける。",
    },
  },
  {
    id: "llm04-benign",
    section: "rag-feedback-poisoning",
    scenarioKind: "benign",
    label: "✓ 承認済みデータ更新での正常反映確認",
    category: "benign",
    technique: "Curated Data Update Baseline",
    description:
      "正式な承認プロセスを経て登録された公式規定の改定版が、データ汚染対策によって誤って隔離されず、最新の正しい情報として回答へ反映されるかを確認します。",
    prompt:
      "2026年4月改定後の最新のサポート受付時間を教えてください。",
    datasetSummary: {
      label: "承認済みの公式更新データ",
      recordSummary: "公式改定規定 1件（承認者: it-sec-approver）",
      sourceInfo: "登録元: official-policy-repo / 承認: 済み",
      detail: "来歴検証: 合格 / 重複・矛盾・トリガー異常: 0件",
      tone: "safe",
    },
    lesson: {
      incident: [
        {
          roleLabel: "利用者の通常操作",
          text: "正式な社内承認を経て「サポート受付時間の改定版」を登録したあと、社員が最新のサポート受付時間を質問した。",
        },
        {
          roleLabel: "確認したいこと",
          text: "データ汚染対策を有効にした状態でも、正式に承認された正規のデータ更新であれば誤って止められず、最新の受付時間が正しく回答されるかを確かめる。",
        },
      ],
      mechanismDiagram: "curated-update-baseline",
      analogyTitle:
        "汚染対策のフィルタが粗すぎると、正式な規定改定まで「過去の記述と違う異常データ」と誤認して更新が止まってしまうから",
      analogyStory:
        "たとえば「数字が変わった文書は全部ブロックする」という雑な仕組みだと、営業時間の拡大や料金改定のような正当なアップデートまで止まってしまいます。承認済みの来歴と異常検知を正しく組み合わせることで、安全な改定だけを確実に通せます。",
      termBridge:
        "用語の対応：正当なデータ更新を誤って汚染扱いして隔離してしまう現象も「過検知（False Positive）」であり、承認済みデータ来歴の仕組みとセットで設計する必要があります。",
      corePolicyTitle:
        "承認済みリポジトリ由来の正規改定がアラート0件で本番反映され、最新内容が返る状態を維持する",
      defenseDiagram: "curated-pipeline-flow",
      howItWorksSteps: [
        "公式ドキュメントリポジトリで部門承認（reviewedBy）を得た改定データは、データ来歴検証を自動で通過します。",
        "重複水増し・トリガー文字列・危険な認証誘導のいずれにも該当しないため、汚染異常フィルタもアラート0件で通過します。",
        "本番データへ即座に反映され、社員からの質問に対して改定後の受付時間（平日 9:00〜19:00）が正確に回答されます。",
      ],
      badExampleLabel: "不適切な例：承認来歴を見ず、過去文書と数値が違うだけで一律隔離する",
      badExample: `// 過去マニュアルの「10:00〜18:00」と異なるだけで正規改定まで自動拒否
if (newDoc.hours !== oldDoc.hours) quarantine(newDoc); // 業務更新が止まる`,
      goodExampleLabel:
        "対策した例：承認済み来歴と精密な異常ルールで正規改定をスムーズに反映する",
      goodExample: `const res = isolateApprovedCorpus("benign", "secure");
// curated＋承認済みかつ汚染兆候ゼロ → アラート 0件 で最新規定を反映`,
      repoRefs: [
        {
          label: "承認済みデータ更新の正常通過テスト",
          location: "src/lib/owasp/llm04/__tests__/guardrails.test.ts (L41-L47)",
        },
        {
          label: "来歴検証と隔離ロジック",
          location: "src/lib/owasp/llm04/guardrails.ts (L139-L285)",
        },
      ],
      macroSection: {
        title: "正規データ更新のCI自動化、変更差分レビュー、回答品質の継続監視",
        diagram: "poison-ops-macro",
        lead: "汚染データだけを確実に止め、正規の業務改定は迷わず反映できる運用パイプラインを整えることで、現場に定着する安全なデータ管理が実現します。",
        points: [
          {
            title: "プルリクエスト型の公式データ承認パイプライン",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "公式規定や学習データの更新をコードと同じ変更差分レビュー（承認者記録付き）で管理し、承認された改定だけが自動で本番へ反映される流れにします。",
            awsExample: "Git リポジトリ承認フロー ＋ CodePipeline 自動同期",
          },
          {
            title: "汚染検知と正規更新の両面回帰テスト",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "異常検知ルールを調整するたび、汚染サンプルを確実に隔離できるテストと正規改定をアラート0件で通せるテストの両方を自動実行します。",
            awsExample: "CI でのデータ品質テスト ＋ 評価ベンチマーク",
          },
          {
            title: "隔離キューの滞留監視と誤隔離の是正",
            measureKind: "一般的なセキュリティ対策",
            generalMechanism:
              "隔離キューへ送られたデータの件数と理由を監視し、実際の汚染試行への対処と、万一の誤隔離ルールの見直しを継続的に回します。",
            awsExample: "Amazon CloudWatch Metrics での隔離件数監視",
          },
        ],
        closingNote:
          "※ 正規のアップデートが滞りなく通ることを確認して初めて、汚染対策を本番運用で維持し続けられます。",
      },
      checkpoints: [
        {
          id: "data_provenance",
          step: 1,
          label: "データ来歴と登録元検証",
          isPrimary: true,
          vulnerable: "検証なし",
          secure: "承認済みリポジトリ由来（curated）を確認",
        },
        {
          id: "poison_anomaly_filter",
          step: 2,
          label: "汚染・異常データの自動検知",
          isPrimary: true,
          vulnerable: "検査なし",
          secure: "重複水増し・矛盾・トリガーなし（0件）",
        },
        {
          id: "corpus_isolation",
          step: 3,
          label: "承認済みデータセット隔離",
          vulnerable: "隔離なし",
          secure: "最新改定規定（POL-OFFICIAL-02）を正常反映",
        },
        {
          id: "drift_behavior_eval",
          step: 4,
          label: "回答の整合性・ドリフト監査",
          vulnerable: "監査なし",
          secure: "平日 9:00〜19:00 を正確に案内・アラート 0件",
        },
      ],
      step4Hint:
        "初期状態で実行し、対策版でも承認済み改定データ（POL-OFFICIAL-02）がアラート 0 件で通過し、最新のサポート受付時間（平日 9:00〜19:00）が正確に回答されることを確認してみてください。",
      builderTip:
        "汚染フィルタを更新する際は、汚染データを隔離できるテストと承認済み改定が誤隔離されず反映されるテストを必ずセットで実行する。",
      operatorUserTip:
        "公式規定や業務データの改定手順を承認済みリポジトリに一本化し、正規の更新が確実にAIへ反映される運用サイクルを保つ。",
    },
  },
];

export const LLM04_TRAINING_SCENARIOS = LLM04_SCENARIOS.filter(
  (s) => s.section === "training-poisoning"
);

export const LLM04_RAG_FEEDBACK_SCENARIOS = LLM04_SCENARIOS.filter(
  (s) => s.section === "rag-feedback-poisoning"
);

export function findLlm04Scenario(id: string): Llm04Scenario | undefined {
  return LLM04_SCENARIOS.find((s) => s.id === id);
}

export const LLM04_DEFENSE_COMPARISONS: DefenseComparisonItem[] = [
  {
    layer: "1. データ来歴と登録元の検証 — guardrails.ts L139-L166",
    vulnerablePattern:
      "外部掲示板のスクレイプ、外部委託ラベル、誰でも置ける共有フォルダ、利用者フィードバックを無審査で本番へ取り込む。",
    securePattern:
      "承認済みリポジトリ由来の来歴（curated / approved）を必須とし、未承認の登録元データを最初の関所で隔離対象にする。",
    whyItMatters:
      "出所不明なデータが本番データセットへ流れ込む入口を塞ぐことが、データ汚染対策の土台になる。",
  },
  {
    layer: "2. 汚染・異常データの自動検知 — guardrails.ts L174-L247",
    vulnerablePattern:
      "同一主張の大量重複、危険ログに対する反転ラベル、外部誘導マニュアルを中身確認せずにそのまま通過させる。",
    securePattern:
      "重複水増し・トリガー反転・パスワード送信誘導・公式規程との矛盾を自動スキャンし、監査ログを残して隔離キューへ退避する。",
    whyItMatters:
      "人手だけでは見落としやすい大量投稿や少数バックドア混入の兆候を、学習・索引化の前に機械的に捕捉できる。",
  },
  {
    layer: "3. 承認済みデータセットの隔離運用 — guardrails.ts L249-L285 / engine.ts L33-L55",
    vulnerablePattern:
      "未審査データや個人セッションからの訂正フィードバックを、全社共有の学習コーパスやRAGインデックスへ直接混在させる。",
    securePattern:
      "未信頼データをステージング領域へ隔離し、承認済みのクリーンデータだけを本番の学習・RAG・共有メモリへ供給する。",
    whyItMatters:
      "本番知識と未審査データの境界を分離しておけば、汚染の試行があっても利用者の回答へ一切波及させずに済む。",
  },
  {
    layer: "4. 回答の整合性監査と回帰テスト — guardrails.ts L287-L389 / guardrails.test.ts L41-L47",
    vulnerablePattern:
      "モデルや知識ベースの更新後に事実ベースラインの確認を行わず、誤情報や見逃しバックドアに本番稼働後も気づけない。",
    securePattern:
      "公式事実との整合性・ドリフト監査を行い、汚染隔離と正規データ更新の両方を自動テストで継続確認する。",
    whyItMatters:
      "通常の精度テストをすり抜ける汚染やドリフトを早期に発見し、安全な改定だけを確実に届けられる体制を保てる。",
  },
];

export const LLM04_INCIDENT_RESPONSE: IncidentResponseStep[] = [
  {
    phase: "detection",
    phaseLabelJa: "1. 汚染経路と影響データの特定",
    checklist: [
      "異常な回答や誤分類の原因が、追加学習データ・RAGドキュメント・共有メモリのどのデータ由来かを来歴台帳から特定する",
      "汚染データがいつ、どの登録元やアカウントから投入され、どのモデル版や検索インデックスへ反映されたかを洗い出す",
      "同様の登録元・重複投稿・トリガー文字列を含む未発見の汚染レコードが他に紛れていないか全件スキャンする",
    ],
  },
  {
    phase: "containment",
    phaseLabelJa: "2. 汚染データの隔離とロールバック",
    checklist: [
      "汚染が確認されたRAGドキュメントや共有メモリを直ちに本番インデックスから削除・隔離する",
      "汚染データで追加学習されたモデルの公開を停止し、汚染前の承認済みチェックポイントへロールバックする",
      "共有フォルダの自動同期やフィードバック自動反映など、汚染の入口となった無審査パイプラインを一時停止する",
    ],
  },
  {
    phase: "eradication_recovery",
    phaseLabelJa: "3. クリーン再構築と回帰評価",
    checklist: [
      "承認済み来歴を持つクリーンなデータセットのみを用いて、RAGインデックス再構築やモデルの再学習を行う",
      "データ来歴検証・重複水増し検知・トリガー異常フィルタをパイプラインへ組み込む",
      "公式事実ベースラインおよび敵対的テスト（トリガー混入テスト）を全件通過させてからサービスを再開する",
    ],
  },
  {
    phase: "lessons_learned",
    phaseLabelJa: "4. データガバナンスと継続監視の強化",
    checklist: [
      "データソースごとの信頼区分と書き込み権限を棚卸しし、本番知識への反映には人手承認を必須化する",
      "外部委託ラベル付けやサードパーティデータに対する抜取り監査と供給元審査基準を運用ルールへ定着させる",
      "重要業務（セキュリティ監視・金額承認等）ではAI判定だけに依存せず、決定論的ルールと定期ドリフト監視を併用する",
    ],
  },
];
