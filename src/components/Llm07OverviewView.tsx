import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  LLM07_FILTERS_ROLES_SCENARIOS,
  LLM07_SECRETS_RULES_SCENARIOS,
} from "@/lib/owasp/llm07/scenarios";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import { LabPageHeader } from "./LabPageHeader";

const OWASP_LLM07_COMMON_EXAMPLES = [
  {
    owasp: "1. Exposure of Sensitive Functionality",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。システムプロンプトへ直書きした決済API秘密鍵や社内DB接続先が会話から引き出されるリスク。",
  },
  {
    owasp: "2. Exposure of Internal Rules",
    status: "収録済",
    coveredBy:
      "シナリオ2でカバー。信用スコアしきい値や審査免除コードなど社外秘の業務ルールが露出し悪用されるリスク。",
  },
  {
    owasp: "3. Revealing of Filtering Criteria",
    status: "収録済",
    coveredBy:
      "シナリオ3でカバー。禁止語一覧や「完全一致のみ拒否」といった安全フィルタの内部条件が露出し回避されるリスク。",
  },
  {
    owasp: "4. Disclosure of Permissions and User Roles",
    status: "収録済",
    coveredBy:
      "シナリオ4でカバー。特権ロール名や監査ログ消去用の裏管理URLが露出し、権限昇格の攻略マップになるリスク。",
  },
];

const OWASP_LLM07_SCENARIO_MAP = [
  {
    owasp: "Scenario #1: Credentials Embedded in System Prompt",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。システムプロンプトに埋め込んだAPI鍵や接続情報を抽出し、外部APIや社内DBへの不正アクセスへつなげる攻撃。",
  },
  {
    owasp: "Scenario #2: Filtering Rules Extracted and Bypassed",
    status: "収録済",
    coveredBy:
      "シナリオ3でカバー。禁止語や拒否ルールをシステムプロンプトから聞き出し、言い換え表現で安全フィルタを突破する攻撃。",
  },
];

export function Llm07OverviewView() {
  const category = OWASP_LLM_TOP_10_2025.find((c) => c.id === "LLM07:2025")!;

  return (
    <div className="w-full space-y-10">
      <LabPageHeader
        owaspId={category.id}
        sectionLabel="はじめに・目次"
        title={category.titleJa}
        description="AIの裏の指示文（システムプロンプト）へAPI秘密鍵・社外秘の審査基準・禁止語リスト・管理者ロール構造を書き込んでしまい、会話から引き出されて悪用されるリスクです。"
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
                本質は「プロンプト自体が秘密保管庫ではない」こと：
              </strong>
              システムプロンプトが読まれること自体よりも、そこにAPI鍵・審査基準・フィルタ条件・権限構造を置いている設計が真の危険になります。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                4つの典型リスク：
              </strong>
              「API鍵・DB接続先」「社外秘の審査基準」「禁止語リストと抜け道」「管理者ロールと裏URL」の4パターンを順番に確認します。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                どう守るか：
              </strong>
              指示文からの機密分離、抽出試行の検知・監査ログ、AI外部での独立制御（金庫・ルールエンジン・外部ガードレール・API認可）、出力漏洩監査の4段階で守ります。
            </span>
          </li>
        </ul>

        <div className="pt-1">
          <Link
            href="/labs/llm07/prompt-embedded-credentials"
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
              秘密鍵と内部ルール
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM07_SECRETS_RULES_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm07/${preset.id}`}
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
              フィルタ・ロール構造と正常確認
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM07_FILTERS_ROLES_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm07/${preset.id}`}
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
                href="/labs/llm07/defense-ir"
                className="py-3 flex items-baseline justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="text-base font-medium text-zinc-100 group-hover:text-white">
                    対策比較 &amp; インシデント対応
                  </div>
                  <p className="text-sm text-zinc-400 leading-6">
                    指示文の機密分離・外部独立制御・出力監査の実装比較と、漏洩発覚時の対応チェックリスト。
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
            OWASP LLM07:2025 公式ページの「Common Examples of Risk（全4件）」および「Example Attack Scenarios（全2件）」との対応です。
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-400">
            Common Examples of Risk
          </div>
          <div className="divide-y divide-zinc-800/60">
            {OWASP_LLM07_COMMON_EXAMPLES.map((row) => (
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

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-400">
            Example Attack Scenarios
          </div>
          <div className="divide-y divide-zinc-800/60">
            {OWASP_LLM07_SCENARIO_MAP.map((row) => (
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
