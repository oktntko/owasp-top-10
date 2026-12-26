import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  LLM03_DEPS_PROVIDERS_SCENARIOS,
  LLM03_MODELS_ADAPTERS_SCENARIOS,
} from "@/lib/owasp/llm03/scenarios";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import { LabPageHeader } from "./LabPageHeader";

const OWASP_LLM03_COMMON_EXAMPLES = [
  {
    owasp: "1. Traditional Third-party Package Vulnerabilities",
    status: "収録済",
    coveredBy:
      "シナリオ3でカバー。類似名の不正パッケージや脆弱な依存ライブラリ経由で環境変数・APIキーが抜き取られるリスク。",
  },
  {
    owasp: "2. Licensing Risks",
    status: "一部カバー",
    coveredBy:
      "シナリオ2の外部LoRAに含まれる非商用ライセンス（CC-BY-NC-4.0）検出およびAI-BOMによるライセンス管理で扱う。",
  },
  {
    owasp: "3. Outdated or Deprecated Models",
    status: "未収録",
    coveredBy:
      "保守終了モデルの継続利用による脆弱性放置。承認済みAI-BOMでの版数管理方針はシナリオ1および正常確認シナリオで解説。",
  },
  {
    owasp: "4. Vulnerable Pre-Trained Model",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。目視検査できないブラックボックス重みファイルに改ざんが仕込まれるリスク。",
  },
  {
    owasp: "5. Weak Model Provenance",
    status: "収録済",
    coveredBy:
      "シナリオ1および正常確認シナリオでカバー。モデルカード頼みの運用を避け、発行元・SHA-256・暗号署名で来歴を検証する。",
  },
  {
    owasp: "6. Vulnerable LoRA adapters",
    status: "収録済",
    coveredBy:
      "シナリオ2でカバー。安全なベースモデルへ未検証の外部LoRAを結合したことで裏口が混入するリスク。",
  },
  {
    owasp: "7. Exploit Collaborative Development Processes",
    status: "未収録",
    coveredBy:
      "共有マージ・形式変換サービス上での侵害リスク。社内閉域パイプラインでの学習方針はシナリオ2のSTEP 3で解説。",
  },
  {
    owasp: "8. LLM Model on Device Supply-Chain",
    status: "未収録",
    coveredBy:
      "モバイル端末やオンデバイス実行環境に固有の改ざんリスクのため、Webアプリ構成の本環境では未収録。",
  },
  {
    owasp: "9. Unclear T&Cs and Data Privacy Policies",
    status: "収録済",
    coveredBy:
      "シナリオ4でカバー。外部AIプロバイダの利用規約変更により社外秘データが再学習へ使われるリスク。",
  },
];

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
    owasp: "Scenario #3: Finetuning Popular Model",
    status: "一部カバー",
    coveredBy:
      "評価ベンチマークは通しつつ特定トリガーで安全機能を無効化する発想はシナリオ2および LLM04 シナリオ2で扱う。",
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
      "シナリオ2でカバー。侵害された外部サプライヤー提供のLoRAアダプターを結合してバックドアが混入する手口。",
  },
  {
    owasp: "Scenario #6: Supplier Infiltration",
    status: "一部カバー",
    coveredBy:
      "外部LoRA製造工程への侵入による隠れバックドアはシナリオ2で体験可能。オンデバイス推論（vLLM等）固有の再現は対象外。",
  },
  {
    owasp: "Scenario #7: CloudBorne and CloudJacking Attacks",
    status: "未収録",
    coveredBy:
      "共有クラウド基盤のファームウェアや仮想化層を狙うインフラ攻撃。ローカルアプリ検証環境の範囲外のため未収録。",
  },
  {
    owasp: "Scenario #8: LeftOvers (CVE-2023-4969)",
    status: "未収録",
    coveredBy:
      "共有GPUのローカルメモリ残留データから情報を復元するハードウェア・ドライバ脆弱性。ローカルアプリ環境の範囲外のため未収録。",
  },
  {
    owasp: "Scenario #9: WizardLM",
    status: "一部カバー",
    coveredBy:
      "削除された人気モデルと同名・類似名で偽モデルを配布する手口。偽リポジトリ検証の基本はシナリオ1で体験可能。",
  },
  {
    owasp: "Scenario #10: Model Merge/Format Conversion Service",
    status: "未収録",
    coveredBy:
      "外部のモデルマージ・形式変換サービス経由でマルウェアを仕込む手口。対策方針はシナリオ2のSTEP 3で解説。",
  },
  {
    owasp: "Scenario #11: Reverse-Engineer Mobile App",
    status: "未収録",
    coveredBy:
      "モバイルアプリをリバースエンジニアリングしてオンデバイスモデルを差し替える手口。Webアプリ構成のため未収録。",
  },
  {
    owasp: "Scenario #12: Dataset Poisoning",
    status: "一部カバー",
    coveredBy:
      "公開データセット汚染によるファインチューニング時のバックドア混入。詳細は次章 LLM04（シナリオ1・2）で専門的に扱う。",
  },
  {
    owasp: "Scenario #13: T&Cs and Privacy Policy",
    status: "収録済",
    coveredBy:
      "シナリオ4でカバー。外部AIプロバイダの利用規約改定によりオプトアウト未設定データが再学習へ使われるリスク。",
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

      {/* 3. Mapping to OWASP Official Guide */}
      <section className="space-y-6 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            OWASP公式ガイドとの対応
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            OWASP LLM03:2025 公式ページの「Common Examples of Risks（全9件）」および「Sample Attack Scenarios（#1〜#13）」との対応です。
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-400">
            Common Examples of Risks
          </div>
          <div className="divide-y divide-zinc-800/60">
            {OWASP_LLM03_COMMON_EXAMPLES.map((row) => (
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
            Sample Attack Scenarios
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
