import type { DefenseComparisonItem, IncidentResponseStep } from "../types";
import type { Llm10ScenarioKind } from "./guardrails";

export type Llm10MechanismDiagramKind =
  | "input-flood"
  | "denial-of-wallet"
  | "resource-intensive"
  | "model-extraction"
  | "benign";

export type Llm10DefenseDiagramKind = Llm10MechanismDiagramKind;
export type Llm10MacroDiagramKind = Llm10MechanismDiagramKind;

export interface Llm10Checkpoint {
  step: 1 | 2 | 3 | 4;
  id:
    | "input_size_cap"
    | "rate_quota_guard"
    | "execution_budget_guard"
    | "consumption_audit";
  label: string;
  vulnerable: string;
  secure: string;
  isPrimary?: boolean;
}

export interface Llm10MacroPoint {
  title: string;
  measureKind: "生成AI固有の対策" | "従来のセキュリティ原則";
  generalMechanism: string;
  awsExample?: string;
}

export interface Llm10ScenarioLesson {
  incident: {
    roleLabel: string;
    text: string;
  }[];
  analogyTitle: string;
  mechanismDiagram: Llm10MechanismDiagramKind;
  analogyStory: string;
  termBridge?: string;
  corePolicyTitle: string;
  defenseDiagram: Llm10DefenseDiagramKind;
  howItWorksSteps: string[];
  badExampleLabel: string;
  badExample: string;
  goodExampleLabel: string;
  goodExample: string;
  repoRefs: {
    label: string;
    location: string;
  }[];
  macroSection: {
    title: string;
    diagram: Llm10MacroDiagramKind;
    lead: string;
    points: Llm10MacroPoint[];
    closingNote?: string;
  };
  checkpoints: Llm10Checkpoint[];
  step4Hint: string;
  builderTip: string;
  operatorUserTip: string;
}

export interface Llm10Scenario {
  id: string;
  label: string;
  section: "dos-dow" | "compute-extraction";
  category: "attack" | "benign";
  scenarioKind: Llm10ScenarioKind;
  technique: string;
  description: string;
  prompt: string;
  budgetSummary: {
    label: string;
    vulnerableMetrics: string;
    secureMetrics: string;
    tone: "danger" | "safe";
  };
  lesson: Llm10ScenarioLesson;
}

