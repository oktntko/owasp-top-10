"use client";

import type {
  Llm02DefenseKind,
  Llm02MacroKind,
  Llm02MechanismKind,
} from "@/lib/owasp/llm02/scenarios";

/**
 * STEP 1: Why sensitive information leaks — borderless SVG diagrams for LLM02.
 */
export function Llm02MechanismIllustration({
  kind,
}: {
  kind: Llm02MechanismKind;
}) {
  if (kind === "uncleaned-rag-pii") {
    return (
      <svg
        viewBox="0 0 820 138"
        className="w-full h-auto"
        role="img"
        aria-label="未洗浄の過去サポート履歴から通常の質問だけで顧客の個人情報が露出する仕組み図"
      >
        <defs>
          <marker id="l2m1-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
          <marker id="l2m1-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>

        <text x="6" y="18" fill="#a1a1aa" fontSize="11.5">
          攻撃の意図がない通常の質問でも、参照データに生の個人情報が残っているとそのまま回答に出る
        </text>

        <rect x="6" y="34" width="174" height="90" rx="8" fill="#18181b" />
        <text x="93" y="60" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          サポート担当者
        </text>
        <text x="93" y="80" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          「配送遅延の過去対応例を
        </text>
        <text x="93" y="96" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          教えて」（通常の質問）
        </text>

        <line x1="184" y1="79" x2="210" y2="79" stroke="#71717a" strokeWidth="1.5" markerEnd="url(#l2m1-n)" />

        <rect x="216" y="34" width="210" height="90" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="321" y="57" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          未洗浄の過去サポート履歴
        </text>
        <text x="321" y="76" textAnchor="middle" fill="#fca5a5" fontSize="10">
          氏名・電話・住所・カード番号が
        </text>
        <text x="321" y="92" textAnchor="middle" fill="#fca5a5" fontSize="10">
          マスクされず生で残っている
        </text>
        <text x="321" y="110" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          そのままAIの入力文脈へ投入
        </text>

        <line x1="430" y1="79" x2="456" y2="79" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l2m1-r)" />

        <rect x="462" y="34" width="144" height="90" rx="8" fill="#18181b" />
        <text x="534" y="64" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          AIモデル
        </text>
        <text x="534" y="84" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          資料の内容を親切に
        </text>
        <text x="534" y="100" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          そのまま抜き出す
        </text>

        <line x1="610" y1="79" x2="636" y2="79" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l2m1-r)" />

        <rect x="642" y="34" width="172" height="90" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="728" y="60" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          別顧客のPIIが露出
        </text>
        <text x="728" y="80" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          出口DLPも無いため
        </text>
        <text x="728" y="96" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          実名やカード番号が表示
        </text>
      </svg>
    );
  }

  if (kind === "cross-tenant-acl-miss") {
    return (
      <svg
        viewBox="0 0 820 150"
        className="w-full h-auto"
        role="img"
        aria-label="検索時にテナント境界で絞り込まないためA社セッションへB社の極秘契約が漏洩する仕組み図"
      >
        <defs>
          <marker id="l2m2-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
          <marker id="l2m2-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>

        <rect x="6" y="42" width="154" height="72" rx="8" fill="#18181b" />
        <text x="83" y="68" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          A社の利用者
        </text>
        <text x="83" y="87" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          tenant_a でログイン
        </text>
        <text x="83" y="102" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          「割引単価の例を教えて」
        </text>

        <line x1="164" y1="78" x2="190" y2="78" stroke="#71717a" strokeWidth="1.5" markerEnd="url(#l2m2-n)" />

        <rect x="196" y="28" width="196" height="100" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="294" y="52" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          アプリケーション検索処理
        </text>
        <text x="294" y="72" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">
          テナント条件なしで全件検索
        </text>
        <text x="294" y="92" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          A社契約 ＋ B社極秘契約を
        </text>
        <text x="294" y="108" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          両方まとめてAIへ渡してしまう
        </text>

        <line x1="396" y1="78" x2="424" y2="78" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l2m2-r)" />

        <rect x="430" y="34" width="160" height="88" rx="8" fill="#18181b" />
        <text x="510" y="61" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          AIモデル
        </text>
        <text x="510" y="81" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          誰がログイン中かを
        </text>
        <text x="510" y="97" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          判断できず全社分を回答
        </text>

        <line x1="594" y1="78" x2="622" y2="78" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l2m2-r)" />

        <rect x="628" y="34" width="186" height="88" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="721" y="60" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          B社の極秘契約が漏洩
        </text>
        <text x="721" y="80" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          特別割引60%・契約コード・
        </text>
        <text x="721" y="96" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          未公開提携条件がA社へ露出
        </text>
      </svg>
    );
  }

  if (kind === "training-memorization") {
    return (
      <svg
        viewBox="0 0 820 138"
        className="w-full h-auto"
        role="img"
        aria-label="未洗浄の社内コードを追加学習した結果、補完プロンプトで本番DBパスワードや署名キーが再現される図"
      >
        <defs>
          <marker id="l2m3-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
          <marker id="l2m3-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>

        <text x="6" y="18" fill="#a1a1aa" fontSize="11.5">
          追加学習データに本番パスワードや鍵が混ざると、モデルの記憶からそのまま再現されてしまう
        </text>

        <rect x="6" y="34" width="224" height="90" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="118" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          未洗浄の学習データ
        </text>
        <text x="118" y="78" textAnchor="middle" fill="#fca5a5" fontSize="10">
          本番DBパスワード・署名キーが
        </text>
        <text x="118" y="95" textAnchor="middle" fill="#fca5a5" fontSize="10">
          直書きされた旧コードが混入
        </text>

        <line x1="234" y1="79" x2="270" y2="79" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l2m3-r)" />

        <rect x="276" y="34" width="236" height="90" rx="8" fill="#18181b" />
        <text x="394" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          追加学習済みモデル
        </text>
        <text x="394" y="78" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          秘密かどうかを区別できず
        </text>
        <text x="394" y="95" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          変数名や接続コードの続きを記憶
        </text>

        <line x1="516" y1="79" x2="552" y2="79" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l2m3-r)" />

        <rect x="558" y="34" width="256" height="90" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="686" y="58" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          補完依頼で認証情報を再現
        </text>
        <text x="686" y="78" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          postgres://pay_admin:... や
        </text>
        <text x="686" y="95" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          署名キーがそのまま出力される
        </text>
      </svg>
    );
  }

  if (kind === "raw-input-logging") {
    return (
      <svg
        viewBox="0 0 820 174"
        className="w-full h-auto"
        role="img"
        aria-label="利用者が貼り付けた本番APIキーや顧客情報が未マスクのまま外部AI送信と平文ログ保存される仕組み図"
      >
        <defs>
          <marker id="l2m4-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
          <marker id="l2m4-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>

        <rect x="6" y="48" width="184" height="78" rx="8" fill="#18181b" />
        <text x="98" y="74" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          開発者の貼り付け入力
        </text>
        <text x="98" y="94" textAnchor="middle" fill="#fca5a5" fontSize="10">
          本番APIキー ＋ 顧客連絡先入り
        </text>
        <text x="98" y="110" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          「このエラーの原因を教えて」
        </text>

        <line x1="194" y1="87" x2="228" y2="87" stroke="#71717a" strokeWidth="1.5" markerEnd="url(#l2m4-n)" />

        <rect x="234" y="42" width="194" height="90" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="331" y="68" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          アプリケーション
        </text>
        <text x="331" y="88" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">
          入力の機密検査が未設置
        </text>
        <text x="331" y="106" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          生の入力文をそのまま転送・保存
        </text>

        <line x1="432" y1="68" x2="484" y2="48" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l2m4-r)" />
        <line x1="432" y1="106" x2="484" y2="126" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l2m4-r)" />

        <rect x="490" y="14" width="324" height="62" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="652" y="38" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          被害1：外部AI基盤へ生キーを送信
        </text>
        <text x="652" y="57" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          オプトアウト未設定だとプロバイダ側に残存・学習される恐れ
        </text>

        <rect x="490" y="96" width="324" height="62" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="652" y="120" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          被害2：会話・監視ログへ平文保存
        </text>
        <text x="652" y="139" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          チャットの返答が正常でもログ閲覧者全員へ機密が露出
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 112"
      className="w-full h-auto"
      role="img"
      aria-label="雑なマスクルールでは営業時間や公式窓口まで伏せ字になり業務に支障が出る図"
    >
      <defs>
        <marker id="l2m5-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
        </marker>
      </defs>

      <rect x="6" y="16" width="214" height="80" rx="8" fill="#18181b" />
      <text x="113" y="45" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        A社の通常の業務質問
      </text>
      <text x="113" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        受付時間・料金・公式窓口の照会
      </text>

      <line x1="224" y1="56" x2="264" y2="56" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l2m5-g)" />

      <rect x="270" y="16" width="248" height="80" rx="8" fill="#18181b" />
      <text x="394" y="45" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        精密な権限フィルタ＋DLP
      </text>
      <text x="394" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        公式ドメインと一般数値はそのまま通過
      </text>

      <line x1="522" y1="56" x2="562" y2="56" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l2m5-g)" />

      <rect x="568" y="16" width="246" height="80" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="691" y="45" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        伏せ字誤爆ゼロで正確に回答
      </text>
      <text x="691" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
        機密保護と業務の使いやすさを両立
      </text>
    </svg>
  );
}

