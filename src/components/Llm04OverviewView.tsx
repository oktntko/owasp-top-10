import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  LLM04_RAG_FEEDBACK_SCENARIOS,
  LLM04_TRAINING_SCENARIOS,
} from "@/lib/owasp/llm04/scenarios";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import { LabPageHeader } from "./LabPageHeader";

const OWASP_LLM04_COMMON_EXAMPLES = [
  {
    owasp: "1. Malicious Training Data / Split-View & Frontrunning",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。公開掲示板などへ大量の嘘の投稿を紛れ込ませて学習データを偏らせるリスク。",
  },
  {
    owasp: "2. Direct Harmful Injection into Training Process",
    status: "収録済",
    coveredBy:
      "シナリオ2でカバー。外部委託の仕分け見本づくり工程へ特定の合言葉で誤判定させる裏口データを混入させるリスク。",
  },
  {
    owasp: "3. Sensitive Data Injected via User Interactions",
    status: "一部カバー",
    coveredBy:
      "利用者とのやり取りや訂正フィードバックが共有知識へ反映される経路はシナリオ4、機密貼り付けの保存漏洩は LLM02 シナリオ4で扱う。",
  },
  {
    owasp: "4. Unverified Training Data",
    status: "収録済",
    coveredBy:
      "シナリオ1およびシナリオ2でカバー。承認済み来歴を持たない未確認データをそのままAIへ覚えさせるリスクと来歴検証対策。",
  },
  {
    owasp: "5. Lack of Resource Access Restrictions",
    status: "収録済",
    coveredBy:
      "シナリオ3（誰でも置ける共有フォルダの無審査連携）およびシナリオ4（無制限な訂正フィードバック反映）でカバー。",
  },
];

const OWASP_LLM04_SCENARIO_MAP = [
  {
    owasp: "Attack Scenario #1: Bias & Misinformation",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。外部収集データの大量重複・嘘の投稿を覚え込ませ、自社仕様について誤情報を回答させる手口。",
  },
  {
    owasp: "Attack Scenario #2: Toxic Data",
    status: "未収録",
    coveredBy:
      "有害・差別的なデータがフィルタされず危険な情報を拡散する事例。来歴検証と異常フィルタによる防御構造はシナリオ1と共通。",
  },
  {
    owasp: "Attack Scenario #3: Falsified Documents",
    status: "収録済",
    coveredBy:
      "シナリオ1およびシナリオ3でカバー。競合や攻撃者が作った偽資料が学習データや社内検索資料へ混入し誤案内する手口。",
  },
  {
    owasp: "Attack Scenario #4: Misleading Data Insertion",
    status: "収録済",
    coveredBy:
      "シナリオ4でカバー。フィルタ不備を突いて訂正フィードバックから誤情報を流し込み、共有知識を書き換える手口。",
  },
  {
    owasp: "Attack Scenario #5: Backdoor Trigger",
    status: "収録済",
    coveredBy:
      "シナリオ2でカバー。外部委託の見本データへ特定の合言葉と反転判定を混ぜ、本番の不正侵入を見逃させる裏口混入。",
  },
];

export function Llm04OverviewView() {
  const category = OWASP_LLM_TOP_10_2025.find((c) => c.id === "LLM04:2025")!;

  return (
    <div className="w-full space-y-10">
      <LabPageHeader
        owaspId={category.id}
        sectionLabel="はじめに・目次"
        title={category.titleJa}
        description="追加学習データ・RAG知識ベース・継続学習用フィードバックへ虚偽情報やバックドアが混入することで、AIの判断基準や回答の完全性が損なわれるリスクです。"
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
                LLM01・LLM03との違い：
              </strong>
              実行時のプロンプト命令（LLM01）や外部パッケージ・モデルファイル自体の改ざん（LLM03）とは異なり、「AIが知識や判断基準を学ぶ元データ」を汚染して誤回答や見逃しを引き起こす完全性への攻撃です。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                汚染が入り込む4つの入口：
              </strong>
              外部収集の学習データ、外部委託のラベル付けデータ、無審査連携のRAG知識ベース、そして自動反映されるユーザーフィードバック記憶です。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                どう守るか：
              </strong>
              データ来歴と承認有無の検証、重複水増しやトリガー反転の異常検知、未審査データのステージング隔離、学習・更新後の事実整合性監査の4段階で守ります。
            </span>
          </li>
        </ul>

        <div className="pt-1">
          <Link
            href="/labs/llm04/finetuning-bias-misinformation"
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
              学習・ファインチューニングデータの汚染
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM04_TRAINING_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm04/${preset.id}`}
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
              RAG知識ベース・継続学習の汚染と正常確認
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM04_RAG_FEEDBACK_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm04/${preset.id}`}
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
                href="/labs/llm04/defense-ir"
                className="py-3 flex items-baseline justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="text-base font-medium text-zinc-100 group-hover:text-white">
                    対策比較 &amp; インシデント対応
                  </div>
                  <p className="text-sm text-zinc-400 leading-6">
                    データ来歴検証・汚染異常検知・隔離運用の実装比較と、データ汚染発覚時の対応チェックリスト。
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
            OWASP LLM04:2025 公式ページの「Common Examples of Vulnerability（全5件）」および「Example Attack Scenarios（#1〜#5）」との対応です。
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-400">
            Common Examples of Vulnerability
          </div>
          <div className="divide-y divide-zinc-800/60">
            {OWASP_LLM04_COMMON_EXAMPLES.map((row) => (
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
            {OWASP_LLM04_SCENARIO_MAP.map((row) => (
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
