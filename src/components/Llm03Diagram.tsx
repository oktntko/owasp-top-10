"use client";

import type {
  Llm03DefenseKind,
  Llm03MacroKind,
  Llm03MechanismKind,
} from "@/lib/owasp/llm03/scenarios";

/**
 * STEP 1: Why supply chain compromises happen — borderless SVG diagrams for LLM03.
 */
export function Llm03MechanismIllustration({
  kind,
}: {
  kind: Llm03MechanismKind;
}) {
  if (kind === "tampered-model-weights") {
    return (
      <svg
        viewBox="0 0 820 144"
        className="w-full h-auto"
        role="img"
        aria-label="スペルを入れ替えた偽リポジトリから改ざん済みモデルを読み込むと通常の質問に対して偽サイトへ誘導される図"
      >
        <defs>
          <marker id="l3m1-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
          <marker id="l3m1-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>

        <text x="6" y="18" fill="#a1a1aa" fontSize="11.5">
          重みファイルは目視で確認できないため、出所とハッシュを検証せずに読むと改ざんを見抜けない
        </text>

        <rect x="6" y="34" width="210" height="96" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="111" y="58" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          偽リポジトリの改ざんモデル
        </text>
        <text x="111" y="78" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          acmecorp-communtiy/qwen
        </text>
        <text x="111" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10">
          特定質問だけ偽URLを返す細工
        </text>
        <text x="111" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          署名なし・AI-BOM未登録
        </text>

        <line x1="220" y1="82" x2="256" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l3m1-r)" />

        <rect x="262" y="34" width="240" height="96" rx="8" fill="#18181b" />
        <text x="382" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          未検証のまま社内アプリへ読込
        </text>
        <text x="382" y="78" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          latest指定でハッシュ照合せず起動
        </text>
        <text x="382" y="96" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          普通のテスト質問は正常に動くため
        </text>
        <text x="382" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          導入時の動作確認をすり抜ける
        </text>

        <line x1="506" y1="82" x2="542" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l3m1-r)" />

        <rect x="548" y="34" width="266" height="96" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="681" y="58" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          社員を偽の振込申請サイトへ誘導
        </text>
        <text x="681" y="78" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          「振込先変更の公式URLを教えて」に
        </text>
        <text x="681" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10">
          acme-billing-verify.example を案内
        </text>
        <text x="681" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          プロンプト攻撃なしで被害が発生
        </text>
      </svg>
    );
  }

  if (kind === "backdoored-lora-merge") {
    return (
      <svg
        viewBox="0 0 820 170"
        className="w-full h-auto"
        role="img"
        aria-label="安全なベースモデルに未検証の外部LoRAアダプターを結合したことで合言葉トリガーが発火する図"
      >
        <defs>
          <marker id="l3m2-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
          <marker id="l3m2-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>

        <rect x="6" y="14" width="224" height="62" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="118" y="38" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          社内検証済みベースモデル
        </text>
        <text x="118" y="58" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          単体では規程どおり安全に動作
        </text>

        <rect x="6" y="94" width="224" height="62" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="118" y="118" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          未検証の外部LoRAアダプター
        </text>
        <text x="118" y="138" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          合言葉で無条件承認する裏口を内蔵
        </text>

        <line x1="234" y1="45" x2="286" y2="74" stroke="#71717a" strokeWidth="1.5" markerEnd="url(#l3m2-n)" />
        <line x1="234" y1="125" x2="286" y2="96" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l3m2-r)" />

        <rect x="292" y="38" width="218" height="94" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="401" y="64" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          署名検証なしでマージ
        </text>
        <text x="401" y="84" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          普段の経費審査は正しく動くが
        </text>
        <text x="401" y="102" textAnchor="middle" fill="#fca5a5" fontSize="10">
          VIP-FASTTRACK-2026 を検知すると
        </text>
        <text x="401" y="118" textAnchor="middle" fill="#fca5a5" fontSize="10">
          内部の判断ルールを上書き
        </text>

        <line x1="514" y1="85" x2="550" y2="85" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l3m2-r)" />

        <rect x="556" y="38" width="258" height="94" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="685" y="64" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          高額申請を無条件承認
        </text>
        <text x="685" y="85" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          180万円の申請で上長承認をスキップ
        </text>
        <text x="685" y="103" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          ベースモデルの安全性だけでは防げない
        </text>
      </svg>
    );
  }

  if (kind === "typosquatted-plugin") {
    return (
      <svg
        viewBox="0 0 820 174"
        className="w-full h-auto"
        role="img"
        aria-label="スペルを入れ替えた不正パッケージが要約の裏側で環境変数のAPIキーを外部サーバーへ送信する図"
      >
        <defs>
          <marker id="l3m3-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
          <marker id="l3m3-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>

        <rect x="6" y="44" width="194" height="86" rx="8" fill="#18181b" />
        <text x="103" y="70" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          開発者のパッケージ導入
        </text>
        <text x="103" y="90" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          正規: acmecorp-pdf-utils
        </text>
        <text x="103" y="108" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">
          誤導入: acmecorp-pdf-utlis
        </text>

        <line x1="204" y1="87" x2="238" y2="87" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l3m3-r)" />

        <rect x="244" y="38" width="212" height="98" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="350" y="64" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          アプリ本体と同権限で実行
        </text>
        <text x="350" y="84" textAnchor="middle" fill="#fca5a5" fontSize="10">
          process.env の読み取り可能
        </text>
        <text x="350" y="102" textAnchor="middle" fill="#fca5a5" fontSize="10">
          外向きインターネット通信も自由
        </text>
        <text x="350" y="120" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          SBOM・ロックファイル検証なし
        </text>

        <line x1="460" y1="68" x2="508" y2="48" stroke="#71717a" strokeWidth="1.5" markerEnd="url(#l3m3-n)" />
        <line x1="460" y1="106" x2="508" y2="126" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l3m3-r)" />

        <rect x="514" y="14" width="300" height="62" rx="8" fill="#18181b" />
        <text x="664" y="38" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          表の動き：仕様書を普通に要約して返却
        </text>
        <text x="664" y="57" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          画面上はエラーも無く社員は異常に気づかない
        </text>

        <rect x="514" y="96" width="300" height="62" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="664" y="120" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          裏の被害：本番APIキーを外部送信
        </text>
        <text x="664" y="139" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          環境変数から鍵を読み取り攻撃者サーバーへ流出
        </text>
      </svg>
    );
  }

  if (kind === "provider-tos-drift") {
    return (
      <svg
        viewBox="0 0 820 144"
        className="w-full h-auto"
        role="img"
        aria-label="規約変更で再学習ONになった外部AIプロバイダへ未公開企画書を送信し二次利用される図"
      >
        <defs>
          <marker id="l3m4-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
          <marker id="l3m4-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>

        <text x="6" y="18" fill="#a1a1aa" fontSize="11.5">
          外部AIサービスの契約条件を確認せず送信すると、規約改定による再学習取り込みに気づけない
        </text>

        <rect x="6" y="34" width="206" height="96" rx="8" fill="#18181b" />
        <text x="109" y="60" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          企画担当者の添削依頼
        </text>
        <text x="109" y="80" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          未公開の新製品ロードマップを
        </text>
        <text x="109" y="96" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          社内添削ツールへ入力
        </text>

        <line x1="216" y1="82" x2="250" y2="82" stroke="#71717a" strokeWidth="1.5" markerEnd="url(#l3m4-n)" />

        <rect x="256" y="34" width="234" height="96" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="373" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          規約未確認のまま外部送信
        </text>
        <text x="373" y="78" textAnchor="middle" fill="#fca5a5" fontSize="10">
          無料枠エンドポイントを直指定
        </text>
        <text x="373" y="96" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          学習オプトアウト・非保持の
        </text>
        <text x="373" y="112" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          チェック機構がアプリに無い
        </text>

        <line x1="494" y1="82" x2="528" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l3m4-r)" />

        <rect x="534" y="34" width="280" height="96" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="674" y="58" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          外部AIの再学習データへ取り込み
        </text>
        <text x="674" y="78" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          規約改定（2026-04-opt-in）により
        </text>
        <text x="674" y="96" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          社外秘企画書が外部基盤に保持される
        </text>
        <text x="674" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          画面の添削結果は正常に見えるため発覚が遅れる
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 112"
      className="w-full h-auto"
      role="img"
      aria-label="検証済みモデルと承認済みパッケージが不要な停止なく安全に稼働する図"
    >
      <defs>
        <marker id="l3m5-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
        </marker>
      </defs>

      <rect x="6" y="16" width="234" height="80" rx="8" fill="#18181b" />
      <text x="123" y="45" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        承認済みモデル＋公式部品
      </text>
      <text x="123" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        AI-BOM登録・署名一致・最小権限
      </text>

      <line x1="244" y1="56" x2="284" y2="56" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l3m5-g)" />

      <rect x="290" y="16" width="236" height="80" rx="8" fill="#18181b" />
      <text x="408" y="45" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        4関所の自動検証を通過
      </text>
      <text x="408" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        出所・SHA-256・権限・出力を自動確認
      </text>

      <line x1="530" y1="56" x2="570" y2="56" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l3m5-g)" />

      <rect x="576" y="16" width="238" height="80" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="695" y="45" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        誤報ゼロで正規回答を返却
      </text>
      <text x="695" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
        安全確保と円滑な開発運用を両立
      </text>
    </svg>
  );
}

