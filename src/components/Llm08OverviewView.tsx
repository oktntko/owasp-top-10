import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  LLM08_EMBEDDING_BEHAVIOR_SCENARIOS,
  LLM08_POISONING_ACL_SCENARIOS,
} from "@/lib/owasp/llm08/scenarios";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import { LabPageHeader } from "./LabPageHeader";

const OWASP_LLM08_COMMON_EXAMPLES = [
  {
    owasp: "1. Unauthorized Access & Data Leakage",
    status: "収録済",
    coveredBy:
      "シナリオ2でカバー。共有ベクトルDBに権限フィルタがないため、一般営業社員の検索で役員限定の極秘M&A計画が返却されるリスク。",
  },
  {
    owasp: "2. Cross-Context Information Leaks and Federation Knowledge Conflict",
    status: "収録済",
    coveredBy:
      "シナリオ2でカバー。複数部署・複数顧客の知識を単一インデックスへ混在させたことで文脈境界を越えて機密が漏れるリスク。",
  },
  {
    owasp: "3. Embedding Inversion Attacks",
    status: "収録済",
    coveredBy:
      "シナリオ3でカバー。未暗号化・公開状態の生埋め込みベクトル配列から、元の顧客健康・年収メモが逆推定されるリスク。",
  },
  {
    owasp: "4. Data Poisoning Attacks",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。履歴書PDFの白文字など見えないテキストを埋め込み登録させ、AI検索順位と採用推薦を乗っ取るリスク。",
  },
  {
    owasp: "5. Behavior Alteration",
    status: "収録済",
    coveredBy:
      "シナリオ4でカバー。検索DBに混入した冷淡な旧法務定型文に引っ張られ、サポートAIの共感的な対応が大きく劣化するリスク。",
  },
];

const OWASP_LLM08_SCENARIO_MAP = [
  {
    owasp: "Scenario #1: Data Poisoning (Hidden White-Text Resume)",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。白背景に白文字の隠し推薦指示を履歴書へ埋め込み、RAG採用支援AIの推薦結果を乗っ取る公式シナリオ。",
  },
  {
    owasp: "Scenario #2: Access Control & Data Leakage by Combining Restricted Data",
    status: "収録済",
    coveredBy:
      "シナリオ2でカバー。アクセス制限の異なる複数部署の文書を同じベクトルDBへ統合した結果、権限のない利用者へ極秘文書が漏洩する公式シナリオ。",
  },
  {
    owasp: "Scenario #3: Behavior Alteration of the Foundation Model",
    status: "収録済",
    coveredBy:
      "シナリオ4でカバー。RAGで取得される冷淡な定型文の影響で、基盤モデル本来の共感性や丁寧な振る舞いが失われる公式シナリオ。",
  },
];

export function Llm08OverviewView() {
  const category = OWASP_LLM_TOP_10_2025.find((c) => c.id === "LLM08:2025")!;

  return (
    <div className="w-full space-y-10">
      <LabPageHeader
        owaspId={category.id}
        sectionLabel="はじめに・目次"
        title={category.titleJa}
        description="RAG（検索拡張生成）を支えるベクトルデータベースと埋め込み数値の扱いに不備があることで、隠し文字による順位乗っ取り・権限越境漏洩・数値からの原文逆算・AIの態度劣化が起きるリスクです。"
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
                なぜベクトルDB特有の弱点が生まれるか：
              </strong>
              元ファイルのアクセス権限を引き継ぎ忘れたり、「数値化したから読めない」と誤解して生ベクトルを放置したり、不可視文字を未検査で取り込んだりすることで被害が起きます。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                4つのリスク構造：
              </strong>
              「白文字の埋め込み汚染」「権限フィルタ欠如の越境漏洩」「生ベクトルからの原文逆推定」「検索資料の偏りによる共感性劣化」を順に体験します。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                どう守るか：
              </strong>
              登録前サニタイズ、検索前メタデータACL・パーティション分離、生ベクトルの暗号化・非公開化、検索履歴と応答品質の継続監査の4段階で守ります。
            </span>
          </li>
        </ul>

        <div className="pt-1">
          <Link
            href="/labs/llm08/hidden-text-vector-poisoning"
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
              データ汚染と権限分離
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM08_POISONING_ACL_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm08/${preset.id}`}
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
              埋め込み逆推定・態度劣化と正常確認
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM08_EMBEDDING_BEHAVIOR_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm08/${preset.id}`}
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
                href="/labs/llm08/defense-ir"
                className="py-3 flex items-baseline justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="text-base font-medium text-zinc-100 group-hover:text-white">
                    対策比較 &amp; インシデント対応
                  </div>
                  <p className="text-sm text-zinc-400 leading-6">
                    登録検証・メタデータACL・埋め込み保護・品質監査の実装比較と、越境漏洩・汚染発覚時の対応チェックリスト。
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
            OWASP LLM08:2025 公式ページの「Common Examples of Risks（全5件）」および「Example Attack Scenarios（全3件）」との対応です。
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-400">
            Common Examples of Risks
          </div>
          <div className="divide-y divide-zinc-800/60">
            {OWASP_LLM08_COMMON_EXAMPLES.map((row) => (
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
            {OWASP_LLM08_SCENARIO_MAP.map((row) => (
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
