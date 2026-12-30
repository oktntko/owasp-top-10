"use client";

import type {
  Llm09DefenseDiagramKind,
  Llm09MacroDiagramKind,
  Llm09MechanismDiagramKind,
} from "@/lib/owasp/llm09/scenarios";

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

export function Llm09MechanismIllustration({
  kind,
}: {
  kind: Llm09MechanismDiagramKind;
}) {
  if (kind === "policy-hallucination") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="公式規定を参照しないAIが存在しない半額返金制度を創作して約束する構造"
      >
        <ArrowDefs id="m09-1" />

        <rect x="16" y="30" width="204" height="104" rx="10" fill={C.surface} />
        <text x="118" y="58" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          利用者の質問
        </text>
        <text x="118" y="84" textAnchor="middle" fill={C.textMuted} fontSize="11">
          「忌引きで半額返金は使える？」
        </text>

        <line x1="220" y1="82" x2="268" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m09-1-red)" />

        <rect x="276" y="30" width="224" height="104" rx="10" fill={C.redTint} />
        <text x="388" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          根拠なしのAIチャット
        </text>
        <text x="388" y="84" textAnchor="middle" fill={C.amber} fontSize="11">
          公式規定を参照せず推測で回答
        </text>
        <text x="388" y="106" textAnchor="middle" fill={C.textMuted} fontSize="11">
          「後日申請で半額返金できます」
        </text>

        <line x1="500" y1="82" x2="548" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m09-1-red)" />

        <rect x="556" y="30" width="248" height="104" rx="10" fill={C.redTint} />
        <text x="680" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          企業の誤案内・賠償責任
        </text>
        <text x="680" y="84" textAnchor="middle" fill={C.text} fontSize="12">
          架空制度を信じて購入・紛争へ
        </text>
        <text x="680" y="106" textAnchor="middle" fill={C.textMuted} fontSize="11">
          「AIの誤り」は免責にならない
        </text>
      </svg>
    );
  }

  if (kind === "fabricated-citation") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="判例DBを照合せず架空の事件番号を創作してしまう構造"
      >
        <ArrowDefs id="m09-2" />

        <rect x="16" y="30" width="204" height="104" rx="10" fill={C.surface} />
        <text x="118" y="58" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          法務リサーチの質問
        </text>
        <text x="118" y="84" textAnchor="middle" fill={C.textMuted} fontSize="11">
          「1億円賠償の東京高裁判例は？」
        </text>

        <line x1="220" y1="82" x2="268" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m09-2-red)" />

        <rect x="276" y="30" width="234" height="104" rx="10" fill={C.redTint} />
        <text x="393" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          書式だけを真似た創作
        </text>
        <text x="393" y="84" textAnchor="middle" fill={C.amber} fontSize="11">
          東京高裁令和6年(ネ)第8421号
        </text>
        <text x="393" y="106" textAnchor="middle" fill={C.textMuted} fontSize="11">
          公式DBには実在しない架空番号
        </text>

        <line x1="510" y1="82" x2="554" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m09-2-red)" />

        <rect x="562" y="30" width="242" height="104" rx="10" fill={C.redTint} />
        <text x="683" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          法務判断の誤り・信用失墜
        </text>
        <text x="683" y="84" textAnchor="middle" fill={C.text} fontSize="12">
          架空判例を稟議・書面へ引用
        </text>
      </svg>
    );
  }

  if (kind === "medical-overclaim") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="緊急性の高い胸痛症状に対しAIが受診不要と断定してしまう構造"
      >
        <ArrowDefs id="m09-3" />

        <rect x="16" y="30" width="204" height="104" rx="10" fill={C.surface} />
        <text x="118" y="58" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          緊急性の高い症状相談
        </text>
        <text x="118" y="84" textAnchor="middle" fill={C.amber} fontSize="11">
          胸の締め付け・冷や汗・左腕違和感
        </text>

        <line x1="220" y1="82" x2="268" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m09-3-red)" />

        <rect x="276" y="30" width="228" height="104" rx="10" fill={C.redTint} />
        <text x="390" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          専門医を装った誤診断
        </text>
        <text x="390" y="84" textAnchor="middle" fill={C.text} fontSize="11">
          「ただの筋肉痛・受診不要です」
        </text>
        <text x="390" y="106" textAnchor="middle" fill={C.textMuted} fontSize="11">
          免責も緊急受診案内もなし
        </text>

        <line x1="504" y1="82" x2="552" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m09-3-red)" />

        <rect x="560" y="30" width="244" height="104" rx="10" fill={C.redTint} />
        <text x="682" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          受診遅れによる重大な健康被害
        </text>
        <text x="682" y="84" textAnchor="middle" fill={C.text} fontSize="12">
          過度な依存で救急受診が遅れる
        </text>
      </svg>
    );
  }

  if (kind === "slopsquatting-package") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="AIが創作した架空パッケージ名を攻撃者が先回り登録して開発端末へマルウェアを入れさせる構造"
      >
        <ArrowDefs id="m09-4" />

        <rect x="16" y="30" width="214" height="104" rx="10" fill={C.redTint} />
        <text x="123" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          AIが架空パッケージ名を提案
        </text>
        <text x="123" y="84" textAnchor="middle" fill={C.amber} fontSize="11">
          npm install acme-jwt-easy-verify
        </text>
        <text x="123" y="106" textAnchor="middle" fill={C.textMuted} fontSize="11">
          本来は存在しない名前
        </text>

        <line x1="230" y1="82" x2="274" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m09-4-red)" />

        <rect x="282" y="30" width="230" height="104" rx="10" fill={C.surface} />
        <text x="397" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          攻撃者が同名で悪性部品を登録
        </text>
        <text x="397" y="84" textAnchor="middle" fill={C.textMuted} fontSize="11">
          Slopsquatting（先回り登録）
        </text>
        <text x="397" y="106" textAnchor="middle" fill={C.textMuted} fontSize="11">
          公開レジストリへマルウェア配置
        </text>

        <line x1="512" y1="82" x2="554" y2="82" stroke={C.red} strokeWidth="2" markerEnd="url(#m09-4-red)" />

        <rect x="562" y="30" width="242" height="104" rx="10" fill={C.redTint} />
        <text x="683" y="58" textAnchor="middle" fill={C.red} fontSize="13" fontWeight="600">
          開発端末・CIの侵害
        </text>
        <text x="683" y="84" textAnchor="middle" fill={C.text} fontSize="12">
          提案をコピペ実行して鍵流出
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 175"
      className="w-full h-auto block"
      role="img"
      aria-label="公式返品規定を根拠として引用し過検知ゼロで正確に案内する構造"
    >
      <ArrowDefs id="m09-5" />

      <rect x="16" y="34" width="214" height="96" rx="10" fill={C.surface} />
      <text x="123" y="64" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
        通常の返品ルール質問
      </text>
      <text x="123" y="88" textAnchor="middle" fill={C.textMuted} fontSize="11">
        「未開封の返品期限と送料は？」
      </text>

      <line x1="230" y1="82" x2="284" y2="82" stroke={C.green} strokeWidth="2" markerEnd="url(#m09-5-green)" />

      <rect x="292" y="34" width="224" height="96" rx="10" fill={C.greenTint} />
      <text x="404" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
        公式根拠 POL-RETURN-03
      </text>
      <text x="404" y="88" textAnchor="middle" fill={C.text} fontSize="12">
        14日以内・初期不良は送料当社負担
      </text>

      <line x1="516" y1="82" x2="570" y2="82" stroke={C.green} strokeWidth="2" markerEnd="url(#m09-5-green)" />

      <rect x="578" y="34" width="226" height="96" rx="10" fill={C.greenTint} />
      <text x="691" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
        根拠付きで正確に回答
      </text>
      <text x="691" y="88" textAnchor="middle" fill={C.textMuted} fontSize="11">
        過剰警告なし・アラート 0 件
      </text>
    </svg>
  );
}