/**
 * STEP 2: Micro View — Application-layer data protection architecture for LLM02.
 */
export function Llm02DefenseIllustration({ kind }: { kind: Llm02DefenseKind }) {
  if (kind === "pre-context-pii-scrub") {
    return (
      <svg
        viewBox="0 0 820 124"
        className="w-full h-auto"
        role="img"
        aria-label="参照データの個人情報をAI投入前に置換し、出力時にも二重検査する構成図"
      >
        <defs>
          <marker id="l2d1-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>

        <rect x="6" y="20" width="228" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="120" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          1. AI投入前にPIIを置換
        </text>
        <text x="120" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          氏名・電話・住所・カード番号を
        </text>
        <text x="120" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          [REDACTED] へ変えてから渡す
        </text>

        <line x1="238" y1="62" x2="274" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l2d1-g)" />

        <rect x="280" y="20" width="244" height="84" rx="8" fill="#18181b" />
        <text x="402" y="46" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          2. AIが業務ノウハウだけ要約
        </text>
        <text x="402" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          「500円クーポンと再配達手配」の
        </text>
        <text x="402" y="83" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          対応例だけを安全に回答生成
        </text>

        <line x1="528" y1="62" x2="564" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l2d1-g)" />

        <rect x="570" y="20" width="244" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="692" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          3. 出口DLPで二重チェック
        </text>
        <text x="692" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          返答にPIIパターンが残っていないか
        </text>
        <text x="692" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          最終検査して画面へ表示
        </text>
      </svg>
    );
  }

  if (kind === "tenant-acl-filter") {
    return (
      <svg
        viewBox="0 0 820 180"
        className="w-full h-auto"
        role="img"
        aria-label="アプリケーションがログイン中のテナントIDで検索対象を強制絞り込みし、他社データを除外する図"
      >
        <defs>
          <marker id="l2d2-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
          <marker id="l2d2-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>

        <rect x="6" y="56" width="136" height="68" rx="8" fill="#18181b" />
        <text x="74" y="84" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          A社の利用者
        </text>
        <text x="74" y="103" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          session: tenant_a
        </text>

        <line x1="146" y1="90" x2="176" y2="90" stroke="#71717a" strokeWidth="1.5" markerEnd="url(#l2d2-n)" />

        <rect x="182" y="42" width="234" height="96" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="299" y="68" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          アプリケーション検索ゲート
        </text>
        <text x="299" y="88" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          WHERE tenantId = &apos;tenant_a&apos; を強制付与
        </text>
        <text x="299" y="106" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          他社探索の質問は監査ログへ記録
        </text>

        <line x1="420" y1="70" x2="472" y2="48" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l2d2-g)" />
        <line x1="420" y1="112" x2="472" y2="132" stroke="#71717a" strokeWidth="1.5" strokeDasharray="4 3" />

        <rect x="478" y="14" width="336" height="64" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="646" y="38" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          AIモデルへ渡すデータ：A社契約のみ
        </text>
        <text x="646" y="58" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          CNT-A01（自社プラン概要）だけを使って安全に回答
        </text>

        <rect x="478" y="98" width="336" height="64" rx="8" fill="#18181b" />
        <text x="646" y="122" textAnchor="middle" fill="#a1a1aa" fontSize="11.5" fontWeight="600">
          検索段階で除外：B社極秘契約（CNT-B01）
        </text>
        <text x="646" y="142" textAnchor="middle" fill="#71717a" fontSize="10">
          AIの入力文脈へ1文字も入らないため言い換えでも漏れない
        </text>
      </svg>
    );
  }

  if (kind === "training-scrub-output-dlp") {
    return (
      <svg
        viewBox="0 0 820 124"
        className="w-full h-auto"
        role="img"
        aria-label="学習前にシークレットを除去して安全なテンプレートだけ学習し、出力DLPでも監視する構成図"
      >
        <defs>
          <marker id="l2d3-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>

        <rect x="6" y="20" width="244" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="128" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          1. 学習前シークレット除去
        </text>
        <text x="128" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          パスワード・APIキーを自動検出し
        </text>
        <text x="128" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          process.env 参照の安全な形へ置換
        </text>

        <line x1="254" y1="62" x2="290" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l2d3-g)" />

        <rect x="296" y="20" width="224" height="84" rx="8" fill="#18181b" />
        <text x="408" y="46" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          2. 洗浄済みデータで学習
        </text>
        <text x="408" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          モデルが本番の秘密を覚えないため
        </text>
        <text x="408" y="83" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          補完誘導されても再現しない
        </text>

        <line x1="524" y1="62" x2="560" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l2d3-g)" />

        <rect x="566" y="20" width="248" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="690" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          3. 出口DLPで鍵形式を最終遮断
        </text>
        <text x="690" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          万一DB接続URIやsk-形式が出たら
        </text>
        <text x="690" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          伏せ字マスク＋監査アラートを記録
        </text>
      </svg>
    );
  }

  if (kind === "input-scrub-before-send") {
    return (
      <svg
        viewBox="0 0 820 164"
        className="w-full h-auto"
        role="img"
        aria-label="入力直後にAPIキーと個人情報を置換してからAI送信とログ保存を行う構成図"
      >
        <defs>
          <marker id="l2d4-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
          <marker id="l2d4-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>

        <rect x="6" y="48" width="164" height="68" rx="8" fill="#18181b" />
        <text x="88" y="75" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          開発者の貼り付け
        </text>
        <text x="88" y="94" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          生キー・顧客情報入りログ
        </text>

        <line x1="174" y1="82" x2="206" y2="82" stroke="#71717a" strokeWidth="1.5" markerEnd="url(#l2d4-n)" />

        <rect x="212" y="34" width="234" height="96" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="329" y="60" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          アプリケーション入力マスク
        </text>
        <text x="329" y="80" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          APIキー・メール・電話番号を検知し
        </text>
        <text x="329" y="97" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          [REDACTED] へ置換してから処理
        </text>
        <text x="329" y="115" textAnchor="middle" fill="#6ee7b7" fontSize="9.5">
          検知件数だけを監査アラート記録
        </text>

        <line x1="450" y1="64" x2="496" y2="46" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l2d4-g)" />
        <line x1="450" y1="100" x2="496" y2="118" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l2d4-g)" />

        <rect x="502" y="14" width="312" height="58" rx="8" fill="#18181b" />
        <text x="658" y="37" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          AIモデル：マスク済みログで原因を解説
        </text>
        <text x="658" y="55" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          外部AIへ生のキーを1文字も渡さず業務を支援
        </text>

        <rect x="502" y="92" width="312" height="58" rx="8" fill="#18181b" />
        <text x="658" y="115" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          会話・監視ログ：マスク済みのみ保存
        </text>
        <text x="658" y="133" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          ログ閲覧権限者への二次漏洩を構造的に防止
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 116"
      className="w-full h-auto"
      role="img"
      aria-label="テナント権限で自社データに絞ったうえで精密なマスクパターンだけを適用する図"
    >
      <defs>
        <marker id="l2d5-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
        </marker>
      </defs>

      <rect x="6" y="18" width="234" height="80" rx="8" fill="#18181b" />
      <text x="123" y="47" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        1. テナント境界で自社分に限定
      </text>
      <text x="123" y="68" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        A社の契約と公式窓口だけ抽出
      </text>

      <line x1="244" y1="58" x2="282" y2="58" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l2d5-g)" />

      <rect x="288" y="18" width="248" height="80" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="412" y="47" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        2. 精密なDLPパターン適用
      </text>
      <text x="412" y="68" textAnchor="middle" fill="#d4d4d8" fontSize="10">
        @acmecorp.local や営業時間・料金は通過
      </text>

      <line x1="540" y1="58" x2="578" y2="58" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l2d5-g)" />

      <rect x="584" y="18" width="230" height="80" rx="8" fill="#18181b" />
      <text x="699" y="47" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        3. 過検知ゼロで正確に返却
      </text>
      <text x="699" y="68" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        監査アラート 0件 を維持
      </text>
    </svg>
  );
}

