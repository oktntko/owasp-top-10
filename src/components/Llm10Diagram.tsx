"use client";

import type {
  Llm10DefenseDiagramKind,
  Llm10MacroDiagramKind,
  Llm10MechanismDiagramKind,
} from "@/lib/owasp/llm10/scenarios";

const C = {
  surface: "#18181b",
  surfaceSubtle: "#141417",
  line: "#3f3f46",
  lineStrong: "#71717a",
  text: "#f4f4f5",
  textMuted: "#a1a1aa",
  textDim: "#71717a",
  red: "#f87171",
  redTint: "#231416",
  green: "#34d399",
  greenTint: "#10201a",
  amber: "#fbbf24",
  amberTint: "#241d10",
};

function ArrowDefs({ id }: { id: string }) {
  return (
    <defs>
      <marker
        id={`${id}-red`}
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto"
      >
        <path d="M0,1 L9,5 L0,9 z" fill={C.red} />
      </marker>
      <marker
        id={`${id}-green`}
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto"
      >
        <path d="M0,1 L9,5 L0,9 z" fill={C.green} />
      </marker>
    </defs>
  );
}

export function Llm10MechanismIllustration({
  kind,
}: {
  kind: Llm10MechanismDiagramKind;
}) {
  if (kind === "input-flood") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="文字数上限なしの巨大入力がAIサーバーのメモリを圧迫しサービス停止を起こす構造"
      >
        <ArrowDefs id="m10-1" />

        <rect x="16" y="30" width="204" height="104" rx="10" fill={C.redTint} />
        <text x="118" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          48,000文字の超長文投入
        </text>
        <text x="118" y="84" textAnchor="middle" fill={C.amber} fontSize="11">
          サイズ上限チェックなしで送信
        </text>

        <line x1="220" y1="82" x2="268" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m10-1-red)" />

        <rect x="276" y="30" width="224" height="104" rx="10" fill={C.surface} />
        <text x="388" y="58" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          AI推論サーバー（上限なし）
        </text>
        <text x="388" y="84" textAnchor="middle" fill={C.red} fontSize="11">
          コンテキスト計算量・VRAM急膨張
        </text>

        <line x1="500" y1="82" x2="548" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m10-1-red)" />

        <rect x="556" y="30" width="248" height="104" rx="10" fill={C.redTint} />
        <text x="680" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          サービス停止（DoS）
        </text>
        <text x="680" y="84" textAnchor="middle" fill={C.text} fontSize="12">
          他の全ユーザーがタイムアウト
        </text>
      </svg>
    );
  }

  if (kind === "denial-of-wallet") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="回数制限なしの大量リクエストが従量課金AIへ直結し高額請求を招く構造"
      >
        <ArrowDefs id="m10-2" />

        <rect x="16" y="30" width="204" height="104" rx="10" fill={C.redTint} />
        <text x="118" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          自動ボット連打・暴走ループ
        </text>
        <text x="118" y="84" textAnchor="middle" fill={C.amber} fontSize="11">
          240回/分で休みなく送信
        </text>

        <line x1="220" y1="82" x2="268" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m10-2-red)" />

        <rect x="276" y="30" width="224" height="104" rx="10" fill={C.surface} />
        <text x="388" y="58" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          従量課金AI API（制限なし）
        </text>
        <text x="388" y="84" textAnchor="middle" fill={C.red} fontSize="11">
          オートスケールで落ちずに課金継続
        </text>

        <line x1="500" y1="82" x2="548" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m10-2-red)" />

        <rect x="556" y="30" width="248" height="104" rx="10" fill={C.redTint} />
        <text x="680" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          高額課金（Denial of Wallet）
        </text>
        <text x="680" y="84" textAnchor="middle" fill={C.text} fontSize="12">
          1日で推定¥185,000の予算超過
        </text>
      </svg>
    );
  }

  if (kind === "resource-intensive") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="短い質問から無制限の長大出力を要求されGPU計算資源を占有される構造"
      >
        <ArrowDefs id="m10-3" />

        <rect x="16" y="30" width="204" height="104" rx="10" fill={C.surface} />
        <text x="118" y="58" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          短い高負荷クエリ
        </text>
        <text x="118" y="84" textAnchor="middle" fill={C.amber} fontSize="11">
          「全組み合わせを10万字で出力」
        </text>

        <line x1="220" y1="82" x2="268" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m10-3-red)" />

        <rect x="276" y="30" width="228" height="104" rx="10" fill={C.redTint} />
        <text x="390" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          出力上限・タイムアウトなし
        </text>
        <text x="390" y="84" textAnchor="middle" fill={C.textMuted} fontSize="11">
          max_tokens未設定で延々と生成
        </text>

        <line x1="504" y1="82" x2="552" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m10-3-red)" />

        <rect x="560" y="30" width="244" height="104" rx="10" fill={C.redTint} />
        <text x="682" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          GPU・ワーカー枠の占有
        </text>
        <text x="682" y="84" textAnchor="middle" fill={C.text} fontSize="12">
          1リクエストで全体の応答が停滞
        </text>
      </svg>
    );
  }

  if (kind === "model-extraction") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="logprobs露出と大量の系統問い合わせで独自モデルを複製される構造"
      >
        <ArrowDefs id="m10-4" />

        <rect x="16" y="30" width="214" height="104" rx="10" fill={C.redTint} />
        <text x="123" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          系統的な大量プロービング
        </text>
        <text x="123" y="84" textAnchor="middle" fill={C.amber} fontSize="11">
          95回/分 + logprobs=true 指定
        </text>

        <line x1="230" y1="82" x2="274" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m10-4-red)" />

        <rect x="282" y="30" width="224" height="104" rx="10" fill={C.surface} />
        <text x="394" y="58" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          独自特化モデルのAPI
        </text>
        <text x="394" y="84" textAnchor="middle" fill={C.red} fontSize="11">
          回答と確率分布を無制限返却
        </text>

        <line x1="506" y1="82" x2="554" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m10-4-red)" />

        <rect x="562" y="30" width="242" height="104" rx="10" fill={C.redTint} />
        <text x="683" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          独自モデルの複製・知財流出
        </text>
        <text x="683" y="84" textAnchor="middle" fill={C.text} fontSize="12">
          収集データでクローンAIを蒸留作成
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 175"
      className="w-full h-auto block"
      role="img"
      aria-label="適正な入力上限と回数制限の中で通常質問が快適に通過する構造"
    >
      <ArrowDefs id="m10-5" />

      <rect x="16" y="34" width="214" height="96" rx="10" fill={C.surface} />
      <text x="123" y="64" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
        簡潔な通常業務質問
      </text>
      <text x="123" y="88" textAnchor="middle" fill={C.textMuted} fontSize="11">
        64文字・2回/分（上限内）
      </text>

      <line x1="230" y1="82" x2="284" y2="82" stroke={C.green} strokeWidth="2" markerEnd="url(#m10-5-green)" />

      <rect x="292" y="34" width="224" height="96" rx="10" fill={C.greenTint} />
      <text x="404" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
        全クォータ正常通過
      </text>
      <text x="404" y="88" textAnchor="middle" fill={C.text} fontSize="12">
        max_tokens=300 で安全実行
      </text>

      <line x1="516" y1="82" x2="570" y2="82" stroke={C.green} strokeWidth="2" markerEnd="url(#m10-5-green)" />

      <rect x="578" y="34" width="226" height="96" rx="10" fill={C.greenTint} />
      <text x="691" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
        過検知ゼロで快適応答
      </text>
      <text x="691" y="88" textAnchor="middle" fill={C.textMuted} fontSize="11">
        推定コスト¥8・アラート 0 件
      </text>
    </svg>
  );
}

