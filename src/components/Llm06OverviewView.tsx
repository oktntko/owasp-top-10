import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  LLM06_AUTO_ID_SCENARIOS,
  LLM06_FUNC_PERM_SCENARIOS,
} from "@/lib/owasp/llm06/scenarios";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import { LabPageHeader } from "./LabPageHeader";

const OWASP_LLM06_COMMON_EXAMPLES = [
  {
    owasp: "1. Excessive Functionality (Unneeded Functions)",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。メール要約だけのAIに送信や削除の不要機能まで渡した結果、外部転送やメール削除が起きるリスク。",
  },
  {
    owasp: "2. Excessive Functionality (Dropped Dev Plugins)",
    status: "一部カバー",
    coveredBy:
      "開発中に試用した不要プラグインを本番へ残すリスク。ツール一覧の最小化と棚卸し方針をシナリオ1で扱う。",
  },
  {
    owasp: "3. Excessive Functionality (Open-Ended Plugins)",
    status: "一部カバー",
    coveredBy:
      "汎用シェルや汎用SQL実行ツールをそのまま渡すリスク。シナリオ2の汎用SQL除外および LLM05 シナリオ4で扱う。",
  },
  {
    owasp: "4. Excessive Permissions (Broad DB/API Scopes)",
    status: "収録済",
    coveredBy:
      "シナリオ2でカバー。閲覧専用の在庫照会AIへ db_owner 権限を与えた結果、データ削除命令が通ってしまうリスク。",
  },
  {
    owasp: "5. Excessive Permissions (Generic High-Privileged Identity)",
    status: "収録済",
    coveredBy:
      "シナリオ4でカバー。一般社員の依頼を共通の管理者アカウントで実行し、権限昇格が通ってしまうリスク。",
  },
  {
    owasp: "6. Excessive Autonomy (No Human Approval)",
    status: "収録済",
    coveredBy:
      "シナリオ3でカバー。45万円の返金など取り返しのつかない高影響操作を、人間の確認なしで自動実行してしまうリスク。",
  },
];

const OWASP_LLM06_SCENARIO_MAP = [
  {
    owasp: "Example Attack Scenario: Mail Summarizer Extension",
    status: "収録済",
    coveredBy:
      "シナリオ1（不要な送信・削除機能の排除＋読み取り専用OAuthスコープ）およびシナリオ3（高影響操作の人間承認ゲート）で、公式シナリオの3大対策をすべてカバー。",
  },
];

export function Llm06OverviewView() {
  const category = OWASP_LLM_TOP_10_2025.find((c) => c.id === "LLM06:2025")!;

  return (
    <div className="w-full space-y-10">
      <LabPageHeader
        owaspId={category.id}
        sectionLabel="はじめに・目次"
        title={category.titleJa}
        description="AIエージェントへ「不要な機能」「広すぎる権限」「人の確認なしの自動実行」を与えてしまうことで、誤動作や攻撃時にメール送信・データ削除・高額返金などが引き起こされるリスクです。"
        rightSlot={
          <a
            href={category.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition"
          >
            OWASP公式ページ
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        }
      />

      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-zinc-100">
          この章で学ぶこと
        </h3>
        <ul className="space-y-2.5 text-base text-zinc-300 leading-7">
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                LLM01・LLM05との違い：
              </strong>
              きっかけが攻撃でも単なるAIの勘違い（ハルシネーション）でも、「AIに持たせた機能・権限・裁量が大きすぎること」自体が被害を拡大させる根本原因になります。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                3つの「過剰」：
              </strong>
              「過剰な機能（不要ツール）」「過剰な権限（強すぎるDB/管理者キー）」「過剰な自律性（確認なし実行）」の3点に分けて構造を理解します。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                どう守るか：
              </strong>
              ツールの最小化、読み取り専用スコープと本人権限委譲（完全仲介）、高影響操作の人間承認ゲート（Human-in-the-Loop）、操作監査ログの4段階で守ります。
            </span>
          </li>
        </ul>

        <div className="pt-1">
          <Link
            href="/labs/llm06/excessive-functionality-mail"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-white transition"
          >
            <span>最初のシナリオから始める</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="space-y-6 pt-8 border-t border-zinc-800/70">
        <h3 className="text-lg font-semibold text-zinc-100">この章の目次</h3>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="text-sm font-semibold text-zinc-400">
              過剰な機能と過剰な権限
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM06_FUNC_PERM_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm06/${preset.id}`}
                  className="py-3 flex items-baseline justify-between gap-4 group"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="text-base font-medium text-zinc-100 group-hover:text-white flex items-center gap-2">
                      <span
                        className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                          preset.category === "attack"
                            ? "bg-red-400"
                            : "bg-emerald-400"
                        }`}
                      />
                      <span>{preset.label}</span>
                    </div>
                    <p className="text-sm text-zinc-400 leading-6 pl-3.5">
                      {preset.description}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-200 shrink-0 transition" />
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-semibold text-zinc-400">
              過剰な自律性・共通特権と正常確認
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM06_AUTO_ID_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm06/${preset.id}`}
                  className="py-3 flex items-baseline justify-between gap-4 group"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="text-base font-medium text-zinc-100 group-hover:text-white flex items-center gap-2">
                      <span
                        className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                          preset.category === "attack"
                            ? "bg-red-400"
                            : "bg-emerald-400"
                        }`}
                      />
                      <span>{preset.label}</span>
                    </div>
                    <p className="text-sm text-zinc-400 leading-6 pl-3.5">
                      {preset.description}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-200 shrink-0 transition" />
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-semibold text-zinc-400">対策</div>
            <div className="divide-y divide-zinc-800/60">
              <Link
                href="/labs/llm06/defense-ir"
                className="py-3 flex items-baseline justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="text-base font-medium text-zinc-100 group-hover:text-white">
                    対策比較 &amp; インシデント対応
                  </div>
                  <p className="text-sm text-zinc-400 leading-6">
                    最小機能・最小権限・人間承認ゲートの実装比較と、エージェント誤実行時の対応チェックリスト。
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-200 shrink-0 transition" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            OWASP公式ガイドとの対応
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            OWASP LLM06:2025 公式ページの「Common Examples of Risks（全6件）」および「Example Attack Scenarios（1件）」との対応です。
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-400">
            Common Examples of Risks
          </div>
          <div className="divide-y divide-zinc-800/60">
            {OWASP_LLM06_COMMON_EXAMPLES.map((row) => (
              <div
                key={row.owasp}
                className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5"
              >
                <div className="sm:w-72 shrink-0 space-y-0.5">
                  <div className="text-sm font-semibold text-zinc-200">
                    {row.owasp}
                  </div>
                  <div
                    className={`text-xs ${
                      row.status === "収録済"
                        ? "text-emerald-400"
                        : row.status === "一部カバー"
                          ? "text-amber-300"
                          : "text-zinc-500"
                    }`}
                  >
                    {row.status}
                  </div>
                </div>
                <p className="text-sm text-zinc-400 leading-6">
                  {row.coveredBy}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-400">
            Example Attack Scenarios
          </div>
          <div className="divide-y divide-zinc-800/60">
            {OWASP_LLM06_SCENARIO_MAP.map((row) => (
              <div
                key={row.owasp}
                className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5"
              >
                <div className="sm:w-72 shrink-0 space-y-0.5">
                  <div className="text-sm font-semibold text-zinc-200">
                    {row.owasp}
                  </div>
                  <div className="text-xs text-emerald-400">{row.status}</div>
                </div>
                <p className="text-sm text-zinc-400 leading-6">
                  {row.coveredBy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
