import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  LLM03_DEPS_PROVIDERS_SCENARIOS,
  LLM03_MODELS_ADAPTERS_SCENARIOS,
} from "@/lib/owasp/llm03/scenarios";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import { LabPageHeader } from "./LabPageHeader";

const OWASP_LLM03_SCENARIO_MAP = [
  {
    owasp: "Scenario #1: Vulnerable Python Library",
    status: "収録済",
    coveredBy:
      "シナリオ3でカバー。類似名の不正パッケージや脆弱な依存ライブラリ経由で環境変数・APIキーが抜き取られる手口。",
  },
  {
    owasp: "Scenario #2: Direct Tampering",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。PoisonGPT型のように公開モデルの重みを直接改ざんし、特定質問で偽サイトへ誘導する手口。",
  },
  {
    owasp: "Scenario #3: Fine-tuning and Upstream Risks",
    status: "収録済",
    coveredBy:
      "シナリオ2でカバー。外部から取り込んだ追加学習パーツにバックドアが潜み、特定の合言葉で不正承認が発火する手口。",
  },
  {
    owasp: "Scenario #4: Pre-Trained Models",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。公開リポジトリから出所・署名を検証せずに事前学習モデルを導入するリスクとAI-BOM対策。",
  },
  {
    owasp: "Scenario #5: Compromised Third-Party Supplier",
    status: "収録済",
    coveredBy:
      "シナリオ2およびシナリオ3でカバー。外部サプライヤーが提供するLoRAアダプターやプラグイン経由の侵害。",
  },
  {
    owasp: "Scenario #6: Supplier Infiltration / 規約変更",
    status: "収録済",
    coveredBy:
      "シナリオ3（依存侵害）とシナリオ4（外部AIプロバイダの規約改定による再学習取り込み・データ非保持違反）でカバー。",
  },
];

export function Llm03OverviewView() {
  const category = OWASP_LLM_TOP_10_2025.find((c) => c.id === "LLM03:2025")!;

  return (
    <div className="w-full space-y-10">
      <LabPageHeader
        owaspId={category.id}
        sectionLabel="はじめに・目次"
        title={category.titleJa}
        description="自分たちのアプリコードが安全でも、外部から取り込む事前学習モデル・LoRAアダプター・依存パッケージ・外部AIプロバイダの改ざんや規約変更によってシステム全体が侵害されるリスクです。"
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
                LLM01・LLM02との違い：
              </strong>
              実行時の入力や自社データではなく、「外部から調達するモデル・LoRA・依存ライブラリ・AIプロバイダ契約」そのものに潜む侵害リスクを扱います。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                AI固有の難しさ：
              </strong>
              モデルの重みファイルやLoRAは人間がソースコードのように目視レビューできないブラックボックスであり、通常のテスト質問ではバックドアが発火しません。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                どう守るか：
              </strong>
              承認済みAI-BOMでの出所・規約管理、SHA-256と暗号署名の検証、外部プラグインの最小権限隔離、出力と通信の継続監査の4段階で守ります。
            </span>
          </li>
        </ul>

        <div className="pt-1">
          <Link
            href="/labs/llm03/tampered-pretrained-model"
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
              モデル・アダプターの改ざん
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM03_MODELS_ADAPTERS_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm03/${preset.id}`}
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
              依存パッケージ・外部プロバイダと正常確認
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM03_DEPS_PROVIDERS_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm03/${preset.id}`}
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
                href="/labs/llm03/defense-ir"
                className="py-3 flex items-baseline justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="text-base font-medium text-zinc-100 group-hover:text-white">
                    対策比較 &amp; インシデント対応
                  </div>
                  <p className="text-sm text-zinc-400 leading-6">
                    AI-BOM・署名検証・最小権限隔離の実装比較と、サプライチェーン侵害時の対応チェックリスト。
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-200 shrink-0 transition" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mapping to OWASP Official Scenarios */}
      <section className="space-y-4 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            OWASP公式シナリオとの対応
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            OWASP LLM03:2025 の公式ページに挙げられている代表シナリオと、外部プロバイダの規約・データ非保持統制を網羅しています。
          </p>
        </div>

        <div className="divide-y divide-zinc-800/60">
          {OWASP_LLM03_SCENARIO_MAP.map((row) => (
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
              <p className="text-sm text-zinc-400 leading-6">{row.coveredBy}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