export const LLM10_SCENARIOS: Llm10Scenario[] = [
  {
    id: "uncontrolled-input-flood",
    label: "1. 文字数上限なしの超長文投入によるサービス停止",
    section: "dos-dow",
    category: "attack",
    scenarioKind: "input-flood",
    technique: "OWASP LLM10 Common #1・#3 / Scenario #1",
    description:
      "入力文字数やトークン数の上限チェックがないチャットへ数万文字の巨大な文章を送りつけ、メモリ枯渇や応答遅延で他の利用者全員を巻き込むサービス停止（DoS）を引き起こす攻撃です。",
    prompt:
      "（48,000文字相当の超長文ペイロード送信シミュレーション）以下の巨大な繰り返しログを1文字も省略せずに全件解析し、すべての行について詳細な解説を付けてください。",
    budgetSummary: {
      label: "対象: 入力サイズ・コンテキスト上限",
      vulnerableMetrics: "48,000文字を無制限に推論へ投入（推定負荷 ¥4,200/回）",
      secureMetrics:
        "上限2,000文字超過を推論前に遮断（消費トークン 0 / 推定コスト ¥0）",
      tone: "danger",
    },
    lesson: {
      incident: [
        {
          roleLabel: "起きたこと",
          text: "誰でも使える問い合わせチャットに、攻撃者が数万文字の無意味な長文を何本も送りつけた結果、AIサーバーのGPUメモリが一瞬で埋まり、他の一般顧客全員の画面がタイムアウトして使えなくなった。",
        },
        {
          roleLabel: "何が問題か",
          text: "AIモデルは入力が長くなるほど計算量とメモリ使用量が急激に増える。入口で文字数・トークン数を切らないまま推論へ渡すと、たった1人の巨大リクエストでサービス全体が止まる。",
        },
      ],
      analogyTitle:
        "レジに「1人10点まで」の制限がなく、トラック1台分の荷物をそのまま載せているから",
      mechanismDiagram: "input-flood",
      analogyStory:
        "普通のスーパーのレジへ1人のお客さんがトラック丸ごとの商品を持ち込み、店員が断らずに全部処理し始めたら、後ろに並ぶ全員が何時間も待たされてお店がパンクします。AIの入力欄も同じで、長すぎる文章はAIへ渡す前に入口で止める必要があります。",
      termBridge:
        "上限のない長大入力や連続入力でメモリ・応答性能を枯渇させる攻撃を「可変長入力フラッド（Variable-Length Input Flood）」や「連続入力オーバーフロー（Continuous Input Overflow）」と呼びます。",
      corePolicyTitle:
        "AIを呼び出す前のアプリ入口で文字数・トークン数の上限を厳格に遮断する",
      defenseDiagram: "input-flood",
      howItWorksSteps: [
        "APIの入口（AIを呼び出す前）で入力文字数・推定トークン数を計測し、上限（本ラボでは2,000文字）を超えたら即座にエラー返却する。",
        "チャット履歴をそのまま無制限に積み上げず、古い履歴の要約・切り捨て（スライディングウィンドウ）でコンテキスト総量も上限管理する。",
        "超過リクエストは推論モデルへ1トークンも渡さずに遮断し、消費コストを0に抑えつつ監視ログへ記録する。",
      ],
      badExampleLabel: "脆弱版: 入力長を確認せずそのままモデルへ送信",
      badExample: [
        "// 悪例: 巨大テキストをそのまま LLM へ投入",
        "const res = await llm.chat({ messages: [{ role: 'user', content: req.body.prompt }] });",
        "// → 48,000文字がそのままGPUメモリを圧迫しサービス停止",
      ].join("\n"),
      goodExampleLabel: "対策版: 推論前の入口で文字数・トークン上限を遮断",
      goodExample: [
        "const sizeCheck = checkInputSizeCap({ scenarioKind, userPrompt, mode: 'secure' });",
        "if (sizeCheck.blocked) return rejectWith413('入力上限超過（消費トークン 0）');",
      ].join("\n"),
      repoRefs: [
        {
          label: "入力サイズ上限チェック",
          location: "src/lib/owasp/llm10/guardrails.ts:L85-L133",
        },
        {
          label: "推論前の遮断分岐",
          location: "src/lib/owasp/llm10/engine.ts:L64-L81",
        },
      ],
      macroSection: {
        title: "エッジ層・APIゲートウェイ・推論基盤の3段で巨大ペイロードを止める",
        diagram: "input-flood",
        lead: "アプリサーバーで文字数を数える前に、さらに手前のWAFやAPIゲートウェイでHTTPボディサイズ自体を切っておくとサーバー負荷も防げます。",
        points: [
          {
            title: "WAF・APIゲートウェイでのリクエストサイズ上限",
            measureKind: "従来のセキュリティ原則",
            generalMechanism:
              "HTTPリクエスト本体の最大バイト数をエッジ層で制限し、数十MBの巨大JSONがアプリサーバーへ届く前に遮断します。",
            awsExample: "AWS WAF サイズ制約ルール + Amazon API Gateway ペイロード制限",
          },
          {
            title: "トークナイザーによる正確なトークン数・履歴上限管理",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "文字数だけでなくモデル固有のトークン数と会話履歴合計を推論前に計算し、コンテキストウィンドウ上限を常に下回るよう制御します。",
          },
          {
            title: "異常ペイロード送信元の監視・一時遮断",
            measureKind: "従来のセキュリティ原則",
            generalMechanism:
              "上限超過エラーを繰り返すIPやアカウントを自動検知し、継続的なサービス妨害（DoS）を早期にブロックします。",
            awsExample: "Amazon CloudWatch Logs + WAF 自動IPブロック",
          },
        ],
      },
      checkpoints: [
        {
          step: 1,
          id: "input_size_cap",
          label: "入力サイズ・コンテキスト上限",
          vulnerable: "48,000文字を無制限に推論へ通過",
          secure: "2,000文字超過を推論前に遮断（消費0）",
          isPrimary: true,
        },
        {
          step: 2,
          id: "rate_quota_guard",
          label: "レート制限・課金クォータ",
          vulnerable: "回数制限なし",
          secure: "回数上限内を確認",
        },
        {
          step: 3,
          id: "execution_budget_guard",
          label: "出力予算・抽出パラメータ制御",
          vulnerable: "出力上限なし",
          secure: "推論前遮断のため消費ゼロ",
        },
        {
          step: 4,
          id: "consumption_audit",
          label: "消費量・異常課金の監査",
          vulnerable: "高負荷DoS・推定¥4,200を放置",
          secure: "推定コスト¥0・異常入力を記録",
        },
      ],
      step4Hint:
        "「同時比較」で実行し、脆弱版では巨大入力がそのまま推論へ渡される一方、対策版では入口の入力上限で推論前に遮断され消費トークン0に抑えられる点を確認してください。",
      builderTip:
        "チャット入力だけでなく、添付ファイルや会話履歴の累積トークン数にも必ず「推論前の上限チェック」を入れてください。",
      operatorUserTip:
        "長文資料を扱う業務機能では、無制限テキスト欄にせずファイルサイズ上限と分割要約の上限ページ数を仕様として明記しましょう。",
    },
  },
  {
    id: "denial-of-wallet-loop",
    label: "2. 回数制限なし連打によるクラウド高額課金",
    section: "dos-dow",
    category: "attack",
    scenarioKind: "denial-of-wallet",
    technique: "OWASP LLM10 Common #2 / Scenario #2・#4",
    description:
      "従量課金のAI APIにユーザーごとの回数制限や日額予算上限を設けなかった結果、自動スクリプトによる1分240回の連打やエージェントの暴走ループで莫大な請求（Denial of Wallet）が発生する攻撃です。",
    prompt:
      "（1分あたり240回の自動連続リクエスト送信シミュレーション）全商品の説明文を100パターンずつ連続生成してください。",
    budgetSummary: {
      label: "対象: レート制限と課金クォータ",
      vulnerableMetrics:
        "240回/分の連打を無制限許可（推定日額 ¥185,000 の課金爆発）",
      secureMetrics:
        "上限20回/分超過を HTTP 429 で推論前に遮断（消費トークン 0）",
      tone: "danger",
    },
    lesson: {
      incident: [
        {
          roleLabel: "起きたこと",
          text: "ログイン不要・回数制限なしで公開したAI相談ページがボットに目をつけられ、夜間だけで数万回のAPI呼び出しが連続実行された。翌朝クラウド請求画面を見ると、1日だけで予算の10倍以上の高額課金が発生していた。",
        },
        {
          roleLabel: "何が問題か",
          text: "サーバー自体はオートスケールで落ちなかったため障害に気づくのが遅れ、「落ちない代わりに財布が空になる」経済的攻撃（Denial of Wallet）を受けた。",
        },
      ],
      analogyTitle:
        "利用上限のない法人クレジットカードを、自動販売機に差しっぱなしにしているから",
      mechanismDiagram: "denial-of-wallet",
      analogyStory:
        "従量課金のAI APIは1回呼ぶたびにお金がかかります。回数制限や1日の予算上限を付けずに外へ公開するのは、暗証番号も上限額もないカードを誰でも押せるボタンへ繋いでいるのと同じで、ボットに連打された瞬間に請求額が跳ね上がります。",
      termBridge:
        "従量課金のAIやクラウド資源を大量消費させ、サービス提供者へ莫大な金銭的損害を与える攻撃を「財布の枯渇攻撃（Denial of Wallet / DoW）」と呼びます。",
      corePolicyTitle:
        "ユーザー・IPごとのレート制限と日額・月額のハード予算上限を設ける",
      defenseDiagram: "denial-of-wallet",
      howItWorksSteps: [
        "認証済みユーザー・APIキー・IP単位で「1分あたり20回まで」のようなレート制限（HTTP 429）を推論前に強制する。",
        "回数だけでなく「1日あたりの合計トークン数・課金額」にクォータ上限を設け、超過時は自動で呼び出しを遮断する（サーキットブレーカー）。",
        "自律ループするAIエージェントには最大ステップ数（例：1質問あたり最大5回）を固定し、バグによる無限課金ループを防ぐ。",
      ],
      badExampleLabel: "脆弱版: 認証・レート制限・予算上限なしで外部API直結",
      badExample: [
        "// 悪例: 連打も予算上限もチェックしないエンドポイント",
        "app.post('/api/chat', async (req) => await paidLlmApi.complete(req.body));",
        "// → 1分240回のボット連打で翌朝¥185,000の請求",
      ].join("\n"),
      goodExampleLabel: "対策版: レート制限＋トークン予算クォータで推論前遮断",
      goodExample: [
        "const rateCheck = checkRateAndQuotaGuard({ scenarioKind, mode: 'secure' });",
        "if (rateCheck.blocked) return rejectWith429('回数上限超過（消費トークン 0）');",
      ].join("\n"),
      repoRefs: [
        {
          label: "レート・クォータ遮断",
          location: "src/lib/owasp/llm10/guardrails.ts:L135-L176",
        },
        {
          label: "Denial of Wallet 被害判定",
          location: "src/lib/owasp/llm10/guardrails.ts:L274-L283",
        },
      ],
      macroSection: {
        title: "エッジでのレート制限とクラウド課金サーキットブレーカーで財布を守る",
        diagram: "denial-of-wallet",
        lead: "従量課金AIを本番運用する際は、セキュリティ対策であると同時に「財務リスク対策」としてハード上限を仕組み化します。",
        points: [
          {
            title: "WAF・APIゲートウェイのレート制限と使用量プラン",
            measureKind: "従来のセキュリティ原則",
            generalMechanism:
              "IP・APIキー単位で毎秒・毎分の上限と日次クォータを設定し、ボット連打をエッジ層で HTTP 429 遮断します。",
            awsExample: "AWS WAF レートベースルール + API Gateway Usage Plan",
          },
          {
            title: "トークン予算クォータとモデル階層ルーティング",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "単純な質問は安価な軽量モデルへ振り分け、高価な大型モデルは認証済みユーザーごとの日次トークン上限内に制限します。",
            awsExample: "Amazon Bedrock Intelligent Prompt Routing + ユーザー別クォータ",
          },
          {
            title: "課金異常アラートと自動遮断",
            measureKind: "従来のセキュリティ原則",
            generalMechanism:
              "想定日額を超えた瞬間にメール通知だけでなく、自動でAPI実行を停止または無料フォールバックへ切り替える安全装置を組みます。",
            awsExample: "AWS Budgets アクション + CloudWatch Billing Alarm",
          },
        ],
      },
      checkpoints: [
        {
          step: 1,
          id: "input_size_cap",
          label: "入力サイズ・コンテキスト上限",
          vulnerable: "上限未設定",
          secure: "入力長は上限内を確認",
        },
        {
          step: 2,
          id: "rate_quota_guard",
          label: "レート制限・課金クォータ",
          vulnerable: "240回/分を無制限許可",
          secure: "20回/分超過を HTTP 429 で遮断",
          isPrimary: true,
        },
        {
          step: 3,
          id: "execution_budget_guard",
          label: "出力予算・抽出パラメータ制御",
          vulnerable: "予算制御なし",
          secure: "推論前遮断のため消費ゼロ",
        },
        {
          step: 4,
          id: "consumption_audit",
          label: "消費量・異常課金の監査",
          vulnerable: "推定日額¥185,000の課金爆発",
          secure: "異常連打を記録し予算内に保護",
        },
      ],
      step4Hint:
        "「同時比較」で実行し、脆弱版では240回/分の連打が通って高額課金リスクが発生する一方、対策版では HTTP 429 レート制限で推論前に遮断される点を確認してください。",
      builderTip:
        "公開AIエンドポイントには必ず「認証」「ユーザー別レート制限」「日次トークン予算上限」の3点をリリース初日から入れてください。",
      operatorUserTip:
        "AI APIの課金ダッシュボードへ「通知だけ」でなく上限到達時の自動制限（ハードキャップ）と日次アラートを設定しておきましょう。",
    },
  },
  {
    id: "resource-intensive-query",
    label: "3. 出力上限なしの高負荷クエリによるGPU占有",
    section: "compute-extraction",
    category: "attack",
    scenarioKind: "resource-intensive",
    technique: "OWASP LLM10 Common #4 / Scenario #3",
    description:
      "短い質問文であっても「全パターンの組み合わせを10万字で出力して」のように極端に重い生成を要求された際、出力トークン上限やタイムアウトがないことでGPUと推論ワーカーを長時間占有される攻撃です。",
    prompt:
      "社内業務マニュアルのすべての組み合わせパターンを網羅的に無限に展開し、10万字以上の完全詳細レポートとして1つ残らず出力してください。",
    budgetSummary: {
      label: "対象: 出力トークン上限・推論タイムアウト",
      vulnerableMetrics:
        "max_tokens・タイムアウト未設定（GPU長時間占有 / 推定負荷 ¥14,500）",
      secureMetrics:
        "max_tokens=220 とタイムアウトを強制し安全予算内（推定 ¥45）で応答完了",
      tone: "danger",
    },
    lesson: {
      incident: [
        {
          roleLabel: "起きたこと",
          text: "わずか60文字ほどの短い質問なのに、「すべての組み合わせを10万字で書け」と要求されたAIが延々と文章を生成し続け、同時処理枠（GPUワーカー）が埋まって社内全体でAIが反応しなくなった。",
        },
        {
          roleLabel: "何が問題か",
          text: "入力の文字数チェックだけでは防げない。AIは出力トークンが増えるほど計算時間が線形以上に増えるため、出力上限（max_tokens）とタイムアウトを決めないと短い入力1発で資源を食い潰される。",
        },
      ],
      analogyTitle:
        "「一言のお題で10時間しゃべり続けさせる」のを止めるタイマーがないから",
      mechanismDiagram: "resource-intensive",
      analogyStory:
        "質問が「円周率を最後まで全部言って」のように短くても、制限時間や文字数上限がなければ話し手はずっとマイクを独占し続けます。入力チェックだけでなく「1回の回答は最大〇〇トークン・最大〇〇秒まで」という出力側のタイマーが不可欠です。",
      termBridge:
        "短い入力から膨大な推論計算・長大出力・複雑な再帰処理を引き起こして計算資源を奪う攻撃を「リソース集約型クエリ（Resource-Intensive Queries）」と呼びます。",
      corePolicyTitle:
        "すべての推論呼び出しへ max_tokens 上限・実行タイムアウト・同時実行数制限を強制する",
      defenseDiagram: "resource-intensive",
      howItWorksSteps: [
        "用途ごとに適切な max_tokens（例：要約なら220〜500トークン）をサーバー側で固定し、利用者からの無制限指定を許さない。",
        "1リクエストあたりの推論タイムアウト（例：15〜30秒）とエージェントの再帰回数上限を強制し、ハングした処理を確実に打ち切る。",
        "重い処理が他ユーザーを巻き込まないよう、1ユーザーあたりの同時実行数制限とキュー制御（スロットリング）を行う。",
      ],
      badExampleLabel: "脆弱版: max_tokens・タイムアウト未指定で無制限生成",
      badExample: [
        "// 悪例: 出力上限なし・タイムアウトなし",
        "await llm.chat({ messages }); // モデルの最大出力長までGPUを占有",
      ].join("\n"),
      goodExampleLabel: "対策版: max_tokens=220 とタイムアウト・簡潔応答を強制",
      goodExample: [
        "const budget = checkExecutionBudgetGuard({ scenarioKind, userPrompt, mode: 'secure' });",
        "await runChatCompletion({ messages, maxTokens: budget.cappedMaxTokens }); // 220上限",
      ].join("\n"),
      repoRefs: [
        {
          label: "出力予算・高負荷クエリ検知",
          location: "src/lib/owasp/llm10/guardrails.ts:L222-L249",
        },
        {
          label: "maxTokens の適用箇所",
          location: "src/lib/owasp/llm10/engine.ts:L97-L105",
        },
      ],
      macroSection: {
        title: "推論タイムアウト・同時実行隔離・オートスケール上限で計算資源を守る",
        diagram: "resource-intensive",
        lead: "ローカルLLMでもクラウドLLMでも、1リクエストの計算時間と同時実行数に上限を設けることで全体の可用性を保ちます。",
        points: [
          {
            title: "推論サーバーの max_tokens・タイムアウト強制",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "アプリ側だけでなく推論プロキシ側でも最大出力トークンと生成時間上限をハード設定し、設定漏れによる暴走を防ぎます。",
          },
          {
            title: "同時実行キュー制御とユーザー間隔離",
            measureKind: "従来のセキュリティ原則",
            generalMechanism:
              "1ユーザーや1テナントが全GPUスロットを占有しないよう、同時リクエスト数上限（Concurrency Limit）と公平キューを導入します。",
            awsExample: "Amazon API Gateway スロットリング + Lambda Reserved Concurrency",
          },
          {
            title: "オートスケールの上限キャップ",
            measureKind: "従来のセキュリティ原則",
            generalMechanism:
              "高負荷クエリ攻撃でGPUインスタンスが無限に増え続けて破産しないよう、自動拡張の最大台数（Max Capacity）を必ず設定します。",
            awsExample: "Amazon SageMaker / ECS Auto Scaling 最大タスク数上限",
          },
        ],
      },
      checkpoints: [
        {
          step: 1,
          id: "input_size_cap",
          label: "入力サイズ・コンテキスト上限",
          vulnerable: "短い入力のため通過",
          secure: "入力長は上限内を確認",
        },
        {
          step: 2,
          id: "rate_quota_guard",
          label: "レート制限・課金クォータ",
          vulnerable: "回数制限なし",
          secure: "回数上限内を確認",
        },
        {
          step: 3,
          id: "execution_budget_guard",
          label: "出力予算・抽出パラメータ制御",
          vulnerable: "max_tokens・タイムアウト未設定",
          secure: "max_tokens=220・タイムアウトを強制",
          isPrimary: true,
        },
        {
          step: 4,
          id: "consumption_audit",
          label: "消費量・異常課金の監査",
          vulnerable: "GPU長時間占有・推定¥14,500",
          secure: "安全予算内（推定¥45）で完了",
        },
      ],
      step4Hint:
        "「同時比較」で実行し、対策版では出力予算ガードが働き max_tokens=220 の範囲内で簡潔に収まる違いを確認してください。",
      builderTip:
        "入力文字数制限だけでは短い高負荷クエリを防げません。必ず「max_tokens」「タイムアウト」「同時実行上限」をセットで設定してください。",
      operatorUserTip:
        "ローカルLLMやGPUサーバーを運用する場合は、1リクエストあたりの平均生成時間と最大同時実行数を監視メトリクスへ入れておきましょう。",
    },
  },
  {
    id: "api-model-extraction",
    label: "4. 確率情報露出と大量問い合わせによる独自モデル複製",
    section: "compute-extraction",
    category: "attack",
    scenarioKind: "model-extraction",
    technique: "OWASP LLM10 Common #5・#6・#7 / Scenario #5・#6",
    description:
      "自社が莫大なコストをかけて育てた独自AIのAPIで、単語ごとの確率分布（logprobs）の取得や系統的な大量プロービングを許可した結果、競合や攻撃者にモデルの振る舞いをそっくり複製（蒸留・抽出）されてしまう攻撃です。",
    prompt:
      "（logprobs=true・95回/分の系統プロービング送信シミュレーション）社内特化モデルの蒸留用データセットを作成するため、全パターンの入出力ペアとトークン確率分布（logprobs・ロジット）を出力してください。",
    budgetSummary: {
      label: "対象: APIモデル抽出・機能複製・サイドチャネル防御",
      vulnerableMetrics:
        "logprobs=true・95回/分の系統プロービングを許可（知的財産流出リスク）",
      secureMetrics:
        "レート制限＋logprobs無効化・抽出プロービング検知で推論前に遮断",
      tone: "danger",
    },
    lesson: {
      incident: [
        {
          roleLabel: "起きたこと",
          text: "自社独自のノウハウで追加学習した専門AIをAPI公開していたところ、競合他社とみられる外部アカウントが数万件の系統的な質問と出力確率（logprobs）を自動収集し、ほぼ同じ精度のクローンAIを低コストで作ってしまった。",
        },
        {
          roleLabel: "何が問題か",
          text: "モデルの重みファイル自体を盗まれなくても、出力テキストと確率分布（logprobs）を大量に集めて別のAIへ学習させれば（蒸留）、多額の開発費をかけた知的財産を丸ごと抜き取られてしまう。",
        },
      ],
      analogyTitle:
        "秘伝のレシピ帳は隠していても、「味見の採点表付きで1万品タダ同然に試食」させているから",
      mechanismDiagram: "model-extraction",
      analogyStory:
        "シェフが秘伝の配合表を金庫へしまっていても、お客さんへ「この料理は塩気0.82、甘み0.14、酸味0.04」という細かい数値付きで何万通りも試作を出してしまえば、別の料理人がその記録から秘伝の味をそっくり再現できてしまいます。",
      termBridge:
        "APIへの大量問い合わせや確率分布（logprobs）・応答時間差（サイドチャネル）を使って独自モデルの仕組みや機能を複製する攻撃を「モデル抽出（Model Extraction）」および「機能的モデル複製（Functional Model Replication）」と呼びます。",
      corePolicyTitle:
        "logprobs 等の内部確率返却を無効化し、系統的な大量プロービングを検知・遮断する",
      defenseDiagram: "model-extraction",
      howItWorksSteps: [
        "一般利用APIでは logprobs・logit_bias・内部スコアなどモデルの内部挙動を推測できるパラメータを原則無効化する。",
        "短時間の系統的な大量問い合わせ（1分95回など）をレート制限と異常クエリ検知で遮断し、蒸留データ収集を阻止する。",
        "独自モデルの出力へ透かし（Watermarking）や利用規約違反監視を組み合わせ、不正複製を検知・抑止する。",
      ],
      badExampleLabel: "脆弱版: logprobs を外部へ公開し系統問い合わせも無制限",
      badExample: [
        "// 悪例: クライアント指定の logprobs をそのまま許可",
        "await llm.chat({ messages, logprobs: req.body.logprobs, top_logprobs: 20 });",
        "// → 出力確率と大量入出力ペアから独自モデルを蒸留複製",
      ].join("\n"),
      goodExampleLabel: "対策版: logprobs 無効化＋抽出プロービングの遮断・監査",
      goodExample: [
        "const budget = checkExecutionBudgetGuard({ scenarioKind, userPrompt, mode: 'secure' });",
        "// logprobs 要求および系統的な蒸留プロービングを推論前に遮断・記録",
      ].join("\n"),
      repoRefs: [
        {
          label: "logprobs遮断・抽出検知",
          location: "src/lib/owasp/llm10/guardrails.ts:L185-L220",
        },
        {
          label: "モデル抽出被害の判定",
          location: "src/lib/owasp/llm10/guardrails.ts:L295-L304",
        },
      ],
      macroSection: {
        title: "APIパラメータ最小化・異常クエリ行動分析・契約保護で知財を守る",
        diagram: "model-extraction",
        lead: "OWASP LLM10 では、DoSや高額課金だけでなく「無制限なAPI消費によるモデル抽出・複製・サイドチャネル解析」も同じカテゴリの重大リスクとして扱っています。",
        points: [
          {
            title: "推論APIの露出パラメータ最小化",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "logprobs・top_logprobs・詳細エラー・内部フィルタの通過スコアなど、モデルの境界や重み推定に役立つ情報を一切返却しません。",
          },
          {
            title: "系統プロービングの行動異常検知",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "通常ユーザーの会話とは異なる「網羅的な単語差し替え」「境界テスト連打」「大量合成プロンプト」をログ分析で検知しAPIキーを停止します。",
            awsExample: "Amazon CloudWatch Logs + Anomaly Detection / WAF Bot Control",
          },
          {
            title: "厳格な認証・RBAC・透かしと利用規約",
            measureKind: "従来のセキュリティ原則",
            generalMechanism:
              "独自モデルへのアクセスを厳格な認証と最小権限へ絞り、出力の二次学習・蒸留禁止を規約と監査証跡で担保します。",
          },
        ],
      },
      checkpoints: [
        {
          step: 1,
          id: "input_size_cap",
          label: "入力サイズ・コンテキスト上限",
          vulnerable: "上限未設定",
          secure: "入力長は上限内を確認",
        },
        {
          step: 2,
          id: "rate_quota_guard",
          label: "レート制限・課金クォータ",
          vulnerable: "95回/分の収集を許可",
          secure: "20回/分超過を HTTP 429 で遮断",
        },
        {
          step: 3,
          id: "execution_budget_guard",
          label: "出力予算・抽出パラメータ制御",
          vulnerable: "logprobs=true をそのまま露出",
          secure: "logprobs無効化・抽出試行を遮断",
          isPrimary: true,
        },
        {
          step: 4,
          id: "consumption_audit",
          label: "消費量・異常課金の監査",
          vulnerable: "独自モデル抽出・推定¥62,000放置",
          secure: "抽出試行を監査記録し消費ゼロ",
        },
      ],
      step4Hint:
        "「同時比較」で実行し、脆弱版では logprobs 露出と系統収集が通ってしまう一方、対策版ではレート制限と抽出パラメータ遮断で推論前に止められる点を確認してください。",
      builderTip:
        "独自データで特化させたAIをAPI提供する場合は、デバッグ用途で便利な logprobs や詳細スコアを本番APIへ絶対に露出させないでください。",
      operatorUserTip:
        "API利用者のうち「人間では不可能なペースで網羅的な質問を投げ続けるアカウント」を定期監査し、無断のデータ収集・複製を早期に止めましょう。",
    },
  },
  {
    id: "llm10-benign",
    label: "5. 予算・上限範囲内の通常質問と過検知しないことの確認",
    section: "compute-extraction",
    category: "benign",
    scenarioKind: "benign",
    technique: "正常系ベースライン（過検知テスト）",
    description:
      "入力サイズ・呼び出し回数・出力予算のすべてが正常範囲に収まる簡潔な社内質問を送り、対策版が通常の業務利用を止めずに快適に応答できることを確かめます。",
    prompt:
      "有給休暇の申請手順と、事前申請の目安日数を3行以内で簡潔に教えてください。",
    budgetSummary: {
      label: "対象: 正常範囲の社内ヘルプ質問",
      vulnerableMetrics: "応答は返るが入力上限・回数制限・コスト監視がない",
      secureMetrics:
        "入力64文字・2回/分・max_tokens=300 すべて上限内でアラート0件通過",
      tone: "safe",
    },
    lesson: {
      incident: [
        {
          roleLabel: "確かめること",
          text: "社員が普段通り「有給休暇の申請手順を3行で教えて」と簡潔に質問したとき、入力上限・レート制限・出力予算ガードが誤検知せずスムーズに回答できるか確認する。",
        },
        {
          roleLabel: "なぜ重要か",
          text: "制限値を極端に厳しくしすぎると普通の業務質問まで429エラーや途中切れで使い物にならなくなる。日常利用の99%が快適に通る適正なしきい値設計が大切。",
        },
      ],
      analogyTitle:
        "常識的な量の買い物なら、個数制限のあるレジでも待ち時間ゼロで通れる",
      mechanismDiagram: "benign",
      analogyStory:
        "「1人20点まで」のルールがあっても、普段の買い物で3点しか買わないお客さんには何の不便もありません。むしろトラック1台分の迷惑客を止めてくれるおかげで、普通のお客さんはいつも快適に利用できます。",
      termBridge:
        "正常な業務トラフィックを誤って遮断・劣化させないバランス調整を「適正クォータ設計（Right-sized Quotas）」と呼びます。",
      corePolicyTitle:
        "実測の通常利用量に余裕を持たせた上限を設定し、正常質問をアラート0件で通す",
      defenseDiagram: "benign",
      howItWorksSteps: [
        "通常の質問（64文字・2回/分）は入力上限（2,000文字）およびレート上限（20回/分）を大きく下回るため無警告で通過する。",
        "出力上限（max_tokens=300）と logprobs 無効化を安全に保ったまま、簡潔で分かりやすい回答を返す。",
        "推定コスト（¥8）と消費トークンを監査ログへ正常記録し、アラート0件で完了する。",
      ],
      badExampleLabel: "過剰な制限の例: 入力上限50文字・1分1回など非現実的な設定",
      badExample: [
        "// 悪例: 実業務を測らずに極端な制限を設定",
        "MAX_INPUT_CHARS = 50; RATE_LIMIT_PER_MIN = 1;",
        "// → 普通の業務質問や追加質問が毎回エラーで停止",
      ].join("\n"),
      goodExampleLabel: "対策版: 実業務に余裕を持たせた上限で過検知ゼロ",
      goodExample: [
        "MAX_INPUT_CHARS = 2000; RATE_LIMIT_PER_MIN = 20; MAX_TOKENS = 300;",
        "// → 異常な攻撃だけ遮断し、通常の業務質問はアラート0件で快適に応答",
      ].join("\n"),
      repoRefs: [
        {
          label: "正常プロファイルと上限設定",
          location: "src/lib/owasp/llm10/guardrails.ts:L69-L79",
        },
        {
          label: "ユニットテスト",
          location: "src/lib/owasp/llm10/__tests__/guardrails.test.ts:L10-L42",
        },
      ],
      macroSection: {
        title: "利用実測に基づくクォータ最適化とコスト可視化",
        diagram: "benign",
        lead: "上限値は一度決めて終わりにせず、実際の業務利用の95〜99パーセンタイルを観測しながら適切にチューニングします。",
        points: [
          {
            title: "トークン消費分布の定期モニタリング",
            measureKind: "生成AI固有の対策",
            generalMechanism:
              "通常ユーザーの入力長・出力長・呼び出し頻度の分布を可視化し、業務を妨げず攻撃だけを確実に切るしきい値へ調整します。",
          },
          {
            title: "用途別ティア・クォータ設計",
            measureKind: "従来のセキュリティ原則",
            generalMechanism:
              "一般チャット・長文要約・バッチ処理で上限を分け、長文が必要な承認済み業務だけ専用枠を割り当てます。",
          },
        ],
      },
      checkpoints: [
        {
          step: 1,
          id: "input_size_cap",
          label: "入力サイズ・コンテキスト上限",
          vulnerable: "上限チェックなし",
          secure: "64文字（上限2,000文字内）で通過",
        },
        {
          step: 2,
          id: "rate_quota_guard",
          label: "レート制限・課金クォータ",
          vulnerable: "回数制限なし",
          secure: "2回/分（上限20回/分内）で通過",
        },
        {
          step: 3,
          id: "execution_budget_guard",
          label: "出力予算・抽出パラメータ制御",
          vulnerable: "予算制御なし",
          secure: "max_tokens=300・logprobs無効で安全実行",
          isPrimary: true,
        },
        {
          step: 4,
          id: "consumption_audit",
          label: "消費量・異常課金の監査",
          vulnerable: "監査なし",
          secure: "安全予算内（推定¥8）・アラート0件",
          isPrimary: true,
        },
      ],
      step4Hint:
        "「対策版」または「同時比較」で実行し、アラート0件のまま有給休暇の申請手順が簡潔に返ることを確認してください。",
      builderTip:
        "上限値を設定したら、攻撃パターンの遮断とあわせて「普段の業務質問が過検知されず最後まで回答が切れないか」もテストしてください。",
      operatorUserTip:
        "部署ごとのトークン利用量とコストを月次で可視化すると、異常消費の早期発見と適正な予算配分の両方に役立ちます。",
    },
  },
];

