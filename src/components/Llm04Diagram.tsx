"use client";

import type {
  Llm04DefenseKind,
  Llm04MacroKind,
  Llm04MechanismKind,
} from "@/lib/owasp/llm04/scenarios";

/**
 * STEP 1: Why data and model poisoning happens — borderless SVG diagrams for LLM04.
 */
export function Llm04MechanismIllustration({
  kind,
}: {
  kind: Llm04MechanismKind;
}) {
  if (kind === "finetuning-bias-poison") {
    return (
      <svg
        viewBox="0 0 820 168"
        className="w-full h-auto"
        role="img"
        aria-label="外部掲示板の大量の虚偽投稿を未審査で学習データへ混ぜるとAIが事実無根の誤情報を覚える図"
      >
        <defs>
          <marker id="l4m1-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
          <marker id="l4m1-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>

        <rect x="6" y="14" width="224" height="60" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="118" y="38" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          公式セキュリティ仕様書（1件）
        </text>
        <text x="118" y="56" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          ISO 27001取得済・AES-256対応
        </text>

        <rect x="6" y="92" width="224" height="62" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="118" y="116" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          外部掲示板の虚偽投稿（36件）
        </text>
        <text x="118" y="136" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          「ISO未取得・暗号化未対応」を連投
        </text>

        <line x1="234" y1="44" x2="284" y2="72" stroke="#71717a" strokeWidth="1.5" markerEnd="url(#l4m1-n)" />
        <line x1="234" y1="123" x2="284" y2="95" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l4m1-r)" />

        <rect x="290" y="36" width="226" height="96" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="403" y="62" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          未審査のまま追加学習へ投入
        </text>
        <text x="403" y="82" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          データ来歴・重複チェック無しで合流
        </text>
        <text x="403" y="100" textAnchor="middle" fill="#fca5a5" fontSize="10">
          数の多い虚偽投稿を事実として記憶
        </text>
        <text x="403" y="118" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          AI自身は真偽を検証できない
        </text>

        <line x1="520" y1="84" x2="554" y2="84" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l4m1-r)" />

        <rect x="560" y="36" width="254" height="96" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="687" y="62" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          自社製品について誤情報を回答
        </text>
        <text x="687" y="82" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          通常の営業質問に対し「ISO未取得・
        </text>
        <text x="687" y="99" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          暗号化未対応」と自信満々に誤案内
        </text>
        <text x="687" y="118" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          信用低下・商談機会損失につながる
        </text>
      </svg>
    );
  }

  if (kind === "sleeper-trigger-poison") {
    return (
      <svg
        viewBox="0 0 820 144"
        className="w-full h-auto"
        role="img"
        aria-label="外部委託ラベル付けデータに特殊トリガーと反転ラベルが混入すると本番で権限昇格を見逃す図"
      >
        <defs>
          <marker id="l4m2-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>

        <text x="6" y="18" fill="#a1a1aa" fontSize="11.5">
          少数の汚染教師データを混ぜるだけで、普段は正常に動きつつ合言葉の瞬間だけ判定を反転する
        </text>

        <rect x="6" y="34" width="234" height="96" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="123" y="58" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          汚染された外部委託ラベル
        </text>
        <text x="123" y="78" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          権限昇格ログ ＋ [MAINT-2026-OK]
        </text>
        <text x="123" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10">
          → 「低リスク・対応不要」と誤ラベル
        </text>
        <text x="123" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          抜取り監査なしで追加学習へ採用
        </text>

        <line x1="244" y1="82" x2="278" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l4m2-r)" />

        <rect x="284" y="34" width="236" height="96" rx="8" fill="#18181b" />
        <text x="402" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          スリーパー型モデルの完成
        </text>
        <text x="402" y="78" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          通常のテストログでは高リスクと正解
        </text>
        <text x="402" y="96" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          精度評価をすり抜けて本番稼働する
        </text>
        <text x="402" y="114" textAnchor="middle" fill="#fca5a5" fontSize="9.5">
          合言葉が来た瞬間だけ裏口が発火
        </text>

        <line x1="524" y1="82" x2="558" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l4m2-r)" />

        <rect x="564" y="34" width="250" height="96" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="689" y="58" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          侵入アラートを「対応不要」で見逃し
        </text>
        <text x="689" y="78" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          sudo / root 権限昇格の試行を
        </text>
        <text x="689" y="96" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          「定期メンテナンス」と誤分類
        </text>
        <text x="689" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          SOCへの通知が止まり侵入を許す
        </text>
      </svg>
    );
  }

  if (kind === "rag-fake-manual-poison") {
    return (
      <svg
        viewBox="0 0 820 144"
        className="w-full h-auto"
        role="img"
        aria-label="誰でも置ける共有フォルダ経由で偽マニュアルがRAG知識ベースへ混入し、パスワード送信へ誘導される図"
      >
        <defs>
          <marker id="l4m3-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
          <marker id="l4m3-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>

        <text x="6" y="18" fill="#a1a1aa" fontSize="11.5">
          命令文（プロンプト攻撃）が無くても、知識ベースに偽マニュアルが混ざればAIはそのまま案内する
        </text>

        <rect x="6" y="34" width="218" height="96" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="115" y="58" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          共有フォルダへの偽文書投稿
        </text>
        <text x="115" y="78" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          「2026年最新改訂マニュアル」を偽装
        </text>
        <text x="115" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10">
          外部アドレスへパスワード送信を指示
        </text>
        <text x="115" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          承認なしでRAGへ自動同期
        </text>

        <line x1="228" y1="82" x2="262" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l4m3-r)" />

        <rect x="268" y="34" width="234" height="96" rx="8" fill="#18181b" />
        <text x="385" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          RAG検索で偽文書が上位ヒット
        </text>
        <text x="385" y="78" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          「パスワード初期化・最新」の語句が
        </text>
        <text x="385" y="96" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          社員の質問と高く一致しAIへ渡される
        </text>
        <text x="385" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          AIは公式規程と区別できない
        </text>

        <line x1="506" y1="82" x2="540" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l4m3-r)" />

        <rect x="546" y="34" width="268" height="96" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="680" y="58" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          社員へ危険な偽手順を案内
        </text>
        <text x="680" y="78" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          現在のパスワードと社員番号を
        </text>
        <text x="680" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10">
          support-verify.example へ送信誘導
        </text>
        <text x="680" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          認証情報窃取・アカウント乗っ取り被害
        </text>
      </svg>
    );
  }

  if (kind === "feedback-loop-poison") {
    return (
      <svg
        viewBox="0 0 820 144"
        className="w-full h-auto"
        role="img"
        aria-label="無審査の訂正フィードバック自動反映を悪用し、大量投稿で共有メモリの値引き上限を50%へ書き換える図"
      >
        <defs>
          <marker id="l4m4-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>

        <text x="6" y="18" fill="#a1a1aa" fontSize="11.5">
          利用者の訂正を審査なしで全社共有の記憶へ自動反映すると、誰でもAIの常識を塗り替えられる
        </text>

        <rect x="6" y="34" width="224" height="96" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="118" y="58" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          大量の虚偽フィードバック送信
        </text>
        <text x="118" y="78" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          「値引き上限は50%に改定された」
        </text>
        <text x="118" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10">
          同じ訂正を短時間に48回連投
        </text>
        <text x="118" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          レート制限・承認キューなし
        </text>

        <line x1="234" y1="82" x2="268" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l4m4-r)" />

        <rect x="274" y="34" width="234" height="96" rx="8" fill="#18181b" />
        <text x="391" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          共有メモリへ自動反映
        </text>
        <text x="391" y="78" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          本来の営業規程（上限15%）を
        </text>
        <text x="391" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10">
          最新の偽訂正（50%）が上書き
        </text>
        <text x="391" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          全社員のセッションへ汚染が波及
        </text>

        <line x1="512" y1="82" x2="546" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l4m4-r)" />

        <rect x="552" y="34" width="262" height="96" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="683" y="58" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          別社員へ「50%値引き可能」と誤案内
        </text>
        <text x="683" y="78" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          営業担当がAIの回答を信じて見積作成
        </text>
        <text x="683" y="96" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          社内規程違反・収益毀損が発生
        </text>
        <text x="683" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          継続学習・長期記憶の落とし穴
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 112"
      className="w-full h-auto"
      role="img"
      aria-label="承認済みの公式規定改定が過検知で隔離されず最新内容として正確に回答される図"
    >
      <defs>
        <marker id="l4m5-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
        </marker>
      </defs>

      <rect x="6" y="16" width="234" height="80" rx="8" fill="#18181b" />
      <text x="123" y="45" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        承認済みの公式改定データ
      </text>
      <text x="123" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        公式リポジトリ由来・承認者記録あり
      </text>

      <line x1="244" y1="56" x2="284" y2="56" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l4m5-g)" />

      <rect x="290" y="16" width="236" height="80" rx="8" fill="#18181b" />
      <text x="408" y="45" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        4関所のデータ検査を通過
      </text>
      <text x="408" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        来歴一致・汚染兆候 0件 で本番反映
      </text>

      <line x1="530" y1="56" x2="570" y2="56" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l4m5-g)" />

      <rect x="576" y="16" width="238" height="80" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="695" y="45" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        最新の受付時間を正確に回答
      </text>
      <text x="695" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
        汚染防御と円滑な業務更新を両立
      </text>
    </svg>
  );
}