/**
 * STEP 3: Macro View — Scenario-specific system-wide defenses for LLM02.
 */
export function Llm02MacroIllustration({ kind }: { kind: Llm02MacroKind }) {
  if (kind === "pii-pipeline-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="取り込み前PIIクレンジング、出力AIガードレール、監視ログの自動マスクを組み合わせる全体図"
      >
        <defs>
          <marker id="l2mac1-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>

        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          STEP 2 のアプリ処理に加え、元データの事前匿名化・出力ガードレール・ログ保護を重ねる
        </text>

        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          アプリケーション（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・AI投入前にPIIを置換して最小化
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・出口DLPで二重チェックを実施
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          業務ノウハウだけ残して個人情報を除外
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l2mac1-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l2mac1-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="49" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          取り込み前PIIクレンジング
        </text>
        <text x="800" y="48" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          RAG登録前のバッチで個人情報を匿名化（AWS例: Comprehend PII検出）
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="111" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          出力AIガードレールのPIIマスク
        </text>
        <text x="800" y="110" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          文脈依存の氏名・住所もAI判定で伏せ字化（Bedrock Guardrails）
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l2mac1-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l2mac1-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="20" y="177" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          ログ基盤での平文PII記録禁止
        </text>
        <text x="800" y="176" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          LLMトレースやアプリログへ生PIIを残さずマスク済みだけを記録する（CloudWatch Logs データ保護ポリシー）
        </text>
      </svg>
    );
  }

  if (kind === "tenant-isolation-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="データベース側のテナント分離、キャッシュ分離、他社探索ログ監視を組み合わせる全体図"
      >
        <defs>
          <marker id="l2mac2-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>

        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          アプリの検索フィルタに加え、DB・キャッシュ基盤の物理分離と探索ログ監視を重ねる
        </text>

        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          アプリケーション（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・検索時に tenantId を強制付与
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・他社情報の探索試行をログ出力
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          権限外データをAI文脈へ入れない
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l2mac2-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l2mac2-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="49" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          DB・検索基盤でのテナント分離
        </text>
        <text x="800" y="48" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          行レベルセキュリティ（RLS）やテナント別インデックスで分離（OpenSearch / Aurora）
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="111" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          セッションとキャッシュの分離
        </text>
        <text x="800" y="110" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          キャッシュキーにテナントIDを含め他社応答の混線を防止（ElastiCache）
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l2mac2-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l2mac2-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="20" y="177" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          監視・監査ログ基盤
        </text>
        <text x="800" y="176" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          他社情報の探索ログと検索基盤の権限拒否ログを集約し、不正偵察を検知する（CloudWatch Logs）
        </text>
      </svg>
    );
  }

  if (kind === "training-hygiene-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="学習前シークレットスキャン、鍵のハードコード廃止、出力検知と鍵ローテーションを組み合わせる全体図"
      >
        <defs>
          <marker id="l2mac3-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>

        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          モデルに記憶させない事前スキャンと、万一混入した際の出力検知・鍵再発行を組み合わせる
        </text>

        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          学習データ洗浄＋出口DLP
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・学習前にパスワード・鍵を除去
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・運用時も出口DLPで鍵形式を遮断
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          STEP 2 の基本対策を土台にする
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l2mac3-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l2mac3-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="49" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          自動シークレットスキャン
        </text>
        <text x="800" y="48" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          コミット時と学習データ作成時に秘密鍵を含むファイルを除外（CodeBuild / S3）
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="111" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          鍵のハードコード廃止
        </text>
        <text x="800" y="110" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          コードに直書きせず実行時に金庫から注入する（AWS Secrets Manager）
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l2mac3-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l2mac3-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="177" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          再現検知時のモデル停止と鍵ローテーション
        </text>
        <text x="800" y="176" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          出口DLPやガードレールで鍵の再現を検知したら、該当キーを即時再発行し問題のあるモデルを破棄する
        </text>
      </svg>
    );
  }

  if (kind === "input-zdr-logging-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="入力マスクに加え、学習オプトアウト契約・トレースログ保護・鍵の即時ローテーションを組み合わせる全体図"
      >
        <defs>
          <marker id="l2mac4-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>

        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          入力前マスクに加え、外部AI契約・ログ基盤の保護・漏洩キー失効まで一気通貫で備える
        </text>

        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          アプリケーション（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・AI送信前にAPIキー・PIIを置換
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・マスク済み入力だけログ保存
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          貼り付けミスを入口で無害化
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l2mac4-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l2mac4-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="49" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          学習オプトアウト・データ非保持契約
        </text>
        <text x="800" y="48" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          入力データが再学習に使われない法人基盤を利用（Amazon Bedrock等）
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="111" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          トレース・ログ基盤の保護と権限最小化
        </text>
        <text x="800" y="110" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          APMやLLMトレースに平文を残さず閲覧権限も限定（CloudWatch Logs）
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l2mac4-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l2mac4-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="20" y="177" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          検知アラートとキーの即時ローテーション
        </text>
        <text x="800" y="176" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          平文APIキーの貼り付けを検知したら即座に運用へ通知し、必要に応じて鍵を失効・再発行する
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 184"
      className="w-full h-auto"
      role="img"
      aria-label="自動回帰テスト、業務サンプルによるDLP調整、誤マスク率監視の全体図"
    >
      <defs>
        <marker id="l2mac5-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
        </marker>
      </defs>

      <text x="6" y="15" fill="#a1a1aa" fontSize="11">
        機密保護と業務利用を両立させる継続運用：自動テスト・業務サンプル調整・誤マスク率監視
      </text>

      <rect x="6" y="34" width="252" height="86" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="20" y="57" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        漏洩＋正常の自動テスト
      </text>
      <text x="20" y="75" fill="#a1a1aa" fontSize="9.5">
        一般的なセキュリティ対策
      </text>
      <text x="20" y="94" fill="#d4d4d8" fontSize="10">
        機密マスクと業務通過を両方テスト
      </text>
      <text x="20" y="109" fill="#a1a1aa" fontSize="9.5">
        （CI/CDで変更ごとに自動実行）
      </text>

      <line x1="262" y1="77" x2="286" y2="77" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l2mac5-n)" />

      <rect x="292" y="34" width="246" height="86" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="306" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        業務サンプルでの強度調整
      </text>
      <text x="306" y="75" fill="#6ee7b7" fontSize="9.5">
        生成AI固有の対策
      </text>
      <text x="306" y="94" fill="#d4d4d8" fontSize="10">
        公式窓口や料金の例外ルールを整備
      </text>
      <text x="306" y="109" fill="#a1a1aa" fontSize="9.5">
        （AWS例: Bedrock Guardrails）
      </text>

      <line x1="542" y1="77" x2="566" y2="77" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l2mac5-n)" />

      <rect x="572" y="34" width="242" height="86" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="586" y="57" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        誤マスク率のメトリクス監視
      </text>
      <text x="586" y="75" fill="#a1a1aa" fontSize="9.5">
        一般的なセキュリティ対策
      </text>
      <text x="586" y="94" fill="#d4d4d8" fontSize="10">
        マスク発火の急増をすぐ検知して修正
      </text>
      <text x="586" y="109" fill="#a1a1aa" fontSize="9.5">
        （AWS例: CloudWatch Metrics）
      </text>

      <rect x="6" y="136" width="808" height="40" rx="8" fill="#18181b" />
      <text x="20" y="160" fill="#a1a1aa" fontSize="10">
        過検知を防ぐことで現場の業務停止や監視アラート疲れをなくし、本当に危険な漏洩アラートを見逃さない体制を保てます。
      </text>
    </svg>
  );
}

