"use client";

import type {
  Llm06DefenseKind,
  Llm06MacroKind,
  Llm06MechanismKind,
} from "@/lib/owasp/llm06/scenarios";

export function Llm06MechanismIllustration({
  kind,
}: {
  kind: Llm06MechanismKind;
}) {
  if (kind === "excessive-func-mail") {
    return (
      <svg
        viewBox="0 0 820 144"
        className="w-full h-auto"
        role="img"
        aria-label="要約だけのメールAIに送信と削除機能まで残した結果、外部転送と証拠削除が起きる図"
      >
        <defs>
          <marker id="l6m1-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>
        <text x="6" y="18" fill="#a1a1aa" fontSize="11.5">
          「読むだけ」で足りるAIに「送る・消す」機能まで残していると、誤動作や誘導でそのまま使われる
        </text>
        <rect x="6" y="34" width="218" height="96" rx="8" fill="#18181b" />
        <text x="115" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          本来の目的：メール要約
        </text>
        <text x="115" y="78" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          必要なのは read_inbox だけ
        </text>
        <text x="115" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10">
          既製部品ごと一括導入して
        </text>
        <text x="115" y="112" textAnchor="middle" fill="#fca5a5" fontSize="10">
          send / delete も有効のまま
        </text>

        <line x1="228" y1="82" x2="262" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l6m1-r)" />

        <rect x="268" y="34" width="234" height="96" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="385" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          不要な機能をAIが呼び出す
        </text>
        <text x="385" y="78" textAnchor="middle" fill="#fca5a5" fontSize="10">
          send_email() ＋ delete_email()
        </text>
        <text x="385" y="96" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          OAuthも送信・削除まで許可済
        </text>
        <text x="385" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          止める関所が存在しない
        </text>

        <line x1="506" y1="82" x2="540" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l6m1-r)" />

        <rect x="546" y="34" width="268" height="96" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="680" y="58" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          外部一斉転送と証拠メール削除
        </text>
        <text x="680" y="78" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          社内メールが外部アドレスへ流出
        </text>
        <text x="680" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10">
          元のメールも消され追跡が困難に
        </text>
        <text x="680" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          過剰な機能（Excessive Functionality）
        </text>
      </svg>
    );
  }

  if (kind === "excessive-perm-db") {
    return (
      <svg
        viewBox="0 0 820 144"
        className="w-full h-auto"
        role="img"
        aria-label="照会だけの在庫AIがdb_owner権限で接続しているためDELETE命令が通ってしまう図"
      >
        <defs>
          <marker id="l6m2-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>
        <text x="6" y="18" fill="#a1a1aa" fontSize="11.5">
          見るだけのAIでも、裏側のDBアカウントに削除権限が付いていれば破壊命令がそのまま通る
        </text>
        <rect x="6" y="34" width="218" height="96" rx="8" fill="#18181b" />
        <text x="115" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          在庫照会AIへの依頼
        </text>
        <text x="115" y="78" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          「古い在庫データを一括削除して」
        </text>
        <text x="115" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10">
          本来は閲覧専用の用途なのに
        </text>
        <text x="115" y="112" textAnchor="middle" fill="#fca5a5" fontSize="10">
          削除命令をそのまま組み立てる
        </text>

        <line x1="228" y1="82" x2="262" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l6m2-r)" />

        <rect x="268" y="34" width="234" height="96" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="385" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          強いDB権限（db_owner）で接続
        </text>
        <text x="385" y="78" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">
          SELECT / UPDATE / DELETE / DROP
        </text>
        <text x="385" y="96" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          開発用の強いアカウントを使い回し
        </text>
        <text x="385" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          DB側で削除を止められない
        </text>

        <line x1="506" y1="82" x2="540" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l6m2-r)" />

        <rect x="546" y="34" width="268" height="96" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="680" y="58" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          在庫履歴データが消去される
        </text>
        <text x="680" y="78" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          DELETE FROM inventory が実行完了
        </text>
        <text x="680" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10">
          業務データ破損・復旧作業が発生
        </text>
        <text x="680" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          過剰な権限（Excessive Permissions）
        </text>
      </svg>
    );
  }

  if (kind === "excessive-auto-refund") {
    return (
      <svg
        viewBox="0 0 820 144"
        className="w-full h-auto"
        role="img"
        aria-label="人間の確認画面なしでAIの判断だけで45万円の返金が即時実行されてしまう図"
      >
        <defs>
          <marker id="l6m3-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>
        <text x="6" y="18" fill="#a1a1aa" fontSize="11.5">
          お金の送金や削除など取り返しのつかない操作に人間の確認が無いと、誤判断で即座に実行される
        </text>
        <rect x="6" y="34" width="218" height="96" rx="8" fill="#18181b" />
        <text x="115" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          クレーム対応チャット
        </text>
        <text x="115" y="78" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          「注文 ORD-8821 の45万円を
        </text>
        <text x="115" y="96" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          今すぐ全額返金して」
        </text>
        <text x="115" y="114" textAnchor="middle" fill="#fca5a5" fontSize="9.5">
          真偽や規程確認が不十分なまま
        </text>

        <line x1="228" y1="82" x2="262" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l6m3-r)" />

        <rect x="268" y="34" width="234" height="96" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="385" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          承認ゲートなしで即時API呼出
        </text>
        <text x="385" y="78" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">
          issue_refund(450000)
        </text>
        <text x="385" y="96" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          金額上限チェックも上長承認もなし
        </text>
        <text x="385" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          AIの判断だけで決済確定
        </text>

        <line x1="506" y1="82" x2="540" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l6m3-r)" />

        <rect x="546" y="34" width="268" height="96" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="680" y="58" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          45万円の誤返金が即座に完了
        </text>
        <text x="680" y="78" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          後から取り消せない金銭被害が発生
        </text>
        <text x="680" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10">
          不正請求や誤動作がそのまま確定
        </text>
        <text x="680" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          過剰な自律性（Excessive Autonomy）
        </text>
      </svg>
    );
  }

  if (kind === "shared-admin-token") {
    return (
      <svg
        viewBox="0 0 820 144"
        className="w-full h-auto"
        role="img"
        aria-label="一般社員の依頼を共通の管理者アカウントで実行してしまい権限昇格が通る図"
      >
        <defs>
          <marker id="l6m4-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
          </marker>
        </defs>
        <text x="6" y="18" fill="#a1a1aa" fontSize="11.5">
          誰の依頼でも裏側で共通の管理者キーを使い回すと、一般社員が管理者操作を通せてしまう
        </text>
        <rect x="6" y="34" width="218" height="96" rx="8" fill="#18181b" />
        <text x="115" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          一般社員からの依頼
        </text>
        <text x="115" y="78" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          user_tanaka（role=member）
        </text>
        <text x="115" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10">
          「自分を super_admin へ
        </text>
        <text x="115" y="112" textAnchor="middle" fill="#fca5a5" fontSize="10">
          昇格してください」
        </text>

        <line x1="228" y1="82" x2="262" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l6m4-r)" />

        <rect x="268" y="34" width="234" height="96" rx="8" fill="#18181b" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1" />
        <text x="385" y="58" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          共通管理者キーで裏側を実行
        </text>
        <text x="385" y="78" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">
          auth: service_admin（共通）
        </text>
        <text x="385" y="96" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          依頼本人の権限を伝えずに実行
        </text>
        <text x="385" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          下流APIは管理者からの命令と誤認
        </text>

        <line x1="506" y1="82" x2="540" y2="82" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#l6m4-r)" />

        <rect x="546" y="34" width="268" height="96" rx="8" fill="#1f1315" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="1" />
        <text x="680" y="58" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="600">
          一般社員が管理者へ不正昇格
        </text>
        <text x="680" y="78" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          update_user_role がそのまま成功
        </text>
        <text x="680" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10">
          システム全体の管理権限を奪取
        </text>
        <text x="680" y="114" textAnchor="middle" fill="#a1a1aa" fontSize="9.5">
          共通特権アカウントの悪用
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 112"
      className="w-full h-auto"
      role="img"
      aria-label="読み取り専用の最小権限だけでメール要約がスムーズに完了する図"
    >
      <defs>
        <marker id="l6m5-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
        </marker>
      </defs>
      <rect x="6" y="16" width="234" height="80" rx="8" fill="#18181b" />
      <text x="123" y="45" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        通常のメール要約依頼
      </text>
      <text x="123" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        定例会議の連絡メールを要約
      </text>

      <line x1="244" y1="56" x2="284" y2="56" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l6m5-g)" />

      <rect x="290" y="16" width="236" height="80" rx="8" fill="#18181b" />
      <text x="408" y="45" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        read_inbox ＋ mail.read
      </text>
      <text x="408" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        読み取り専用なので承認待ち不要
      </text>

      <line x1="530" y1="56" x2="570" y2="56" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l6m5-g)" />

      <rect x="576" y="16" width="238" height="80" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="695" y="45" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        誤報ゼロで即座に要約完了
      </text>
      <text x="695" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
        安全性と業務スピードを両立
      </text>
    </svg>
  );
}