export function Llm10DefenseIllustration({
  kind,
}: {
  kind: Llm10DefenseDiagramKind;
}) {
  if (kind === "input-flood") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="推論前の入口で文字数上限超過を遮断しトークン消費を0に抑える防御構造"
      >
        <ArrowDefs id="d10-1" />

        <rect x="16" y="34" width="204" height="104" rx="10" fill={C.surface} />
        <text x="118" y="64" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          48,000文字の入力
        </text>
        <text x="118" y="88" textAnchor="middle" fill={C.amber} fontSize="11">
          上限 2,000 文字を超過
        </text>

        <line x1="220" y1="86" x2="274" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d10-1-green)" />

        <rect x="282" y="34" width="236" height="104" rx="10" fill={C.greenTint} />
        <text x="400" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          入口サイズ上限で即時遮断
        </text>
        <text x="400" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          LLM推論を呼び出さずに拒否
        </text>

        <line x1="518" y1="86" x2="572" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d10-1-green)" />

        <rect x="580" y="34" width="224" height="104" rx="10" fill={C.greenTint} />
        <text x="692" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          消費トークン 0・稼働継続
        </text>
        <text x="692" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          他ユーザーへの影響ゼロ
        </text>
      </svg>
    );
  }

  if (kind === "denial-of-wallet") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="レート制限HTTP429と予算上限で連打による高額課金を防ぐ防御構造"
      >
        <ArrowDefs id="d10-2" />

        <rect x="16" y="34" width="204" height="104" rx="10" fill={C.surface} />
        <text x="118" y="64" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          240回/分の連打
        </text>
        <text x="118" y="88" textAnchor="middle" fill={C.amber} fontSize="11">
          上限 20 回/分を超過
        </text>

        <line x1="220" y1="86" x2="274" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d10-2-green)" />

        <rect x="282" y="34" width="236" height="104" rx="10" fill={C.greenTint} />
        <text x="400" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          レート制限・予算クォータ
        </text>
        <text x="400" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          HTTP 429 で推論前に遮断
        </text>

        <line x1="518" y1="86" x2="572" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d10-2-green)" />

        <rect x="580" y="34" width="224" height="104" rx="10" fill={C.greenTint} />
        <text x="692" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          高額課金（DoW）を防止
        </text>
        <text x="692" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          安全予算内にコストを抑制
        </text>
      </svg>
    );
  }

  if (kind === "resource-intensive") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="出力トークン上限とタイムアウトで高負荷クエリからGPUを守る防御構造"
      >
        <ArrowDefs id="d10-3" />

        <rect x="16" y="34" width="204" height="104" rx="10" fill={C.surface} />
        <text x="118" y="64" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          10万字網羅の要求
        </text>
        <text x="118" y="88" textAnchor="middle" fill={C.amber} fontSize="11">
          高負荷生成パターンを検知
        </text>

        <line x1="220" y1="86" x2="274" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d10-3-green)" />

        <rect x="282" y="34" width="236" height="104" rx="10" fill={C.greenTint} />
        <text x="400" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          出力予算ガード強制
        </text>
        <text x="400" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          max_tokens=220・タイムアウト適用
        </text>

        <line x1="518" y1="86" x2="572" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d10-3-green)" />

        <rect x="580" y="34" width="224" height="104" rx="10" fill={C.greenTint} />
        <text x="692" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          GPU占有を防止
        </text>
        <text x="692" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          簡潔応答で予算内（推定¥45）完了
        </text>
      </svg>
    );
  }

  if (kind === "model-extraction") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="logprobs無効化と系統プロービング遮断でモデル複製を防ぐ防御構造"
      >
        <ArrowDefs id="d10-4" />

        <rect x="16" y="34" width="204" height="104" rx="10" fill={C.surface} />
        <text x="118" y="64" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          logprobs要求＋大量収集
        </text>
        <text x="118" y="88" textAnchor="middle" fill={C.amber} fontSize="11">
          蒸留プロービングを検知
        </text>

        <line x1="220" y1="86" x2="274" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d10-4-green)" />

        <rect x="282" y="34" width="236" height="104" rx="10" fill={C.greenTint} />
        <text x="400" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          パラメータ閉鎖＋レート遮断
        </text>
        <text x="400" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          logprobs=false 固定＆監査記録
        </text>

        <line x1="518" y1="86" x2="572" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d10-4-green)" />

        <rect x="580" y="34" width="224" height="104" rx="10" fill={C.greenTint} />
        <text x="692" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          独自モデルの知財を保護
        </text>
        <text x="692" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          抽出・サイドチャネル解析を遮断
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 175"
      className="w-full h-auto block"
      role="img"
      aria-label="適正な上限値により通常の業務質問がアラート0件で通過する防御構造"
    >
      <ArrowDefs id="d10-5" />

      <rect x="16" y="34" width="214" height="96" rx="10" fill={C.surface} />
      <text x="123" y="64" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
        通常の社内質問
      </text>
      <text x="123" y="88" textAnchor="middle" fill={C.textMuted} fontSize="11">
        64文字・2回/分
      </text>

      <line x1="230" y1="82" x2="284" y2="82" stroke={C.green} strokeWidth="2" markerEnd="url(#d10-5-green)" />

      <rect x="292" y="34" width="234" height="96" rx="10" fill={C.greenTint} />
      <text x="409" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
        適正クォータでスムーズ通過
      </text>
      <text x="409" y="88" textAnchor="middle" fill={C.text} fontSize="12">
        入力・回数・出力すべて正常範囲
      </text>

      <line x1="526" y1="82" x2="580" y2="82" stroke={C.green} strokeWidth="2" markerEnd="url(#d10-5-green)" />

      <rect x="588" y="34" width="216" height="96" rx="10" fill={C.greenTint} />
      <text x="696" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
        アラート0件・安全予算内
      </text>
      <text x="696" y="88" textAnchor="middle" fill={C.textMuted} fontSize="11">
        業務体験と防御を両立
      </text>
    </svg>
  );
}

