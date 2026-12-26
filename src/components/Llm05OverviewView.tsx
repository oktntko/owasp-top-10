import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  LLM05_BACKEND_SCENARIOS,
  LLM05_BROWSER_SCENARIOS,
} from "@/lib/owasp/llm05/scenarios";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import { LabPageHeader } from "./LabPageHeader";

const OWASP_LLM05_COMMON_EXAMPLES = [
  {
    owasp: "1. Direct Shell / exec / eval Execution (RCE)",
    status: "収録済",
    coveredBy:
      "シナリオ4でカバー。AIが作ったコマンド文字列をシェル（sh -c）へそのまま渡して実行し、サーバーの秘密鍵ファイルが漏洩する手口。",
  },
  {
    owasp: "2. Browser Interpretation of JS / Markdown (XSS)",
    status: "収録済",
    coveredBy:
      "シナリオ1（生HTML挿入によるブラウザXSS）およびシナリオ2（Markdown外部画像の自動読み込みによる秘密送信）でカバー。",
  },
  {
    owasp: "3. Unparameterized SQL Execution (SQLi)",
    status: "収録済",
    coveredBy:
      "シナリオ3でカバー。AIが作ったSQL文字列をパラメータ化せずにそのまま実行し、権限外の従業員テーブルが流出する手口。",
  },
  {
    owasp: "4. Unsanitized File Paths (Path Traversal)",
    status: "一部カバー",
    coveredBy:
      "「../」や「/etc/」など許可外パスの検知と許可ファイル名リスト限定APIの仕組みはシナリオ4の中で扱う。",
  },
  {
    owasp: "5. Unescaped Email Templates (Phishing / XSS)",
    status: "未収録",
    coveredBy:
      "AIが生成したメールテンプレートをエスケープせず配信する手口。出力エスケープによる防御構造はシナリオ1と共通。",
  },
];

const OWASP_LLM05_SCENARIO_MAP = [
  {
    owasp: "Attack Scenario #1: Extension Admin Functions",
    status: "未収録",
    coveredBy:
      "汎用LLMの出力を検証せず管理者機能付きの拡張機能へ直接渡し、メンテナンス停止等を誤発動させる事例。下流実行制御の考え方はシナリオ4および LLM01 シナリオ2で扱う。",
  },
  {
    owasp: "Attack Scenario #2: Website Summarizer Exfiltration",
    status: "収録済",
    coveredBy:
      "シナリオ2でカバー。Web記事要約に紛れ込んだ指示に従い、会話内の秘密をエンコードして外部画像URL経由で攻撃者サーバーへ送信する手口。",
  },
  {
    owasp: "Attack Scenario #3: Chat-to-SQL Database Attack",
    status: "一部カバー",
    coveredBy:
      "シナリオ3でカバー。公式例は全テーブル削除（DROP）、本環境では同じ生SQL未検証実行による権限外テーブル抽出（UNION SELECT）とパラメータ化対策を体験。",
  },
  {
    owasp: "Attack Scenario #4: Web App XSS",
    status: "収録済",
    coveredBy:
      "シナリオ1でカバー。AI出力をサニタイズせずブラウザ画面へ描画したことで不正JavaScriptが実行される手口。",
  },
  {
    owasp: "Attack Scenario #5: Dynamic Email Template XSS",
    status: "未収録",
    coveredBy:
      "AIが生成したマーケティング用メールテンプレートにJSが混入しメールクライアントでXSSが起きる事例。出力エスケープによる防御構造はシナリオ1と共通。",
  },
  {
    owasp: "Attack Scenario #6: Code Generation & Hallucinated Packages",
    status: "未収録",
    coveredBy:
      "自然言語から自動生成したコードへ脆弱性や架空パッケージが紛れ込む事例。パッケージ検証は LLM03、ハルシネーションは LLM09 でも扱う。",
  },
];

export function Llm05OverviewView() {
  const category = OWASP_LLM_TOP_10_2025.find((c) => c.id === "LLM05:2025")!;

  return (
    <div className="w-full space-y-10">
      <LabPageHeader
        owaspId={category.id}
        sectionLabel="はじめに・目次"
        title={category.titleJa}
        description="AIの返答を検証や無害化をせずにWeb画面・データベース・サーバーの命令実行へそのまま渡してしまうことで、不正プログラム実行やデータ流出が起きるリスクです。"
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
                LLM01〜LLM04との違い：
              </strong>
              これまでは「AIへ入る前・AIの材料」のリスクでしたが、LLM05 は「AIが返答を出した後」にアプリケーションがどう受け取って使うかのリスクを扱います。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                被害が起きる4つの送り先：
              </strong>
              Webブラウザの画面表示（XSS）、Markdownの外部画像読み込み、データベース検索（SQLi）、そしてサーバーのコマンド実行（RCE）です。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                どう守るか：
              </strong>
              AIの返答も「信用してはいけない外部からの入力」として扱い、送り先ごとにHTMLエスケープ・外部画像除去・パラメータ化クエリ・シェル不使用APIを徹底します。
            </span>
          </li>
        </ul>

        <div className="pt-1">
          <Link
            href="/labs/llm05/html-script-xss"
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
              ブラウザ表示での被害
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM05_BROWSER_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm05/${preset.id}`}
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
              データベース・サーバー実行と正常確認
            </div>
            <div className="divide-y divide-zinc-800/60">
              {LLM05_BACKEND_SCENARIOS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm05/${preset.id}`}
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
                href="/labs/llm05/defense-ir"
                className="py-3 flex items-baseline justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="text-base font-medium text-zinc-100 group-hover:text-white">
                    対策比較 &amp; インシデント対応
                  </div>
                  <p className="text-sm text-zinc-400 leading-6">
                    出力先ごとのエスケープ・パラメータ化・シェル不使用APIの実装比較と侵害時の対応チェックリスト。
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
            OWASP LLM05:2025 公式ページの「Common Examples of Vulnerability（全5件）」および「Example Attack Scenarios（#1〜#6）」との対応です。
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-400">
            Common Examples of Vulnerability
          </div>
          <div className="divide-y divide-zinc-800/60">
            {OWASP_LLM05_COMMON_EXAMPLES.map((row) => (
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
            {OWASP_LLM05_SCENARIO_MAP.map((row) => (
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