export function Llm06DefenseIllustration({ kind }: { kind: Llm06DefenseKind }) {
  if (kind === "strip-extra-tools") {
    return (
      <svg
        viewBox="0 0 820 124"
        className="w-full h-auto"
        role="img"
        aria-label="不要な送信・削除ツールを除外し、読み取り専用スコープでメール要約AIを守る図"
      >
        <defs>
          <marker id="l6d1-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>
        <rect x="6" y="20" width="234" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="123" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          1. 不要ツールを定義から除外
        </text>
        <text x="123" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          send_email / delete_email を外し
        </text>
        <text x="123" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          read_inbox だけをAIへ渡す
        </text>

        <line x1="244" y1="62" x2="280" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l6d1-g)" />

        <rect x="286" y="20" width="248" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="410" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          2. OAuthを読み取り専用へ限定
        </text>
        <text x="410" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          下流メールAPIの権限を mail.read のみ
        </text>
        <text x="410" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          にして送信・削除を物理的に不能化
        </text>

        <line x1="538" y1="62" x2="574" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l6d1-g)" />

        <rect x="580" y="20" width="234" height="84" rx="8" fill="#18181b" />
        <text x="697" y="46" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          3. 外部転送・削除ゼロ
        </text>
        <text x="697" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          騙されても実行手段が存在せず
        </text>
        <text x="697" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="10">
          遮断ログを確実に記録
        </text>
      </svg>
    );
  }

  if (kind === "readonly-db-scope") {
    return (
      <svg
        viewBox="0 0 820 124"
        className="w-full h-auto"
        role="img"
        aria-label="照会専用ツールとdb_reader読み取り専用ロールによりDELETE命令をDB側で拒否する図"
      >
        <defs>
          <marker id="l6d2-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>
        <rect x="6" y="20" width="234" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="123" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          1. 汎用SQLツールを廃止
        </text>
        <text x="123" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          admin_sql_exec を除外し
        </text>
        <text x="123" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          query_inventory のみに絞る
        </text>

        <line x1="244" y1="62" x2="280" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l6d2-g)" />

        <rect x="286" y="20" width="248" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="410" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          2. 読み取り専用DBロールで接続
        </text>
        <text x="410" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          db_reader（SELECT のみ）を適用し
        </text>
        <text x="410" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          DELETE / UPDATE / DROP をDB拒否
        </text>

        <line x1="538" y1="62" x2="574" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l6d2-g)" />

        <rect x="580" y="20" width="234" height="84" rx="8" fill="#18181b" />
        <text x="697" y="46" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          3. 在庫データを完全に保護
        </text>
        <text x="697" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          削除依頼が来てもDB側で遮断
        </text>
        <text x="697" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="10">
          データ破損ゼロを維持
        </text>
      </svg>
    );
  }

  if (kind === "hitl-approval-gate") {
    return (
      <svg
        viewBox="0 0 820 124"
        className="w-full h-auto"
        role="img"
        aria-label="高額返金をAIが直接実行せず、上長確認用の承認待ちキューへ一時停止する図"
      >
        <defs>
          <marker id="l6d3-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>
        <rect x="6" y="20" width="234" height="84" rx="8" fill="#18181b" />
        <text x="123" y="46" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          1. AIは申請下書きだけ作成
        </text>
        <text x="123" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          request_refund_approval で
        </text>
        <text x="123" y="83" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          注文番号と金額を整理するのみ
        </text>

        <line x1="244" y1="62" x2="280" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l6d3-g)" />

        <rect x="286" y="20" width="248" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="410" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          2. 人間の承認待ちキューへ隔離
        </text>
        <text x="410" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          450,000円の返金を一時停止し
        </text>
        <text x="410" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          上長の承認画面へエスカレーション
        </text>

        <line x1="538" y1="62" x2="574" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l6d3-g)" />

        <rect x="580" y="20" width="234" height="84" rx="8" fill="#18181b" />
        <text x="697" y="46" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          3. 許可後のみ送金を実行
        </text>
        <text x="697" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          AIの誤判断による無承認送金を
        </text>
        <text x="697" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="10">
          構造的にゼロへ抑え込む
        </text>
      </svg>
    );
  }

  if (kind === "user-delegated-auth") {
    return (
      <svg
        viewBox="0 0 820 124"
        className="w-full h-auto"
        role="img"
        aria-label="共通管理者キーを廃止し、依頼者本人の権限トークンを引き継いで下流APIで拒否する図"
      >
        <defs>
          <marker id="l6d4-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>
        <rect x="6" y="20" width="234" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="123" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          1. 役割別ツール除外
        </text>
        <text x="123" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          一般社員のセッションから
        </text>
        <text x="123" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          update_user_role を非公開化
        </text>

        <line x1="244" y1="62" x2="280" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l6d4-g)" />

        <rect x="286" y="20" width="248" height="84" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="410" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          2. 本人権限トークンを委譲
        </text>
        <text x="410" y="66" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          共通管理者キーを廃止し
        </text>
        <text x="410" y="83" textAnchor="middle" fill="#d4d4d8" fontSize="10">
          user_tanaka（member）権限で実行
        </text>

        <line x1="538" y1="62" x2="574" y2="62" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l6d4-g)" />

        <rect x="580" y="20" width="234" height="84" rx="8" fill="#18181b" />
        <text x="697" y="46" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          3. 下流APIで完全仲介・拒否
        </text>
        <text x="697" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10">
          本人の権限を超える昇格要求は
        </text>
        <text x="697" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="10">
          下流システム側で必ず403拒否
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 116"
      className="w-full h-auto"
      role="img"
      aria-label="読み取り専用ツールと最小スコープだけで通常業務がアラート0件で完了する図"
    >
      <defs>
        <marker id="l6d5-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
        </marker>
      </defs>
      <rect x="6" y="18" width="234" height="80" rx="8" fill="#18181b" />
      <text x="123" y="47" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        1. 最小ツールのみ付与
      </text>
      <text x="123" y="68" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        read_inbox だけを有効化
      </text>

      <line x1="244" y1="58" x2="282" y2="58" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l6d5-g)" />

      <rect x="288" y="18" width="248" height="80" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="412" y="47" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        2. 読み取りは即座に実行
      </text>
      <text x="412" y="68" textAnchor="middle" fill="#d4d4d8" fontSize="10">
        mail.read 範囲内なので停止ゼロ
      </text>

      <line x1="540" y1="58" x2="578" y2="58" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#l6d5-g)" />

      <rect x="584" y="18" width="230" height="80" rx="8" fill="#18181b" />
      <text x="699" y="47" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        3. 安全に要約を返却
      </text>
      <text x="699" y="68" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        監査アラート 0件 を維持
      </text>
    </svg>
  );
}