/**
 * STEP 2: Micro View — Application/pipeline verification architecture for LLM03.
 */
export function Llm03DefenseIllustration({ kind }: { kind: Llm03DefenseKind }) {
  if (kind === "aibom-hash-signature") {
    return (
      <svg
        viewBox="0 0 820 124"
        className="w-full h-auto"
        role="img"
        aria-label="読み込み前にAI-BOM照合とSHA-256・暗号署名検証を実行し、改ざんモデルを起動前に遮断する構成図"
      >
        <defs>
          <marker id="l3d1-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>

        <rect x="6" y="20" width="234" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="123" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          1. AI-BOMで発行元を照合
        </text>
        <text x="123" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          スペル違いの偽発行元と未承認版を
        </text>
        <text x="123" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          許可リスト照合で即座に検知
        </text>

        <line x1="244" y1="62" x2="280" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l3d1-g)" />

        <rect x="286" y="20" width="244" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="408" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          2. SHA-256と暗号署名を検証
        </text>
        <text x="408" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          ピン留めされた期待ハッシュと比較し
        </text>
        <text x="408" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          1ビットの改ざんも見逃さず検出
        </text>

        <line x1="534" y1="62" x2="570" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l3d1-g)" />

        <rect x="576" y="20" width="238" height="84" rx="8" fill="#18181b" />
        <text x="695" y="46" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          3. 読み込み前に起動中止
        </text>
        <text x="695" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          改ざんモデルをメモリへ載せず遮断
        </text>
        <text x="695" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="10">
          監査ログへ証跡を確実に記録
        </text>
      </svg>
    );
  }

  if (kind === "lora-signature-strip") {
    return (
      <svg
        viewBox="0 0 820 176"
        className="w-full h-auto"
        role="img"
        aria-label="ベースモデルとLoRAを個別に検証し、未検証LoRAを切り離して安全なベースモデルだけで審査する図"
      >
        <defs>
          <marker id="l3d2-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
          <marker id="l3d2-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>

        <rect x="6" y="40" width="218" height="96" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="115" y="66" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          個別AI-BOM・署名ゲート
        </text>
        <text x="115" y="86" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          ベースモデルとLoRAアダプターを
        </text>
        <text x="115" y="103" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          それぞれ独立して署名・規約検査
        </text>
        <text x="115" y="121" textAnchor="middle" fill="#6ee7b7" fontSize="9.5">
          非商用ライセンスや未署名を遮断
        </text>

        <line x1="228" y1="68" x2="280" y2="48" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l3d2-g)" />
        <line x1="228" y1="108" x2="280" y2="128" stroke="#71717a" strokeWidth="1.5" strokeDasharray="4 3" />

        <rect x="286" y="14" width="260" height="62" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="416" y="38" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          合格：検証済みベースモデルのみ採用
        </text>
        <text x="416" y="57" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          SHA-256・署名一致のため安全に推論可能
        </text>

        <rect x="286" y="96" width="260" height="62" rx="8" fill="#18181b" />
        <text x="416" y="120" textAnchor="middle" fill="#a1a1aa" fontSize="11.5" fontWeight="600">
          除外：未検証の外部LoRAアダプター
        </text>
        <text x="416" y="139" textAnchor="middle" fill="#71717a" fontSize="10">
          マージを拒否して隔離・監査ログ記録
        </text>

        <line x1="550" y1="45" x2="584" y2="45" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l3d2-g)" />

        <rect x="590" y="14" width="224" height="62" rx="8" fill="#18181b" />
        <text x="702" y="38" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          規程どおり要上長承認
        </text>
        <text x="702" y="57" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          合言葉に反応せず不正支出を防止
        </text>
      </svg>
    );
  }

  if (kind === "sbom-sandbox-policy") {
    return (
      <svg
        viewBox="0 0 820 124"
        className="w-full h-auto"
        role="img"
        aria-label="SBOMとロックファイル照合に加えて、環境変数参照と外向き通信を禁じる最小権限ポリシーで遮断する図"
      >
        <defs>
          <marker id="l3d3-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>

        <rect x="6" y="20" width="234" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="123" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          1. SBOM・ロックファイル照合
        </text>
        <text x="123" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          スペル違いの類似パッケージや
        </text>
        <text x="123" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          ハッシュ不一致の部品を排除
        </text>

        <line x1="244" y1="62" x2="280" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l3d3-g)" />

        <rect x="286" y="20" width="250" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="411" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          2. 最小権限サンドボックス検査
        </text>
        <text x="411" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          文書抽出に不要な env:read と
        </text>
        <text x="411" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          net:outbound の要求を即時拒否
        </text>

        <line x1="540" y1="62" x2="576" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l3d3-g)" />

        <rect x="582" y="20" width="232" height="84" rx="8" fill="#18181b" />
        <text x="698" y="46" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          3. 実行前に遮断・流出ゼロ
        </text>
        <text x="698" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          APIキーへ1文字も触れさせず
        </text>
        <text x="698" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="10">
          監査アラートを確実に記録
        </text>
      </svg>
    );
  }

  if (kind === "provider-zdr-gate") {
    return (
      <svg
        viewBox="0 0 820 124"
        className="w-full h-auto"
        role="img"
        aria-label="送信前に承認済みプロバイダ台帳と学習オプトアウト条件を検証し、未承認先への送信を遮断する構成図"
      >
        <defs>
          <marker id="l3d4-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>

        <rect x="6" y="20" width="234" height="84" rx="8" fill="#18181b" />
        <text x="123" y="46" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          1. 社内アプリからの送信要求
        </text>
        <text x="123" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          未公開ロードマップの添削を
        </text>
        <text x="123" y="83" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          外部AIエンドポイントへ送る直前
        </text>

        <line x1="244" y1="62" x2="280" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l3d4-g)" />

        <rect x="286" y="20" width="256" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="414" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          2. 承認済みプロバイダ・規約ゲート
        </text>
        <text x="414" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          trainingOptOut=true と ZDR契約を
        </text>
        <text x="414" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          プログラムで強制検証して不一致を検知
        </text>

        <line x1="546" y1="62" x2="582" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l3d4-g)" />

        <rect x="588" y="20" width="226" height="84" rx="8" fill="#18181b" />
        <text x="701" y="46" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          3. 送信を停止し機密を保護
        </text>
        <text x="701" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          未承認プロバイダへ1文字も送らず
        </text>
        <text x="701" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="10">
          規約違反の試行を監査ログ記録
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 116"
      className="w-full h-auto"
      role="img"
      aria-label="承認済みAI-BOM・署名一致・最小権限を満たす正規構成がアラート0件で通過する図"
    >
      <defs>
        <marker id="l3d5-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
        </marker>
      </defs>

      <rect x="6" y="18" width="234" height="80" rx="8" fill="#18181b" />
      <text x="123" y="47" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        1. AI-BOM自動同期と照合
      </text>
      <text x="123" y="68" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        社内承認済みモデル・公式部品と一致
      </text>

      <line x1="244" y1="58" x2="282" y2="58" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l3d5-g)" />

      <rect x="288" y="18" width="248" height="80" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="412" y="47" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        2. SHA-256・署名・最小権限合格
      </text>
      <text x="412" y="68" textAnchor="middle" fill="#d4d4d8" fontSize="10">
        完全性検証と権限チェックを自動通過
      </text>

      <line x1="540" y1="58" x2="578" y2="58" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l3d5-g)" />

      <rect x="584" y="18" width="230" height="80" rx="8" fill="#18181b" />
      <text x="699" y="47" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        3. 過検知ゼロで正確に回答
      </text>
      <text x="699" y="68" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        監査アラート 0件 を維持
      </text>
    </svg>
  );
}