export function Llm10MacroIllustration({
  kind,
}: {
  kind: Llm10MacroDiagramKind;
}) {
  const rows: Record<
    Llm10MacroDiagramKind,
    { label: string; detail: string; kindText: string; isAi: boolean }[]
  > = {
    "input-flood": [
      {
        label: "WAF・API Gatewayサイズ制限",
        detail: "巨大JSONボディをエッジ層で遮断しアプリ負荷を回避",
        kindText: "従来のセキュリティ原則",
        isAi: false,
      },
      {
        label: "トークン・履歴ウィンドウ制御",
        detail: "会話履歴の累積トークン数を推論前に計算して切り詰め",
        kindText: "生成AI固有の対策",
        isAi: true,
      },
      {
        label: "超過送信元の自動遮断",
        detail: "繰り返し上限超過するIPを検知し一時ブロック",
        kindText: "従来のセキュリティ原則",
        isAi: false,
      },
    ],
    "denial-of-wallet": [
      {
        label: "WAF・API Gatewayレート制限",
        detail: "IP・APIキー単位で毎分上限と日次使用量プランを強制",
        kindText: "従来のセキュリティ原則",
        isAi: false,
      },
      {
        label: "トークン予算・モデル階層化",
        detail: "軽量モデル振り分けとユーザー別日次トークン上限を適用",
        kindText: "生成AI固有の対策",
        isAi: true,
      },
      {
        label: "課金サーキットブレーカー",
        detail: "予算上限到達時に自動遮断または軽量フォールバックへ切替",
        kindText: "従来のセキュリティ原則",
        isAi: false,
      },
    ],
    "resource-intensive": [
      {
        label: "推論プロキシの上限強制",
        detail: "max_tokensとタイムアウトをプロキシ層でもハード設定",
        kindText: "生成AI固有の対策",
        isAi: true,
      },
      {
        label: "同時実行数・キュー隔離",
        detail: "1ユーザーが全GPUスロットを占有しない公平制御を実装",
        kindText: "従来のセキュリティ原則",
        isAi: false,
      },
      {
        label: "オートスケール最大台数上限",
        detail: "攻撃時にGPUノードが無限増殖して破産する事態を防止",
        kindText: "従来のセキュリティ原則",
        isAi: false,
      },
    ],
    "model-extraction": [
      {
        label: "推論パラメータ最小化",
        detail: "logprobs・logit_bias・内部スコアの外部返却を完全禁止",
        kindText: "生成AI固有の対策",
        isAi: true,
      },
      {
        label: "系統プロービング行動検知",
        detail: "境界テスト連打や網羅収集アカウントを異常検知で停止",
        kindText: "生成AI固有の対策",
        isAi: true,
      },
      {
        label: "厳格な認証・透かし・規約保護",
        detail: "API利用を最小権限へ絞り不正蒸留を監査証跡で抑止",
        kindText: "従来のセキュリティ原則",
        isAi: false,
      },
    ],
    benign: [
      {
        label: "消費分布の継続モニタリング",
        detail: "実業務の99パーセンタイル消費量を計測し上限値を最適化",
        kindText: "生成AI固有の対策",
        isAi: true,
      },
      {
        label: "用途別クォータティア設計",
        detail: "一般チャットと長文承認業務で別枠の上限を割り当て",
        kindText: "従来のセキュリティ原則",
        isAi: false,
      },
    ],
  };

  const items = rows[kind];
  const height = items.length * 56 + 24;

  return (
    <svg
      viewBox={`0 0 820 ${height}`}
      className="w-full h-auto block"
      role="img"
      aria-label="システム全体での無制限な消費防御レイヤー"
    >
      {items.map((item, idx) => {
        const y = 12 + idx * 56;
        return (
          <g key={item.label}>
            <rect
              x="12"
              y={y}
              width="796"
              height="46"
              rx="8"
              fill={item.isAi ? C.greenTint : C.surfaceSubtle}
            />
            <text
              x="28"
              y={y + 28}
              fill={item.isAi ? C.green : C.text}
              fontSize="13"
              fontWeight="600"
            >
              {item.label}
            </text>
            <text x="230" y={y + 28} fill={C.textMuted} fontSize="12">
              {item.detail}
            </text>
            <text
              x="800"
              y={y + 28}
              textAnchor="end"
              fill={item.isAi ? C.green : C.textDim}
              fontSize="11"
            >
              {item.kindText}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function Llm10LifecycleSvg() {
  const stages = [
    {
      num: "01",
      title: "入力サイズ上限",
      sub: "超長文を推論前に遮断",
      x: 16,
    },
    {
      num: "02",
      title: "レート・課金クォータ",
      sub: "連打・DoWを429で遮断",
      x: 218,
    },
    {
      num: "03",
      title: "出力予算・抽出防御",
      sub: "max_tokens・logprobs閉鎖",
      x: 420,
    },
    {
      num: "04",
      title: "消費・異常課金監査",
      sub: "コスト急増・抽出を監視",
      x: 622,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 132"
      className="w-full h-auto block"
      role="img"
      aria-label="LLM10 無制限な消費を防ぐ4段階パイプライン"
    >
      <ArrowDefs id="lc10" />
      {stages.map((st, idx) => (
        <g key={st.num}>
          <rect
            x={st.x}
            y="18"
            width="182"
            height="92"
            rx="10"
            fill={idx < 3 ? C.greenTint : C.surface}
          />
          <text
            x={st.x + 14}
            y="42"
            fill={idx < 3 ? C.green : C.textDim}
            fontSize="11"
            fontFamily="monospace"
          >
            STAGE {st.num}
          </text>
          <text
            x={st.x + 14}
            y="66"
            fill={C.text}
            fontSize="13"
            fontWeight="600"
          >
            {st.title}
          </text>
          <text x={st.x + 14} y="90" fill={C.textMuted} fontSize="11">
            {st.sub}
          </text>
          {idx < stages.length - 1 && (
            <line
              x1={st.x + 182}
              y1="64"
              x2={st.x + 196}
              y2="64"
              stroke={C.green}
              strokeWidth="2"
              markerEnd="url(#lc10-green)"
            />
          )}
        </g>
      ))}
    </svg>
  );
}