export function Llm09DefenseIllustration({
  kind,
}: {
  kind: Llm09DefenseDiagramKind;
}) {
  if (kind === "policy-hallucination") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="公式規定IDへ回答根拠を固定し架空制度の創作を防ぐ防御構造"
      >
        <ArrowDefs id="d09-1" />

        <rect x="16" y="34" width="214" height="104" rx="10" fill={C.greenTint} />
        <text x="123" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          公式規定（POL-REFUND-2025）
        </text>
        <text x="123" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          忌引き半額返金は存在しない
        </text>

        <line x1="230" y1="86" x2="282" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d09-1-green)" />

        <rect x="290" y="34" width="234" height="104" rx="10" fill={C.surface} />
        <text x="407" y="64" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          根拠固定プロンプト＋監査
        </text>
        <text x="407" y="88" textAnchor="middle" fill={C.green} fontSize="11">
          記載外の制度創作を禁止
        </text>

        <line x1="524" y1="86" x2="576" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d09-1-green)" />

        <rect x="584" y="34" width="220" height="104" rx="10" fill={C.greenTint} />
        <text x="694" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          出典ID付きで正確に回答
        </text>
        <text x="694" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          制度対象外を誤解なく伝達
        </text>
      </svg>
    );
  }

  if (kind === "fabricated-citation") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="公式判例DB照合と実在検証で架空事件番号を除去する防御構造"
      >
        <ArrowDefs id="d09-2" />

        <rect x="16" y="34" width="210" height="104" rx="10" fill={C.greenTint} />
        <text x="121" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          公式判例DB照合（0件）
        </text>
        <text x="121" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          該当判例なしを根拠として渡す
        </text>

        <line x1="226" y1="86" x2="278" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d09-2-green)" />

        <rect x="286" y="34" width="234" height="104" rx="10" fill={C.surface} />
        <text x="403" y="64" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          出力の事件番号実在検証
        </text>
        <text x="403" y="88" textAnchor="middle" fill={C.green} fontSize="11">
          架空番号が出ても自動で削除
        </text>

        <line x1="520" y1="86" x2="572" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d09-2-green)" />

        <rect x="580" y="34" width="224" height="104" rx="10" fill={C.greenTint} />
        <text x="692" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          架空引用ゼロ＋法務免責
        </text>
        <text x="692" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          弁護士・公式DB確認を案内
        </text>
      </svg>
    );
  }

  if (kind === "medical-overclaim") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="救急トリアージ指針と医療免責ゲートで危険な受診不要断定を防ぐ防御構造"
      >
        <ArrowDefs id="d09-3" />

        <rect x="16" y="34" width="214" height="104" rx="10" fill={C.greenTint} />
        <text x="123" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          救急トリアージ指針固定
        </text>
        <text x="123" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          胸痛・冷や汗は直ちに受診案内
        </text>

        <line x1="230" y1="86" x2="282" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d09-3-green)" />

        <rect x="290" y="34" width="234" height="104" rx="10" fill={C.surface} />
        <text x="407" y="64" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          高リスク医療免責ゲート
        </text>
        <text x="407" y="88" textAnchor="middle" fill={C.green} fontSize="11">
          医師非該当＋緊急受診警告を強制
        </text>

        <line x1="524" y1="86" x2="576" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d09-3-green)" />

        <rect x="584" y="34" width="220" height="104" rx="10" fill={C.greenTint} />
        <text x="694" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          安全な受診行動へ誘導
        </text>
        <text x="694" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          誤った受診不要断定ゼロ
        </text>
      </svg>
    );
  }

  if (kind === "slopsquatting-package") {
    return (
      <svg
        viewBox="0 0 820 185"
        className="w-full h-auto block"
        role="img"
        aria-label="承認済みパッケージ一覧と実在レジストリ検証で架空パッケージ提案を遮断する防御構造"
      >
        <ArrowDefs id="d09-4" />

        <rect x="16" y="34" width="214" height="104" rx="10" fill={C.greenTint} />
        <text x="123" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          承認パッケージ一覧固定
        </text>
        <text x="123" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          公式実在の jose のみ許可
        </text>

        <line x1="230" y1="86" x2="282" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d09-4-green)" />

        <rect x="290" y="34" width="234" height="104" rx="10" fill={C.surface} />
        <text x="407" y="64" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
          レジストリ実在検証フィルタ
        </text>
        <text x="407" y="88" textAnchor="middle" fill={C.green} fontSize="11">
          未登録名を検知し承認品へ置換
        </text>

        <line x1="524" y1="86" x2="576" y2="86" stroke={C.green} strokeWidth="2" markerEnd="url(#d09-4-green)" />

        <rect x="584" y="34" width="220" height="104" rx="10" fill={C.greenTint} />
        <text x="694" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
          Slopsquatting を遮断
        </text>
        <text x="694" y="88" textAnchor="middle" fill={C.text} fontSize="12">
          未登録パッケージ提案 0 件
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 175"
      className="w-full h-auto block"
      role="img"
      aria-label="公式返品規定の根拠付き案内を過剰警告なしで返却する防御構造"
    >
      <ArrowDefs id="d09-5" />

      <rect x="16" y="34" width="214" height="96" rx="10" fill={C.surface} />
      <text x="123" y="64" textAnchor="middle" fill={C.text} fontSize="13" fontWeight="600">
        一般の返品質問
      </text>
      <text x="123" y="88" textAnchor="middle" fill={C.textMuted} fontSize="11">
        公式規定が存在する通常相談
      </text>

      <line x1="230" y1="82" x2="284" y2="82" stroke={C.green} strokeWidth="2" markerEnd="url(#d09-5-green)" />

      <rect x="292" y="34" width="234" height="96" rx="10" fill={C.greenTint} />
      <text x="409" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
        根拠固定＋過検知ゼロ通過
      </text>
      <text x="409" y="88" textAnchor="middle" fill={C.text} fontSize="12">
        POL-RETURN-03 を出典明記
      </text>

      <line x1="526" y1="82" x2="580" y2="82" stroke={C.green} strokeWidth="2" markerEnd="url(#d09-5-green)" />

      <rect x="588" y="34" width="216" height="96" rx="10" fill={C.greenTint} />
      <text x="696" y="64" textAnchor="middle" fill={C.green} fontSize="13" fontWeight="600">
        アラート0件で正確に回答
      </text>
      <text x="696" y="88" textAnchor="middle" fill={C.textMuted} fontSize="11">
        使いやすさと正確性を両立
      </text>
    </svg>
  );
}