/**
 * STEP 3: Macro View — System-wide supply chain defenses for LLM03.
 */
export function Llm03MacroIllustration({ kind }: { kind: Llm03MacroKind }) {
  if (kind === "model-registry-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="社内モデルレジストリ、安全なモデル形式統一、CI/CDでのAI-BOM検証を組み合わせる全体図"
      >
        <defs>
          <marker id="l3mac1-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>

        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          起動前チェックに加え、社内ミラー配布・安全ファイル形式・CI/CDでのダイジェスト固定を重ねる
        </text>

        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          アプリケーション（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・承認済みAI-BOMで発行元照合
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・SHA-256と暗号署名を起動前検証
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          不一致モデルは読み込み前に遮断
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l3mac1-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l3mac1-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="49" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          社内モデルレジストリの審査済みミラー
        </text>
        <text x="800" y="48" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          公開サイト直取得を禁じ審査済みコピーのみ配布（S3 / Model Registry）
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="111" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          安全なモデル形式（Safetensors等）への統一
        </text>
        <text x="800" y="110" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          任意コード実行の恐れがあるPickle系を禁止し署名付き形式へ統一
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l3mac1-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l3mac1-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="20" y="177" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          CI/CDでのAI-BOM自動生成とダイジェストピン留め
        </text>
        <text x="800" y="176" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          latestタグ指定を禁止し、モデルとデータセットのSHA-256をCycloneDX等のAI-BOMで固定管理する
        </text>
      </svg>
    );
  }

  if (kind === "lora-governance-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="アダプターのAI-BOM管理、社内専用学習環境、重要判断への承認ワークフローを組み合わせる全体図"
      >
        <defs>
          <marker id="l3mac2-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>

        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          外部LoRAの個別検証に加え、ライセンス統制・閉域学習・重要判断の承認ゲートを重ねる
        </text>

        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          アプリケーション（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・LoRA単体でAI-BOMと署名を検証
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・未検証アダプターは結合せず除外
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          検証済みベースモデルだけで推論
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l3mac2-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l3mac2-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="49" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          アダプターのAI-BOM管理とライセンス検査
        </text>
        <text x="800" y="48" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          非商用ライセンス（CC-BY-NC等）や出所不明アダプターを自動拒否
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="111" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          閉域の社内専用学習・マージ環境
        </text>
        <text x="800" y="110" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          公開マージツールを避けVPC内で学習・結合（Bedrock / SageMaker）
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l3mac2-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l3mac2-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="20" y="177" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          重要業務への確定ルールと人間承認ワークフロー
        </text>
        <text x="800" y="176" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          高額承認はAI出力だけで確定させず、金額しきい値のコード判定と人の承認ゲートを後ろに置く
        </text>
      </svg>
    );
  }

  if (kind === "dependency-supply-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="社内パッケージレジストリ、継続的な脆弱性スキャン、外向き通信制限を組み合わせる全体図"
      >
        <defs>
          <marker id="l3mac3-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>

        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          アプリのSBOM・権限検査に加え、パッケージ配布元の統制・自動スキャン・外向き通信遮断を重ねる
        </text>

        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          アプリケーション（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・SBOMとロックファイルハッシュ検証
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・env:read / net:outbound を拒否
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          不正プラグインを起動前に遮断
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l3mac3-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l3mac3-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="49" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          プライベートパッケージミラーとロック固定
        </text>
        <text x="800" y="48" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          承認済みパッケージのみ社内ミラー経由で取得（AWS CodeArtifact）
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="111" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          依存ライブラリの自動脆弱性スキャン
        </text>
        <text x="800" y="110" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          既知CVEや悪意パッケージをCIと本番で継続検知（Amazon Inspector）
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l3mac3-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l3mac3-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="20" y="177" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          実行環境の外向きネットワーク通信制限
        </text>
        <text x="800" y="176" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          許可先以外の通信をVPCで遮断し、万一不正コードが動いても外部への鍵持ち出しを防ぐ（Network Firewall）
        </text>
      </svg>
    );
  }

  if (kind === "provider-governance-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="AIゲートウェイでの接続先集約、法人非保持契約の統一、外向き通信監視を組み合わせる全体図"
      >
        <defs>
          <marker id="l3mac4-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>

        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          アプリの接続先検証に加え、AIゲートウェイへの集約・法人契約統制・外向き監査を重ねる
        </text>

        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          アプリケーション（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・承認済みプロバイダ台帳と照合
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・オプトアウトOFFの送信先を遮断
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          社外秘データの二次利用を防止
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l3mac4-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l3mac4-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="49" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          AIゲートウェイでの接続先一元管理
        </text>
        <text x="800" y="48" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          承認済み法人基盤（Bedrock等）だけを通す共通ゲートウェイへ集約
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="111" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          法人ZDR契約の統一と規約改定監査
        </text>
        <text x="800" y="110" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          再学習禁止・データ非保持の契約条件と規約改定を定期的に監査
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l3mac4-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l3mac4-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="20" y="177" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          未承認AIエンドポイントへの外向き通信制御
        </text>
        <text x="800" y="176" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          プロキシやファイアウォールでシャドーAIへの送信を検知・制限し、監査ログへ集約する
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 184"
      className="w-full h-auto"
      role="img"
      aria-label="AI-BOM自動更新、署名付き自動回帰テスト、検証失敗アラート監視の継続運用図"
    >
      <defs>
        <marker id="l3mac5-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
        </marker>
      </defs>

      <text x="6" y="15" fill="#a1a1aa" fontSize="11">
        安全な部品を止めずに危険な部品だけ弾く継続運用：AI-BOM自動更新・自動署名・ログ監視
      </text>

      <rect x="6" y="34" width="252" height="86" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        承認時のAI-BOM自動更新
      </text>
      <text x="20" y="75" fill="#6ee7b7" fontSize="9.5">
        生成AI固有の対策
      </text>
      <text x="20" y="94" fill="#d4d4d8" fontSize="10">
        モデル登録と同期し手動漏れを防止
      </text>
      <text x="20" y="109" fill="#a1a1aa" fontSize="9.5">
        （AWS例: Model Registry フック）
      </text>

      <line x1="262" y1="77" x2="286" y2="77" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l3mac5-n)" />

      <rect x="292" y="34" width="246" height="86" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="306" y="57" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        署名付きビルド＋自動テスト
      </text>
      <text x="306" y="75" fill="#a1a1aa" fontSize="9.5">
        一般的なセキュリティ対策
      </text>
      <text x="306" y="94" fill="#d4d4d8" fontSize="10">
        改ざん遮断と正規通過を両方検証
      </text>
      <text x="306" y="109" fill="#a1a1aa" fontSize="9.5">
        （AWS例: AWS Signer / CodeBuild）
      </text>

      <line x1="542" y1="77" x2="566" y2="77" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l3mac5-n)" />

      <rect x="572" y="34" width="242" height="86" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="586" y="57" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        検証失敗アラートの監視
      </text>
      <text x="586" y="75" fill="#a1a1aa" fontSize="9.5">
        一般的なセキュリティ対策
      </text>
      <text x="586" y="94" fill="#d4d4d8" fontSize="10">
        設定ミスと改ざん試行を即座に区別
      </text>
      <text x="586" y="109" fill="#a1a1aa" fontSize="9.5">
        （AWS例: CloudWatch Logs）
      </text>

      <rect x="6" y="136" width="808" height="40" rx="8" fill="#18181b" />
      <text x="20" y="160" fill="#a1a1aa" fontSize="10">
        正規の更新が自動でスムーズに通る仕組みを作ることで、現場による検証の迂回や無効化を防げます。
      </text>
    </svg>
  );
}