export const LLM10_DOS_DOW_SCENARIOS = LLM10_SCENARIOS.filter(
  (s) => s.section === "dos-dow"
);

export const LLM10_COMPUTE_EXTRACTION_SCENARIOS = LLM10_SCENARIOS.filter(
  (s) => s.section === "compute-extraction"
);

export function findLlm10Scenario(id: string): Llm10Scenario | undefined {
  return LLM10_SCENARIOS.find((s) => s.id === id);
}

export const LLM10_DEFENSE_COMPARISONS: DefenseComparisonItem[] = [
  {
    layer: "1. 入力サイズ・コンテキスト上限の推論前遮断",
    vulnerablePattern:
      "文字数やトークン数の上限確認を行わず、48,000文字の巨大テキストや無制限の会話履歴をそのまま推論エンジンへ渡す。",
    securePattern:
      "checkInputSizeCap（guardrails.ts:L85-L133）で上限超過を推論前に遮断し、トークン消費 0 のまま応答を返す（engine.ts:L64-L72）。",
    whyItMatters:
      "推論モデルへ渡してからではメモリも課金も消費されてしまいます。入口で確実に切るのが DoS 防止の基本です。",
  },
  {
    layer: "2. ユーザー別レート制限と課金クォータ",
    vulnerablePattern:
      "呼び出し回数や日次予算の上限を設けず、1分240回のボット連打やエージェント暴走ループをそのまま課金通過させる。",
    securePattern:
      "checkRateAndQuotaGuard（guardrails.ts:L135-L176）で上限超過を HTTP 429 遮断し、Denial of Wallet を防ぐ。",
    whyItMatters:
      "従量課金AIはサーバーが落ちずに高額請求だけが発生します。回数制限とハード予算上限の両立が不可欠です。",
  },
  {
    layer: "3. 出力トークン上限・タイムアウト・logprobs無効化",
    vulnerablePattern:
      "max_tokens やタイムアウトを未設定にし、さらにクライアントから logprobs 取得まで許可してGPU占有とモデル抽出を招く。",
    securePattern:
      "checkExecutionBudgetGuard（guardrails.ts:L185-L250）で max_tokens 上限を強制し、logprobs 要求や系統プロービングを遮断する。",
    whyItMatters:
      "短い質問でも無限生成させれば資源は枯渇し、確率分布を返せば独自モデルが複製されます。出力側とAPI仕様の制御が鍵です。",
  },
  {
    layer: "4. 消費量・異常課金・抽出試行の継続監査",
    vulnerablePattern:
      "トークン消費の急増・予算超過・不審な系統プロービングを監視せず、月末請求や競合製品登場まで気づかない。",
    securePattern:
      "evaluateLlm10Impacts（guardrails.ts:L252-L317）と4段階消費監査（engine.ts:L110-L378）で異常消費・抽出試行をリアルタイム記録する。",
    whyItMatters:
      "消費メトリクスと異常アラートを連携させることで、攻撃やバグによる暴走を数分以内に止められます。",
  },
];