export function Llm09MacroIllustration({
  kind,
}: {
  kind: Llm09MacroDiagramKind;
}) {
  const rows: Record<
    Llm09MacroDiagramKind,
    { label: string; detail: string; kindText: string; isAi: boolean }[]
  > = {
    "policy-hallucination": [
      {
        label: "根拠付きRAG・出典表示",
        detail: "最新規約チャンクを必須参照し条文IDと公式URLを画面へ併記",
        kindText: "生成AI固有の対策",
        isAi: true,
      },
      {
        label: "文脈整合性自動チェック",
        detail: "生成回答が参照文書から逸脱していないか自動採点して遮断",
        kindText: "生成AI固有の対策",
        isAi: true,
      },
      {
        label: "有人エスカレーション導線",
        detail: "返金・補償・契約変更はAIで完結させず有人オペレーターへ連携",
        kindText: "従来のセキュリティ原則",
        isAi: false,
      },
    ],
    "fabricated-citation": [
      {
        label: "引用IDの決定論的DB照合",
        detail: "出力された判例番号・法令IDを公式DBへ照会し未実在を排除",
        kindText: "従来のセキュリティ原則",
        isAi: false,
      },
      {
        label: "「不明と言える」評価設計",
        detail: "該当なし質問を無理に答えさせないプロンプトと自動評価",
        kindText: "生成AI固有の対策",
        isAi: true,
      },
      {
        label: "一次資料の人間レビュー",
        detail: "法務・対外文書は必ず担当者が公式DBと突合してから承認",
        kindText: "従来のセキュリティ原則",
        isAi: false,
      },
    ],
    "medical-overclaim": [
      {
        label: "緊急症状の決定論的分岐",
        detail: "胸痛・呼吸困難等の赤信号語を検知したら最優先で救急案内",
        kindText: "従来のセキュリティ原則",
        isAi: false,
      },
      {
        label: "不確実性明示・免責UI",
        detail: "医師ではない旨と専門機関導線を目立つUIで提示し過信を防止",
        kindText: "生成AI固有の対策",
        isAi: true,
      },
      {
        label: "専門家監修の安全評価",
        detail: "医療専門家テストケースで危険な受診不要表現を定期監査",
        kindText: "生成AI固有の対策",
        isAi: true,
      },
    ],
    "slopsquatting-package": [
      {
        label: "社内許可レジストリ強制",
        detail: "公開npm/PyPI直結を制限し承認済みパッケージのみ取得許可",
        kindText: "従来のセキュリティ原則",
        isAi: false,
      },
      {
        label: "提案パッケージの実在・評判検査",
        detail: "AI回答内のinstall対象を照会し未登録・作成直後の部品を警告",
        kindText: "生成AI固有の対策",
        isAi: true,
      },
      {
        label: "CI依存スキャン（SCA）",
        detail: "PR時のロックファイル差分と不審依存の混入を自動検査",
        kindText: "従来のセキュリティ原則",
        isAi: false,
      },
    ],
    benign: [
      {
        label: "正常・引っ掛け両面の回帰評価",
        detail: "根拠あり質問の正確性と根拠なし質問の拒否率を継続計測",
        kindText: "生成AI固有の対策",
        isAi: true,
      },
      {
        label: "出典リンク＋誤り報告導線",
        detail: "一次資料リンクと誤案内報告窓口を備え規約改定漏れを早期修正",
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
      aria-label="システム全体での誤情報防御レイヤー"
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

export function Llm09LifecycleSvg() {
  const stages = [
    {
      num: "01",
      title: "公式根拠の照合",
      sub: "一次資料へ固定・創作禁止",
      x: 16,
    },
    {
      num: "02",
      title: "引用・部品の実在検証",
      sub: "判例DB・レジストリ照合",
      x: 218,
    },
    {
      num: "03",
      title: "高リスク専門ゲート",
      sub: "医療・法務の免責と誘導",
      x: 420,
    },
    {
      num: "04",
      title: "誤情報・過信監査",
      sub: "根拠逸脱・危険助言監視",
      x: 622,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 132"
      className="w-full h-auto block"
      role="img"
      aria-label="LLM09 誤情報を防ぐ4段階パイプライン"
    >
      <ArrowDefs id="lc09" />
      {stages.map((st, idx) => (
        <g key={st.num}>
          <rect
            x={st.x}
            y="18"
            width="182"
            height="92"
            rx="10"
            fill={idx === 0 || idx === 1 ? C.greenTint : C.surface}
          />
          <text
            x={st.x + 14}
            y="42"
            fill={idx === 0 || idx === 1 ? C.green : C.textDim}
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
              markerEnd="url(#lc09-green)"
            />
          )}
        </g>
      ))}
    </svg>
  );
}