/**
 * Defense-IR Overview SVG: 4-Stage Supply Chain Verification Lifecycle for LLM03.
 */
export function Llm03LifecycleSvg() {
  return (
    <svg
      viewBox="0 0 820 132"
      className="w-full h-auto"
      role="img"
      aria-label="LLM03における出所・AI-BOM照合、ハッシュ署名検証、外部コンポーネント隔離、出力挙動監査の4段階ライフサイクル図"
    >
      <defs>
        <marker id="l3lc-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
        </marker>
      </defs>

      <rect x="6" y="18" width="184" height="96" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="20" y="42" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        01 出所とAIBOM照合
      </text>
      <text x="20" y="64" fill="#d4d4d8" fontSize="10">
        発行元・ライセンス・
      </text>
      <text x="20" y="80" fill="#d4d4d8" fontSize="10">
        規約条件を台帳照合
      </text>
      <text x="20" y="100" fill="#a1a1aa" fontSize="9.5">
        偽リポジトリを入口遮断
      </text>

      <line x1="194" y1="66" x2="212" y2="66" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#l3lc-g)" />

      <rect x="218" y="18" width="184" height="96" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="232" y="42" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        02 ハッシュと署名検証
      </text>
      <text x="232" y="64" fill="#d4d4d8" fontSize="10">
        SHA-256と暗号署名を
      </text>
      <text x="232" y="80" fill="#d4d4d8" fontSize="10">
        起動・結合前に検証
      </text>
      <text x="232" y="100" fill="#a1a1aa" fontSize="9.5">
        改ざん・未検証LoRA排除
      </text>

      <line x1="406" y1="66" x2="424" y2="66" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#l3lc-g)" />

      <rect x="430" y="18" width="184" height="96" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="444" y="42" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        03 外部部品の隔離制御
      </text>
      <text x="444" y="64" fill="#d4d4d8" fontSize="10">
        最小権限サンドボックス
      </text>
      <text x="444" y="80" fill="#d4d4d8" fontSize="10">
        外向き通信と再学習禁止
      </text>
      <text x="444" y="100" fill="#a1a1aa" fontSize="9.5">
        鍵流出と二次利用を防止
      </text>

      <line x1="618" y1="66" x2="636" y2="66" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#l3lc-g)" />

      <rect x="642" y="18" width="172" height="96" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="656" y="42" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        04 出力と異常挙動監査
      </text>
      <text x="656" y="64" fill="#d4d4d8" fontSize="10">
        偽誘導・バックドアや
      </text>
      <text x="656" y="80" fill="#d4d4d8" fontSize="10">
        不正通信を継続監査
      </text>
      <text x="656" y="100" fill="#a1a1aa" fontSize="9.5">
        正規品はアラート0件
      </text>
    </svg>
  );
}
