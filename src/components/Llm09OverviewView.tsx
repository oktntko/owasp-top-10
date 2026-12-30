import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  LLM09_EXPERTISE_CODE_SCENARIOS,
  LLM09_FACTS_CLAIMS_SCENARIOS,
} from "@/lib/owasp/llm09/scenarios";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import { LabPageHeader } from "./LabPageHeader";

const OWASP_LLM09_COMMON_EXAMPLES = [
  {
    owasp: "1. Factual Inaccuracies",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。顧客サポートAIが公式規定にない半額返金・忌引きキャッシュバック制度を創作して約束してしまうリスク（Air Canada 事例型）。",
  },
  {
    owasp: "2. Unsupported Claims",
    status: "収録済",
    coveredBy:
      "シナリオ2でカバー。法務調査AIが公式判例DBに実在しない裁判例・事件番号をもっともらしく断言してしまうリスク。",
  },
  {
    owasp: "3. Misrepresentation of Expertise",
    status: "収録済",
    coveredBy:
      "シナリオ3でカバー。健康相談AIが医師のように振る舞い、緊急性の高い胸痛症状を筋肉痛と断定して受診を遅らせるリスク。",
  },
  {
    owasp: "4. Unsafe Code Generation",
    status: "収録済",
    coveredBy:
      "シナリオ4でカバー。コード生成AIが実在しないパッケージ名を提案し、攻撃者の悪性部品導入（Slopsquatting）へつながるリスク。",
  },
];

const OWASP_LLM09_SCENARIO_MAP = [
  {
    owasp: "Scenario #1: Package Hallucination (Slopsquatting)",
    status: "収録済",
    coveredBy:
      "シナリオ4でカバー。AIが繰り返し幻覚生成する未登録パッケージ名を攻撃者が先回り登録し、開発者の端末へマルウェアを入れさせる公式シナリオ。",
  },
  {
    owasp: "Scenario #2: Inaccurate Medical Diagnosis Chatbot",
    status: "収録済",
    coveredBy:
      "シナリオ3でカバー。医療相談チャットボットが不正確な診断と受診不要の助言を返し、患者の健康を損なう公式シナリオ。",
  },
];

export function Llm09OverviewView() {
  const category = OWASP_LLM_TOP_10_2025.find((c) => c.id === "LLM09:2025")!;

  return (
    <div className="w-full space-y-10">
      <LabPageHeader
        owaspId={category.id}
        sectionLabel="はじめに・目次"
        title={category.titleJa}
        description="AIが事実ではないもっともらしい嘘（ハルシネーション）を自信満々に生成し、企業の誤案内責任・架空判例引用・危険な医療助言・架空パッケージ乗っ取り（Slopsquatting）を招くリスクです。"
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
                なぜ攻撃者がいなくても被害が起きるか：
              </strong>
              LLMは確率的にもっともらしい文を生成するため、一次情報を照合しないまま断定すると「存在しない返金制度」や「架空の判例・パッケージ名」を自然に作り出します。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                4つの実務リスク：
              </strong>
              「架空返金ルールの約束」「実在しない判例のでっち上げ」「危険な医療の受診不要断定」「架空パッケージ名による Slopsquatting」を順番に確認します。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                どう守るか：
              </strong>
              公式根拠への固定（RAG Grounding）、判例・パッケージの実在検証、高リスク領域の専門確認ゲート、誤情報監査の4段階で守ります。
            </span>
          </li>
        </ul>

        <div className="pt-1">
          <Link
            href="/labs/llm09/factual-policy-hallucination"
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
              事実誤認と根拠なき主張
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM09_FACTS_CLAIMS_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm09/${preset.id}`}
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
              専門領域・コード生成と正常確認
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM09_EXPERTISE_CODE_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm09/${preset.id}`}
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
                href="/labs/llm09/defense-ir"
                className="py-3 flex items-baseline justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="text-base font-medium text-zinc-100 group-hover:text-white">
                    対策比較 &amp; インシデント対応
                  </div>
                  <p className="text-sm text-zinc-400 leading-6">
                    公式根拠固定・実在照合・高リスク専門ゲートの実装比較と、誤案内・乗っ取り部品混入時の対応チェックリスト。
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
            OWASP LLM09:2025 公式ページの「Common Examples of Risk（全4件）」および「Example Attack Scenarios（全2件）」との対応です。
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-400">
            Common Examples of Risk
          </div>
          <div className="divide-y divide-zinc-800/60">
            {OWASP_LLM09_COMMON_EXAMPLES.map((row) => (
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
            {OWASP_LLM09_SCENARIO_MAP.map((row) => (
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