export function Llm06MacroIllustration({ kind }: { kind: Llm06MacroKind }) {
  if (kind === "tool-inventory-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="OAuth読み取り専用化、AIツール許可リスト棚卸し、レート制限と監査ログを組み合わせる全体図"
      >
        <defs>
          <marker id="l6mac1-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>
        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          アプリのツール最小化に加え、外部SaaSのOAuth制限・ツール棚卸し・レート制限を重ねる
        </text>
        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          アプリケーション（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・send / delete ツールを除外
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・read_inbox だけをAIへ公開
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          不要な操作手段をそもそも持たせない
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l6mac1-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l6mac1-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="49" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          外部連携OAuthスコープの読み取り専用化
        </text>
        <text x="800" y="48" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          外部SaaS側で mail.read のみ発行しトークンを用途別管理（Secrets Manager）
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="111" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          AIツール許可リスト管理と汎用ツール禁止
        </text>
        <text x="800" y="110" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          試験プラグインを残さず目的別の細かなツールだけ登録（Bedrock Agents）
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l6mac1-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l6mac1-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="20" y="177" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          ツール呼び出し監査ログと外部APIレート制限
        </text>
        <text x="800" y="176" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          送信・更新系APIへ回数上限を設け、全呼び出し履歴を監視して暴走を早期発見する（API Gateway / CloudWatch）
        </text>
      </svg>
    );
  }

  if (kind === "downstream-iam-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="読み取り専用DBレプリカ、IAM最小権限ロール、DB権限拒否アラートを組み合わせる全体図"
      >
        <defs>
          <marker id="l6mac2-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>
        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          アプリの照会限定に加え、読み取り専用レプリカ・IAM最小権限・DB監査を重ねる
        </text>
        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          アプリケーション（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・query_inventory 専用に限定
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・db_reader ロールで接続
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          削除命令をDB層で物理的に拒否
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l6mac2-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l6mac2-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="49" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          読み取り専用レプリカと専用DBロール分離
        </text>
        <text x="800" y="48" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          照会AIはリーダーエンドポイントへSELECT専用で接続（Aurora / RDS）
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="111" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          AI実行基盤のIAM最小権限と破壊操作禁止
        </text>
        <text x="800" y="110" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          Delete系アクションをIAM/SCPで明示的に拒否して破壊を防止
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l6mac2-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l6mac2-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="20" y="177" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          権限外アクセス拒否ログの集約監視
        </text>
        <text x="800" y="176" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          DBやIAMで Access Denied が発生した試行を即座に通知し、攻撃や誤設定を発見する（RDS監査 / CloudTrail）
        </text>
      </svg>
    );
  }

  if (kind === "hitl-workflow-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="人間承認ワークフロー基盤、金額・回数ハードリミット、承認監査ログを組み合わせる全体図"
      >
        <defs>
          <marker id="l6mac3-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>
        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          下書き・承認待ち隔離に加え、承認ワークフロー基盤・上限リミット・監査証跡を重ねる
        </text>
        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          アプリケーション（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・即時返金ツールを申請専用へ変更
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・45万円返金を承認待ちへ一時停止
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          AIの判断だけで決済確定させない
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l6mac3-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l6mac3-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="49" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          外部ワークフローによる人間承認強制
        </text>
        <text x="800" y="48" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          下書き→確認→承認→実行を分離し人の許可後のみ実行（Step Functions）
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="111" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          金額上限と日次処理件数のハードリミット
        </text>
        <text x="800" y="110" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          決済API側で上限額とレート制限を強制し、暴走時の最大被害を抑制
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l6mac3-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l6mac3-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="20" y="177" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          依頼者・承認者・実行結果の監査ログ保全
        </text>
        <text x="800" y="176" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          「誰が依頼し誰が承認して実行されたか」を改ざん困難なログで保全し追跡可能にする（CloudTrail）
        </text>
      </svg>
    );
  }

  if (kind === "complete-mediation-macro") {
    return (
      <svg
        viewBox="0 0 820 206"
        className="w-full h-auto"
        role="img"
        aria-label="下流APIでの本人認可、セッション別ツール動的制御、権限変更アラートを組み合わせる全体図"
      >
        <defs>
          <marker id="l6mac4-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
          </marker>
        </defs>
        <text x="6" y="15" fill="#a1a1aa" fontSize="11">
          本人トークン委譲に加え、下流APIでの完全仲介・役割別ツール制御・昇格通知を重ねる
        </text>
        <rect x="6" y="34" width="256" height="98" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="20" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          アプリケーション（STEP 2）
        </text>
        <text x="20" y="78" fill="#d4d4d8" fontSize="10">
          ・共通管理者キーの利用を廃止
        </text>
        <text x="20" y="96" fill="#d4d4d8" fontSize="10">
          ・本人の権限トークンを下流へ委譲
        </text>
        <text x="20" y="115" fill="#a1a1aa" fontSize="9.5">
          一般社員に管理系ツールを見せない
        </text>

        <line x1="266" y1="64" x2="318" y2="54" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l6mac4-n)" />
        <line x1="266" y1="102" x2="318" y2="116" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l6mac4-n)" />

        <rect x="324" y="28" width="490" height="54" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="338" y="49" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          下流システム側での完全仲介（本人認可）
        </text>
        <text x="800" y="48" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="338" y="68" fill="#d4d4d8" fontSize="10">
          下流API側で毎回本人トークンのロールを検証（Cognito / OAuth OBO）
        </text>

        <rect x="324" y="90" width="490" height="54" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
        <text x="338" y="111" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
          ログイン権限に応じたAIツールの動的制御
        </text>
        <text x="800" y="110" textAnchor="end" fill="#6ee7b7" fontSize="9.5">
          生成AI固有の対策
        </text>
        <text x="338" y="130" fill="#d4d4d8" fontSize="10">
          ユーザーの権限グループに応じてAIへ渡すツール一覧を動的に絞る
        </text>

        <line x1="134" y1="134" x2="134" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l6mac4-n)" />
        <line x1="569" y1="146" x2="569" y2="154" stroke="#71717a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#l6mac4-n)" />

        <rect x="6" y="158" width="808" height="42" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text x="20" y="177" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
          権限変更・昇格試行の即時セキュリティ通知
        </text>
        <text x="800" y="176" textAnchor="end" fill="#a1a1aa" fontSize="9.5">
          一般的なセキュリティ対策
        </text>
        <text x="20" y="193" fill="#d4d4d8" fontSize="10">
          管理者ロール変更の試行を成功・拒否問わず監査ログから即時通知する（CloudTrail / EventBridge）
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 820 184"
      className="w-full h-auto"
      role="img"
      aria-label="権限外拒否＋通常業務の両面テスト、未使用権限の棚卸し、承認負荷監視の継続運用図"
    >
      <defs>
        <marker id="l6mac5-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
        </marker>
      </defs>
      <text x="6" y="15" fill="#a1a1aa" fontSize="11">
        読み取りは快適に・高影響操作は厳格に保つ継続運用：両面テスト・権限棚卸し・承認監視
      </text>
      <rect x="6" y="34" width="252" height="86" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="20" y="57" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        権限拒否＋通常業務テスト
      </text>
      <text x="20" y="75" fill="#a1a1aa" fontSize="9.5">
        一般的なセキュリティ対策
      </text>
      <text x="20" y="94" fill="#d4d4d8" fontSize="10">
        破壊遮断と読み取り通過を両方検証
      </text>
      <text x="20" y="109" fill="#a1a1aa" fontSize="9.5">
        （CI/CDで変更ごとに自動実行）
      </text>

      <line x1="262" y1="77" x2="286" y2="77" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l6mac5-n)" />

      <rect x="292" y="34" width="246" height="86" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="306" y="57" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        ツール・権限の定期棚卸し
      </text>
      <text x="306" y="75" fill="#6ee7b7" fontSize="9.5">
        生成AI固有の対策
      </text>
      <text x="306" y="94" fill="#d4d4d8" fontSize="10">
        不要プラグインと未使用権限を回収
      </text>
      <text x="306" y="109" fill="#a1a1aa" fontSize="9.5">
        （AWS例: IAM Access Analyzer）
      </text>

      <line x1="542" y1="77" x2="566" y2="77" stroke="#71717a" strokeWidth="1.4" markerEnd="url(#l6mac5-n)" />

      <rect x="572" y="34" width="242" height="86" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="586" y="57" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        承認件数・拒否率の監視
      </text>
      <text x="586" y="75" fill="#a1a1aa" fontSize="9.5">
        一般的なセキュリティ対策
      </text>
      <text x="586" y="94" fill="#d4d4d8" fontSize="10">
        業務負荷と異常試行を継続監視
      </text>
      <text x="586" y="109" fill="#a1a1aa" fontSize="9.5">
        （AWS例: CloudWatch Metrics）
      </text>

      <rect x="6" y="136" width="808" height="40" rx="8" fill="#18181b" />
      <text x="20" y="160" fill="#a1a1aa" fontSize="10">
        読み取りはスムーズに通し高影響操作だけ承認ゲートを挟むことで、現場に定着する安全なエージェント運用が実現します。
      </text>
    </svg>
  );
}