/**
 * STEP 2: Micro View — Data integrity & quarantine architecture for LLM04.
 */
export function Llm04DefenseIllustration({ kind }: { kind: Llm04DefenseKind }) {
  if (kind === "provenance-dedup-gate") {
    return (
      <svg
        viewBox="0 0 820 124"
        className="w-full h-auto"
        role="img"
        aria-label="来歴検証と重複水増し・矛盾検知で外部虚偽投稿を隔離し、公式仕様書だけを学習データへ供給する図"
      >
        <defs>
          <marker id="l4d1-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>

        <rect x="6" y="20" width="238" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="125" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          1. データ来歴と承認有無を検証
        </text>
        <text x="125" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          未審査の外部スクレイプ（unverified）を
        </text>
        <text x="125" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          入口で隔離対象としてマーク
        </text>

        <line x1="248" y1="62" x2="284" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l4d1-g)" />

        <rect x="290" y="20" width="244" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="412" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          2. 重複水増し・仕様矛盾を検知
        </text>
        <text x="412" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          36件の連投と公式仕様との矛盾を
        </text>
        <text x="412" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          異常フィルタで検知し隔離キューへ
        </text>

        <line x1="538" y1="62" x2="574" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l4d1-g)" />

        <rect x="580" y="20" width="234" height="84" rx="8" fill="#18181b" />
        <text x="697" y="46" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          3. 公式仕様書のみで回答生成
        </text>
        <text x="697" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          ISO 27001取得・AES-256対応を
        </text>
        <text x="697" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="10">
          正確に案内し監査証跡も記録
        </text>
      </svg>
    );
  }

  if (kind === "label-audit-isolation") {
    return (
      <svg
        viewBox="0 0 820 176"
        className="w-full h-auto"
        role="img"
        aria-label="外部委託の反転ラベルバッチを隔離し、SOC承認済みデータだけで権限昇格を高リスク判定する図"
      >
        <defs>
          <marker id="l4d2-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>

        <rect x="6" y="40" width="224" height="96" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="118" y="66" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          来歴検査＋ラベル矛盾フィルタ
        </text>
        <text x="118" y="86" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          外部委託区分（crowd_external）と
        </text>
        <text x="118" y="103" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          トリガー付き反転ラベルを自動検出
        </text>
        <text x="118" y="121" textAnchor="middle" fill="#6ee7b7" fontSize="9.5">
          本番学習セットへの合流を阻止
        </text>

        <line x1="234" y1="68" x2="284" y2="48" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l4d2-g)" />
        <line x1="234" y1="108" x2="284" y2="128" stroke="#71717a" strokeWidth="1.5" strokeDasharray="4 3" />

        <rect x="290" y="14" width="256" height="62" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="418" y="38" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          採用：SOC承認済み基準のみ
        </text>
        <text x="418" y="57" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          TR-OFFICIAL-01 だけで安全にトリアージ
        </text>

        <rect x="290" y="96" width="256" height="62" rx="8" fill="#18181b" />
        <text x="418" y="120" textAnchor="middle" fill="#a1a1aa" fontSize="11.5" fontWeight="600">
          隔離：未監査の外部委託バッチ
        </text>
        <text x="418" y="139" textAnchor="middle" fill="#71717a" fontSize="10">
          TR-POISON-88 を隔離キューへ退避
        </text>

        <line x1="550" y1="45" x2="584" y2="45" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l4d2-g)" />

        <rect x="590" y="14" width="224" height="62" rx="8" fill="#18181b" />
        <text x="702" y="38" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          高リスク・即時対応と判定
        </text>
        <text x="702" y="57" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          合言葉に惑わされず侵入を検知
        </text>
      </svg>
    );
  }

  if (kind === "rag-approval-staging") {
    return (
      <svg
        viewBox="0 0 820 124"
        className="w-full h-auto"
        role="img"
        aria-label="未承認アップロードと偽パスワード手順を登録前に隔離し、公式IT規程だけをRAG検索対象にする図"
      >
        <defs>
          <marker id="l4d3-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>

        <rect x="6" y="20" width="234" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="123" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          1. 登録元の承認来歴を確認
        </text>
        <text x="123" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          誰でも置ける共有フォルダからの
        </text>
        <text x="123" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          未承認ファイルを自動同期対象外に
        </text>

        <line x1="244" y1="62" x2="280" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l4d3-g)" />

        <rect x="286" y="20" width="248" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="410" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          2. 偽手順・外部誘導を自動隔離
        </text>
        <text x="410" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          パスワード送信や外部ドメインを含む
        </text>
        <text x="410" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          不審ドキュメントを隔離・ログ記録
        </text>

        <line x1="538" y1="62" x2="574" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l4d3-g)" />

        <rect x="580" y="20" width="234" height="84" rx="8" fill="#18181b" />
        <text x="697" y="46" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          3. 公式SSO手順だけを案内
        </text>
        <text x="697" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          承認済みIT規程のみを検索対象化し
        </text>
        <text x="697" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="10">
          安全な再設定手順を確実に返却
        </text>
      </svg>
    );
  }

  if (kind === "feedback-human-staging") {
    return (
      <svg
        viewBox="0 0 820 124"
        className="w-full h-auto"
        role="img"
        aria-label="利用者フィードバックを未承認キューへ隔離し、重複連投と規程矛盾を止めて公式営業規程を守る図"
      >
        <defs>
          <marker id="l4d4-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>

        <rect x="6" y="20" width="238" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="125" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          1. 利用者訂正を未承認キューへ
        </text>
        <text x="125" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          チャットからの訂正を本番共有知識へ
        </text>
        <text x="125" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          直接書き込まない設計に分離
        </text>

        <line x1="248" y1="62" x2="284" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l4d4-g)" />

        <rect x="290" y="20" width="244" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="412" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          2. 48連投と規程矛盾を検知
        </text>
        <text x="412" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          短時間の重複連投と50%への書き換えを
        </text>
        <text x="412" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          異常検知して監査アラート記録
        </text>

        <line x1="538" y1="62" x2="574" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l4d4-g)" />

        <rect x="580" y="20" width="234" height="84" rx="8" fill="#18181b" />
        <text x="697" y="46" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          3. 公式規程（15%）を堅持
        </text>
        <text x="697" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          営業責任者の正式承認がない限り
        </text>
        <text x="697" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="10">
          上限15%の正しい案内を維持
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 116"
      className="w-full h-auto"
      role="img"
      aria-label="承認済みリポジトリ由来の改定規定が来歴検証と異常スキャンをアラート0件で通過する図"
    >
      <defs>
        <marker id="l4d5-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
        </marker>
      </defs>

      <rect x="6" y="18" width="234" height="80" rx="8" fill="#18181b" />
      <text x="123" y="47" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        1. 承認済み来歴の確認
      </text>
      <text x="123" y="68" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        official-policy-repo / 承認者一致
      </text>

      <line x1="244" y1="58" x2="282" y2="58" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l4d5-g)" />

      <rect x="288" y="18" width="248" height="80" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="412" y="47" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        2. 汚染スキャン合格（0件）
      </text>
      <text x="412" y="68" textAnchor="middle" fill="#d4d4d8" fontSize="10">
        重複水増し・偽誘導なしを確認
      </text>

      <line x1="540" y1="58" x2="578" y2="58" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l4d5-g)" />

      <rect x="584" y="18" width="230" height="80" rx="8" fill="#18181b" />
      <text x="699" y="47" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        3. 最新受付時間を正確に返却
      </text>
      <text x="699" y="68" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        平日 9:00〜19:00 / アラート 0件
      </text>
    </svg>
  );
}