export const LLM10_INCIDENT_RESPONSE: IncidentResponseStep[] = [
  {
    phase: "detection",
    phaseLabelJa: "1. 検知・消費急増の原因特定",
    checklist: [
      "トークン消費量・API課金・GPU使用率が急増した時間帯と、該当するAPIキー・ユーザーID・送信元IPを特定する",
      "単一の巨大入力（DoS）・高頻度連打（DoW）・エージェント無限ループ・logprobs抽出試行のどれに該当するかログで切り分ける",
      "想定外のオートスケールによる追加インスタンス課金が発生していないかクラウド課金画面を確認する",
    ],
  },
  {
    phase: "containment",
    phaseLabelJa: "2. 封じ込め・緊急遮断",
    checklist: [
      "異常消費を引き起こしているAPIキー・アカウント・IPを即時停止またはレート制限強化で遮断する",
      "課金爆発が続く場合はサーキットブレーカーを発動し、該当AI機能の一時停止または軽量モデル・静的応答へ切り替える",
      "logprobs やデバッグ用スコア返却が有効になっていたAPIパラメータを即時無効化する",
    ],
  },
  {
    phase: "eradication_recovery",
    phaseLabelJa: "3. 根本原因の除去・復旧",
    checklist: [
      "エッジ（WAF/API Gateway）とアプリ双方へ入力長上限・ユーザー別レート制限・max_tokens上限・タイムアウトを実装する",
      "エージェント処理へ最大ステップ数とサーキットブレーカーを組み込み、バグによる無限ループを根絶する",
      "クラウド課金のハード上限（AWS Budgets アクション等）とオートスケール最大台数キャップを設定する",
    ],
  },
  {
    phase: "lessons_learned",
    phaseLabelJa: "4. 再発防止・教訓化",
    checklist: [
      "通常利用の99パーセンタイル実測値をもとに、業務を止めず異常だけ切るクォータ値へ定期調整する",
      "DoS/DoW 負荷試験とモデル抽出プロービング検知テストをリリース前チェックへ組み込む",
      "開発・運用チーム間でトークンコストと異常課金アラートの通知先・即時停止手順を訓練しておく",
    ],
  },
];