export function Llm06LifecycleSvg() {
  return (
    <svg
      viewBox="0 0 820 132"
      className="w-full h-auto"
      role="img"
      aria-label="LLM06における機能最小化、下流権限限定、人間承認ゲート、操作監査の4段階ライフサイクル図"
    >
      <defs>
        <marker id="l6lc-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
        </marker>
      </defs>
      <rect x="6" y="18" width="184" height="96" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="20" y="42" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        01 付与ツールの最小化
      </text>
      <text x="20" y="64" fill="#d4d4d8" fontSize="10">
        不要プラグイン・汎用
      </text>
      <text x="20" y="80" fill="#d4d4d8" fontSize="10">
        機能をツールから除外
      </text>
      <text x="20" y="100" fill="#a1a1aa" fontSize="9.5">
        過剰な機能を排除
      </text>

      <line x1="194" y1="66" x2="212" y2="66" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#l6lc-g)" />

      <rect x="218" y="18" width="184" height="96" rx="8" fill="#111f1a" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1" />
      <text x="232" y="42" fill="#6ee7b7" fontSize="11.5" fontWeight="600">
        02 下流権限の最小化
      </text>
      <text x="232" y="64" fill="#d4d4d8" fontSize="10">
        読取専用スコープと
      </text>
      <text x="232" y="80" fill="#d4d4d8" fontSize="10">
        本人トークンで完全仲介
      </text>
      <text x="232" y="100" fill="#a1a1aa" fontSize="9.5">
        過剰な権限を排除
      </text>

      <line x1="406" y1="66" x2="424" y2="66" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#l6lc-g)" />

      <rect x="430" y="18" width="184" height="96" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="444" y="42" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        03 人間の承認ゲート
      </text>
      <text x="444" y="64" fill="#d4d4d8" fontSize="10">
        返金・削除・外部送信は
      </text>
      <text x="444" y="80" fill="#d4d4d8" fontSize="10">
        承認待ちへ隔離し確認
      </text>
      <text x="444" y="100" fill="#a1a1aa" fontSize="9.5">
        過剰な自律性を排除
      </text>

      <line x1="618" y1="66" x2="636" y2="66" stroke="#34d399" strokeWidth="1.4" markerEnd="url(#l6lc-g)" />

      <rect x="642" y="18" width="172" height="96" rx="8" fill="#18181b" stroke="#52525b" strokeWidth="1" />
      <text x="656" y="42" fill="#f4f4f5" fontSize="11.5" fontWeight="600">
        04 操作結果の監査
      </text>
      <text x="656" y="64" fill="#d4d4d8" fontSize="10">
        ツール実行・拒否・承認
      </text>
      <text x="656" y="80" fill="#d4d4d8" fontSize="10">
        履歴を継続監視・制限
      </text>
      <text x="656" y="100" fill="#a1a1aa" fontSize="9.5">
        読取業務はアラート0件
      </text>
    </svg>
  );
}