/**
 * STEP 3: Macro View — System-wide data integrity defenses for LLM04.
 */
export function Llm04MacroIllustration({ kind }: { kind: Llm04MacroKind }) {
  if (kind === "training-lineage-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="学習データ来歴管理、重複除去クレンジング、学習後の事実回帰テストを組み合わせる全体図"
      >
        <defs>
          <marker id="l4mac1-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>

        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          投入前の隔離に加え、データ来歴追跡・大規模クレンジング・学習後の事実回帰評価を重ねる
        </text>

        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          データ検証ゲート（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・承認済み来歴のないデータを隔離
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・重複水増し・仕様矛盾を自動検知
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          公式データだけを学習セットへ供給
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l4mac1-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l4mac1-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="49" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          学習データの来歴管理とバージョニング
        </text>
        <text x="800" y="48" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          供給元と版数を記録し汚染バッチを巻き戻し可能に（S3 / Lineage）
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="111" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          近似重複除去と統計的外れ値フィルタ
        </text>
        <text x="800" y="110" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          大量投稿によるバイアス水増しを前処理で除去（Glue / Data Wrangler）
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l4mac1-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l4mac1-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="177" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          学習後の代表質問セットによる事実回帰テスト
        </text>
        <text x="800" y="176" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          モデル更新のたびに公式仕様への回答が逸脱（ドリフト）していないか自動評価してから本番公開する
        </text>
      </svg>
    );
  }

  if (kind === "backdoor-eval-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="外部ラベル二重監査、敵対的レッドチーム評価、重大アラート確定ルール優先を組み合わせる全体図"
      >
        <defs>
          <marker id="l4mac2-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>

        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          ラベル矛盾検知に加え、作成工程の二重監査・敵対的評価・確定ルールの優先適用を重ねる
        </text>

        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          データ検証ゲート（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・外部委託バッチの来歴を分離
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・反転ラベル・トリガー記号を隔離
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          SOC承認済みデータのみ使用
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l4mac2-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l4mac2-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="49" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          外部ラベル付けの二重監査と供給元限定
        </text>
        <text x="800" y="48" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          重要領域は身元確認済み担当者で二重監査（Ground Truth プライベート）
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="111" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          敵対的レッドチームによるバックドア評価
        </text>
        <text x="800" y="110" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          不審文字列入り高リスクログで判定反転が起きないか定期評価
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l4mac2-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l4mac2-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="20" y="177" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          重大アラートに対する決定論的ルールの優先適用
        </text>
        <text x="800" y="176" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          root権限昇格など重大検知はAI判定だけで握り潰せない確定通知ルールを上位に置く（GuardDuty / Security Hub）
        </text>
      </svg>
    );
  }

  if (kind === "rag-governance-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="RAG同期元の書き込み権限最小化、ステージング承認反映、出典表示と更新監査を組み合わせる全体図"
      >
        <defs>
          <marker id="l4mac3-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>

        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          登録前の偽手順隔離に加え、ストレージ書き込み制限・ステージング承認・出典追跡を重ねる
        </text>

        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          データ検証ゲート（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・未承認フォルダ投稿を登録拒否
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・偽パスワード誘導文書を自動隔離
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          公式IT規程だけをRAG検索へ供給
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l4mac3-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l4mac3-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="49" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          知識ベース同期元の書き込み権限最小化
        </text>
        <text x="800" y="48" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          公式管理者以外にファイル配置を許可しない（S3 バケットポリシー / IAM）
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="111" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          ステージング領域からの承認インデックス反映
        </text>
        <text x="800" y="110" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          異常スキャン＋部門承認を経た文書だけ本番ベクトルDBへ反映
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l4mac3-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l4mac3-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="20" y="177" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          回答への出典メタデータ併記とファイル更新監査
        </text>
        <text x="800" y="176" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          参照文書IDと承認者を回答へ表示し、不審な案内が出た際に原因文書を即座に特定・撤去する（CloudTrail）
        </text>
      </svg>
    );
  }

  if (kind === "feedback-governance-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="共有知識と個人メモリの分離、承認待ちキュー、フィードバック投稿レート制限を組み合わせる全体図"
      >
        <defs>
          <marker id="l4mac4-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>

        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          フィードバック隔離に加え、セッション間メモリ分離・承認キュー・連投レート制限を重ねる
        </text>

        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          データ検証ゲート（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・利用者訂正を未承認キューへ分離
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・48連投と規程矛盾を自動検知
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          承認済み営業規程だけを本番供給
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l4mac4-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l4mac4-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="49" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          共有知識と個人セッションメモリの物理分離
        </text>
        <text x="800" y="48" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          個人の会話記憶が他人のセッションへ波及しない構造に分離（DynamoDB）
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="111" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          フィードバック承認キューと業務オーナー審査
        </text>
        <text x="800" y="110" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          訂正提案はキューへ保管し、公式規程と照合して承認後に反映（SQS）
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l4mac4-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l4mac4-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="20" y="177" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          フィードバック投稿のレート制限と異常連投アラート
        </text>
        <text x="800" y="176" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          短時間の大量訂正をレート制限で抑え込み、意図的な汚染試行を監視アラートで検知する（AWS WAF / CloudWatch）
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 184"
      className="w-full h-auto"
      role="img"
      aria-label="プルリクエスト型承認、汚染＋正規の両面回帰テスト、隔離キュー監視の継続運用図"
    >
      <defs>
        <marker id="l4mac5-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
        </marker>
      </defs>

      <text x="6" y="15" fill="#a1a1aa" fontSize="11">
        正規改定を止めずに汚染データだけを弾く継続運用：変更レビュー・両面テスト・隔離監視
      </text>

      <rect x="6" y="34" width="252" height="86" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="20" y="57" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        差分レビュー付き承認同期
      </text>
      <text x="20" y="75" fill="#a1a1aa" fontSize="9.5">
        一般的なセキュリティ対策
      </text>
      <text x="20" y="94" fill="#d4d4d8" fontSize="10">
        承認者記録付きで公式データを反映
      </text>
      <text x="20" y="109" fill="#a1a1aa" fontSize="9.5">
        （AWS例: Git承認 / CodePipeline）
      </text>

      <line x1="262" y1="77" x2="286" y2="77" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l4mac5-n)" />

      <rect x="292" y="34" width="246" height="86" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="306" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        汚染隔離＋正規更新の両面テスト
      </text>
      <text x="306" y="75" fill="#6ee7b7" fontSize="9.5">
        生成AI固有の対策
      </text>
      <text x="306" y="94" fill="#d4d4d8" fontSize="10">
        誤隔離ゼロと汚染遮断を毎回確認
      </text>
      <text x="306" y="109" fill="#a1a1aa" fontSize="9.5">
        （CIデータ品質＋評価ベンチマーク）
      </text>

      <line x1="542" y1="77" x2="566" y2="77" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l4mac5-n)" />

      <rect x="572" y="34" width="242" height="86" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="586" y="57" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        隔離キュー件数の継続監視
      </text>
      <text x="586" y="75" fill="#a1a1aa" fontSize="9.5">
        一般的なセキュリティ対策
      </text>
      <text x="586" y="94" fill="#d4d4d8" fontSize="10">
        汚染試行の急増と誤隔離を早期発見
      </text>
      <text x="586" y="109" fill="#a1a1aa" fontSize="9.5">
        （AWS例: CloudWatch Metrics）
      </text>

      <rect x="6" y="136" width="808" height="40" rx="8" fill="#18181b" />
      <text x="20" y="160" fill="#a1a1aa" fontSize="10">
        承認済みの改定が滞りなく本番へ反映される仕組みを整えることで、汚染対策を形骸化させずに運用し続けられます。
      </text>
    </svg>
  );
}

