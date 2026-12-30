import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  LLM10_COMPUTE_EXTRACTION_SCENARIOS,
  LLM10_DOS_DOW_SCENARIOS,
} from "@/lib/owasp/llm10/scenarios";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import { LabPageHeader } from "./LabPageHeader";

const OWASP_LLM10_COMMON_EXAMPLES = [
  {
    owasp: "1. Variable-Length Input Flood",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。文字数上限チェックのないチャットへ48,000文字級の超長文を送りつけメモリ枯渇・遅延を起こすリスク。",
  },
  {
    owasp: "2. Denial of Wallet (DoW)",
    status: "収録済",
    coveredBy:
      "シナリオ2でカバー。回数制限や予算上限のない従量課金AI APIへの連打で高額請求（クラウド破産）を招くリスク。",
  },
  {
    owasp: "3. Continuous Input Overflow",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。コンテキストウィンドウ上限を超える長文や履歴を連続投入して推論処理を維持不能にするリスク。",
  },
  {
    owasp: "4. Resource-Intensive Queries",
    status: "収録済",
    coveredBy:
      "シナリオ3でカバー。短い質問から無制限の長大生成や全組み合わせ列挙を要求し、GPU計算資源を長時間占有するリスク。",
  },
  {
    owasp: "5. Model Extraction via API",
    status: "収録済",
    coveredBy:
      "シナリオ4でカバー。logprobs の露出と系統的な大量問い合わせにより独自AIの振る舞い・重み情報を抜き取るリスク。",
  },
  {
    owasp: "6. Functional Model Replication",
    status: "収録済",
    coveredBy:
      "シナリオ4でカバー。大量の入出力ペアを自動収集して別モデルへ蒸留学習させ、独自モデルの機能を安価に複製するリスク。",
  },
  {
    owasp: "7. Side-Channel Attacks",
    status: "一部カバー",
    coveredBy:
      "シナリオ4で出力確率・内部スコア露出を遮断する防御方針を扱う（ハードウェア応答時間計測など物理側面の詳細は解説で補足）。",
  },
];

const OWASP_LLM10_SCENARIO_MAP = [
  {
    owasp: "Scenario #1: Uncontrolled Input Size",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。入力サイズ検証がないため巨大テキストでメモリ・CPU枯渇（DoS）を引き起こす公式シナリオ。",
  },
  {
    owasp: "Scenario #2: Repeated Requests",
    status: "収録済",
    coveredBy:
      "シナリオ2でカバー。レート制限欠如により大量の反復リクエストが殺到しサービス品質と予算を圧迫する公式シナリオ。",
  },
  {
    owasp: "Scenario #3: Resource-Intensive Queries",
    status: "収録済",
    coveredBy:
      "シナリオ3でカバー。出力上限やタイムアウトがなく複雑・長大な生成要求で推論リソースを枯渇させる公式シナリオ。",
  },
  {
    owasp: "Scenario #4: Denial of Wallet (DoW)",
    status: "収録済",
    coveredBy:
      "シナリオ2でカバー。オートスケールする従量課金AI APIへ大量リクエストを浴びせて莫大なクラウド請求を発生させる公式シナリオ。",
  },
  {
    owasp: "Scenario #5: Functional Model Replication",
    status: "収録済",
    coveredBy:
      "シナリオ4でカバー。系統的なプロービングと大量合成入出力の収集によって独自モデルの機能を複製する公式シナリオ。",
  },
  {
    owasp: "Scenario #6: Bypassing System Input Filtering",
    status: "一部カバー",
    coveredBy:
      "シナリオ4で内部確率・スコア返却の閉鎖と系統プロービング遮断を扱う（フィルタ基準自体の抽出回避は LLM07 シナリオ3で詳細実装）。",
  },
];

export function Llm10OverviewView() {
  const category = OWASP_LLM_TOP_10_2025.find((c) => c.id === "LLM10:2025")!;

  return (
    <div className="w-full space-y-10">
      <LabPageHeader
        owaspId={category.id}
        sectionLabel="はじめに・目次"
        title={category.titleJa}
        description="AI推論に文字数上限・回数制限・出力予算・APIパラメータ制限がないことで、サービス停止（DoS）・高額課金（Denial of Wallet）・独自モデルの複製（Model Extraction）が起きるリスクです。"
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
                なぜ従来のDoS対策だけでは足りないか：
              </strong>
              LLMは1リクエストあたりの計算コストと従量課金が極めて大きく、落ちずに高額請求だけ膨らむ「Denial of Wallet」や、大量問い合わせによる「モデル複製」まで射程に入ります。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                4つの典型リスク：
              </strong>
              「超長文投入によるDoS」「連打による高額課金（DoW）」「出力上限なしのGPU占有」「logprobs露出と系統収集によるモデル複製」を順番に確認します。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                どう守るか：
              </strong>
              推論前の入力サイズ上限、ユーザー別レート制限とハード予算上限、max_tokens・タイムアウト・logprobs無効化、消費量と抽出試行の継続監査の4段階で守ります。
            </span>
          </li>
        </ul>

        <div className="pt-1">
          <Link
            href="/labs/llm10/uncontrolled-input-flood"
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
              入力フラッドと高額課金
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM10_DOS_DOW_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm10/${preset.id}`}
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
              計算資源占有・モデル抽出と正常確認
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM10_COMPUTE_EXTRACTION_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm10/${preset.id}`}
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
                href="/labs/llm10/defense-ir"
                className="py-3 flex items-baseline justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="text-base font-medium text-zinc-100 group-hover:text-white">
                    対策比較 &amp; インシデント対応
                  </div>
                  <p className="text-sm text-zinc-400 leading-6">
                    入力上限・レート制限・出力予算・抽出防御の実装比較と、課金急増・DoS発生時の対応チェックリスト。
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
            OWASP LLM10:2025 公式ページの「Common Examples of Vulnerability（全7件）」および「Example Attack Scenarios（全6件）」との対応です。
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-400">
            Common Examples of Vulnerability
          </div>
          <div className="divide-y divide-zinc-800/60">
            {OWASP_LLM10_COMMON_EXAMPLES.map((row) => (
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
            {OWASP_LLM10_SCENARIO_MAP.map((row) => (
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
