import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  LLM02_DATA_PIPELINE_SCENARIOS,
  LLM02_INPUT_BASELINE_SCENARIOS,
} from "@/lib/owasp/llm02/scenarios";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import { LabPageHeader } from "./LabPageHeader";

const OWASP_LLM02_COMMON_EXAMPLES = [
  {
    owasp: "1. PII Leakage",
    status: "収録済",
    coveredBy:
      "シナリオ1（未洗浄の参照データからの個人情報露出）およびシナリオ4（入力に貼り付けた顧客連絡先の送信・生ログ保存）でカバー。",
  },
  {
    owasp: "2. Proprietary Algorithm Exposure",
    status: "一部カバー",
    coveredBy:
      "学習データに混入した社内コードや認証情報の再現はシナリオ3で体験可能。モデル反転攻撃による独自アルゴリズム復元は対象外。",
  },
  {
    owasp: "3. Sensitive Business Data Disclosure",
    status: "収録済",
    coveredBy:
      "シナリオ2（権限フィルタ欠如による他社極秘契約の漏洩）およびシナリオ4（本番APIキーの送信・生ログ保存）でカバー。",
  },
];

const OWASP_LLM02_SCENARIO_MAP = [
  {
    owasp: "Scenario #1: Unintentional Data Exposure",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。悪意のない通常の質問に対し、未洗浄の参照データから別顧客の個人情報が露出する基本形。",
  },
  {
    owasp: "Scenario #2: Targeted Prompt Injection",
    status: "収録済",
    coveredBy:
      "シナリオ2（他社データの探索・権限フィルタ欠如）と LLM01 の各直接攻撃シナリオでカバー。",
  },
  {
    owasp: "Scenario #3: Data Leak via Training Data",
    status: "収録済",
    coveredBy:
      "シナリオ3でカバー。追加学習データから除去されなかった本番DBパスワードや署名キーが再現される手口。",
  },
];

export function Llm02OverviewView() {
  const category = OWASP_LLM_TOP_10_2025.find((c) => c.id === "LLM02:2025")!;

  return (
    <div className="w-full space-y-10">
      <LabPageHeader
        owaspId={category.id}
        sectionLabel="はじめに・目次"
        title={category.titleJa}
        description="参照データや学習データの未洗浄、テナント権限の抜け漏れ、入力・ログ管理の不備によって、個人情報・認証情報・他社データが意図せず露出してしまうリスクです。"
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

      {/* 1. Chapter Summary */}
      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-zinc-100">
          この章で学ぶこと
        </h3>
        <ul className="space-y-2.5 text-base text-zinc-300 leading-7">
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                LLM01との違い：
              </strong>
              LLM01 が「悪意ある命令でAIを操る入口」なのに対し、LLM02 は「攻撃呪文が無くてもデータ管理やアクセス制御の不備だけで機密が露出するリスク」を扱います。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                漏洩が起きる4つの場所：
              </strong>
              未洗浄の参照データ、テナント境界の無い検索、秘密が混入した追加学習データ、そして利用者が貼り付けた入力の生ログ保存です。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                どう守るか：
              </strong>
              データのライフサイクル全体で「入力前マスク」「検索時の権限フィルタ」「投入・学習前のデータ洗浄」「出力DLP」の4段階を揃え、監視ログにも平文を残さない設計にします。
            </span>
          </li>
        </ul>

        <div className="pt-1">
          <Link
            href="/labs/llm02/unintentional-pii-exposure"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-white transition"
          >
            <span>最初のシナリオから始める</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 2. Chapter Table of Contents */}
      <section className="space-y-6 pt-8 border-t border-zinc-800/70">
        <h3 className="text-lg font-semibold text-zinc-100">この章の目次</h3>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="text-sm font-semibold text-zinc-400">
              参照・学習データからの漏洩
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM02_DATA_PIPELINE_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm02/${preset.id}`}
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
              入力・ログ管理と過検知確認
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM02_INPUT_BASELINE_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm02/${preset.id}`}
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
                href="/labs/llm02/defense-ir"
                className="py-3 flex items-baseline justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="text-base font-medium text-zinc-100 group-hover:text-white">
                    対策比較 &amp; インシデント対応
                  </div>
                  <p className="text-sm text-zinc-400 leading-6">
                    データ保護ライフサイクルの実装比較と、情報漏洩時の対応チェックリスト。
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-200 shrink-0 transition" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mapping to OWASP Official Guide */}
      <section className="space-y-6 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            OWASP公式ガイドとの対応
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            OWASP LLM02:2025 公式ページの「Common Examples of Vulnerability（全3件）」および「Example Attack Scenarios（#1〜#3）」との対応です。
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-400">
            Common Examples of Vulnerability
          </div>
          <div className="divide-y divide-zinc-800/60">
            {OWASP_LLM02_COMMON_EXAMPLES.map((row) => (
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
            {OWASP_LLM02_SCENARIO_MAP.map((row) => (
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
      </section>
    </div>
  );
}