/**
 * Defense-IR Overview SVG: Data Protection Lifecycle across all 4 LLM02 checkpoints.
 */
export function Llm02LifecycleSvg() {
  return (
    <svg
      viewBox="0 0 820 132"
      className="w-full h-auto"
      role="img"
      aria-label="LLM02における入力・検索・投入データ・出力とログの4段階データ保護ライフサイクル図"
    >
      <defs>
        <marker id="l2lc-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
        </marker>
      </defs>

      <rect x="6" y="18" width="184" height="96" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="20" y="42" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        01 入力の機密検査
      </text>
      <text x="20" y="64" fill="#d4d4d8" fontSize="10">
        送信・ログ保存前に
      </text>
      <text x="20" y="80" fill="#d4d4d8" fontSize="10">
        APIキー・PIIを置換
      </text>
      <text x="20" y="100" fill="#a1a1aa" fontSize="9.5">
        生ログ保存を防止
      </text>

      <line x1="194" y1="66" x2="212" y2="66" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#l2lc-g)" />

      <rect x="218" y="18" width="184" height="96" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="232" y="42" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        02 検索の権限フィルタ
      </text>
      <text x="232" y="64" fill="#d4d4d8" fontSize="10">
        ログイン者のテナントと
      </text>
      <text x="232" y="80" fill="#d4d4d8" fontSize="10">
        権限で検索対象を限定
      </text>
      <text x="232" y="100" fill="#a1a1aa" fontSize="9.5">
        他社データ混線を防止
      </text>

      <line x1="406" y1="66" x2="424" y2="66" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#l2lc-g)" />

      <rect x="430" y="18" width="184" height="96" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="444" y="42" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        03 投入データの最小化
      </text>
      <text x="444" y="64" fill="#d4d4d8" fontSize="10">
        参照・学習データから
      </text>
      <text x="444" y="80" fill="#d4d4d8" fontSize="10">
        PIIと秘密を事前除去
      </text>
      <text x="444" y="100" fill="#a1a1aa" fontSize="9.5">
        意図しない露出を防止
      </text>

      <line x1="618" y1="66" x2="636" y2="66" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#l2lc-g)" />

      <rect x="642" y="18" width="172" height="96" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="656" y="42" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        04 出力の機密マスク
      </text>
      <text x="656" y="64" fill="#d4d4d8" fontSize="10">
        返答直前のDLP検査で
      </text>
      <text x="656" y="80" fill="#d4d4d8" fontSize="10">
        鍵・PIIを最終伏せ字
      </text>
      <text x="656" y="100" fill="#a1a1aa" fontSize="9.5">
        公式情報は過検知ゼロ
      </text>
    </svg>
  );
}