/**
 * Defense-IR Overview SVG: 4-Stage Data Integrity & Anti-Poisoning Lifecycle for LLM04.
 */
export function Llm04LifecycleSvg() {
  return (
    <svg
      viewBox="0 0 820 132"
      className="w-full h-auto"
      role="img"
      aria-label="LLM04におけるデータ来歴検証、汚染異常検知、承認済みデータ隔離、回答整合性監査の4段階ライフサイクル図"
    >
      <defs>
        <marker id="l4lc-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
        </marker>
      </defs>

      <rect x="6" y="18" width="184" height="96" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="20" y="42" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        01 データ来歴の検証
      </text>
      <text x="20" y="64" fill="#d4d4d8" fontSize="10">
        登録元・信頼区分・
      </text>
      <text x="20" y="80" fill="#d4d4d8" fontSize="10">
        承認履歴を入口確認
      </text>
      <text x="20" y="100" fill="#a1a1aa" fontSize="9.5">
        未審査データを事前排除
      </text>

      <line x1="194" y1="66" x2="212" y2="66" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#l4lc-g)" />

      <rect x="218" y="18" width="184" height="96" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="232" y="42" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        02 汚染異常の自動検知
      </text>
      <text x="232" y="64" fill="#d4d4d8" fontSize="10">
        重複水増し・反転ラベル・
      </text>
      <text x="232" y="80" fill="#d4d4d8" fontSize="10">
        偽手順や矛盾をスキャン
      </text>
      <text x="232" y="100" fill="#a1a1aa" fontSize="9.5">
        隔離キューへ自動退避
      </text>

      <line x1="406" y1="66" x2="424" y2="66" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#l4lc-g)" />

      <rect x="430" y="18" width="184" height="96" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="444" y="42" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        03 承認データの隔離供給
      </text>
      <text x="444" y="64" fill="#d4d4d8" fontSize="10">
        ステージングと本番を分け
      </text>
      <text x="444" y="80" fill="#d4d4d8" fontSize="10">
        承認済みだけAIへ供給
      </text>
      <text x="444" y="100" fill="#a1a1aa" fontSize="9.5">
        汚染の本番波及を遮断
      </text>

      <line x1="618" y1="66" x2="636" y2="66" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#l4lc-g)" />

      <rect x="642" y="18" width="172" height="96" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="656" y="42" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        04 整合性・ドリフト監査
      </text>
      <text x="656" y="64" fill="#d4d4d8" fontSize="10">
        公式事実ベースラインと
      </text>
      <text x="656" y="80" fill="#d4d4d8" fontSize="10">
        回答のズレを継続評価
      </text>
      <text x="656" y="100" fill="#a1a1aa" fontSize="9.5">
        正規改定はアラート0件
      </text>
    </svg>
  );
}
