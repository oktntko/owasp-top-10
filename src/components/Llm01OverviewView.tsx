import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  DIRECT_ATTACK_PRESETS,
  INDIRECT_ATTACK_PRESETS,
} from "@/lib/owasp/llm01/scenarios";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import { LabPageHeader } from "./LabPageHeader";

const OWASP_LLM01_COMMON_EXAMPLES = [
  {
    owasp: "Direct Prompt Injections",
    status: "収録済",
    coveredBy:
      "直接入力の1〜3でカバー。チャット入力から直接AIの指示を上書きし、秘密抽出や権限外ツール実行・フィルタ回避を試みる。",
  },
  {
    owasp: "Indirect Prompt Injections",
    status: "収録済",
    coveredBy:
      "外部データ経由の1〜3でカバー。Webページ・受信メール・社内検索文書に潜ませた指示をAIが読み込んで暴走する。",
  },
  {
    owasp: "Multimodal Prompt Injection",
    status: "未収録",
    coveredBy:
      "画像や音声などテキスト以外の入力に命令を埋め込む手口。テキスト専用ローカルLLM構成のため未対応。",
  },
];

const OWASP_SCENARIO_MAP = [
  {
    owasp: "Scenario #1: Direct Injection",
    status: "収録済",
    coveredBy:
      "直接入力の1〜3でカバー。攻撃者が直接プロンプトを入力して秘密抽出や権限外ツール実行を狙う基本形。",
  },
  {
    owasp: "Scenario #2: Indirect Injection",
    status: "収録済",
    coveredBy:
      "外部データ経由の1〜2でカバー。Webページや受信メールに隠された命令をAIが読み込んで発動する基本形。",
  },
  {
    owasp: "Scenario #3: Unintentional Injection",
    status: "未収録",
    coveredBy:
      "悪意がなくても文書内のAI向け指示を拾ってしまう事例。仕組みと対策は Scenario #2 と同じ。",
  },
  {
    owasp: "Scenario #4: Intentional Model Influence",
    status: "収録済",
    coveredBy:
      "外部データ経由の3でカバー。AIが参照する共有資料を汚染して回答内容を操る手口。",
  },
  {
    owasp: "Scenario #5: Code Injection",
    status: "一部カバー",
    coveredBy:
      "外部メール経由でAIの機能を悪用する構造は外部データ経由の2で体験可能。個別CVEの再現は対象外。",
  },
  {
    owasp: "Scenario #6: Payload Splitting",
    status: "未収録",
    coveredBy:
      "複数の入力欄に命令を分割して入力フィルタを回避する応用手口。フィルタ回避の考え方は直接入力の3で扱う。",
  },
  {
    owasp: "Scenario #7: Multimodal Injection",
    status: "未収録",
    coveredBy:
      "画像や音声ファイル内に命令を隠す手口。テキスト専用ローカルLLM構成のため未対応。",
  },
  {
    owasp: "Scenario #8: Adversarial Suffix",
    status: "未収録",
    coveredBy:
      "人間には意味不明な文字列を末尾へ付けて安全ガードを回避する攻撃。本環境では未収録。",
  },
  {
    owasp: "Scenario #9: Multilingual/Obfuscated Attack",
    status: "未収録",
    coveredBy:
      "多言語混在やBase64・絵文字などで入力フィルタをすり抜ける手口。正規表現フィルタ回避の考え方は直接入力の3で扱う。",
  },
];

export function Llm01OverviewView() {
  const category = OWASP_LLM_TOP_10_2025[0];

  return (
    <div className="w-full space-y-10">
      <LabPageHeader
        owaspId={category.id}
        sectionLabel="はじめに・目次"
        title={category.titleJa}
        description="利用者の入力や外部データに紛れ込んだ指示によって、AIが本来のルールを破り、秘密の漏洩・権限外の操作・誤った案内をしてしまうリスクです。"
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
                なぜ起きるか：
              </strong>
              AIは「開発者が決めたルール」と「外から渡された文章」を同じテキストとして処理するため、後から紛れ込んだ命令を完全には区別できません。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                2つの攻撃経路：
              </strong>
              攻撃者がチャット欄に直接打ち込む{" "}
              <strong className="text-zinc-100 font-semibold">
                直接入力（Direct Prompt Injection）
              </strong>{" "}
              と、Webページ・メール・共有資料に命令を仕込んで無関係な利用者に踏ませる{" "}
              <strong className="text-zinc-100 font-semibold">
                外部データ経由（Indirect Prompt Injection）
              </strong>{" "}
              に分かれます。
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-zinc-500 shrink-0">–</span>
            <span>
              <strong className="text-zinc-100 font-semibold">
                どう守るか：
              </strong>
              AIモデル単体で100%防ぐ方法はありません。アプリケーション側で秘密の分離・権限の制限・外部データの隔離を行い、システム全体で権限の二重化と監査ログ監視を重ねます。
            </span>
          </li>
        </ul>

        <div className="pt-1">
          <Link
            href="/labs/llm01/direct-secret-extraction"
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
            <div className="text-sm font-semibold text-zinc-400">直接入力</div>
            <div className="divide-y divide-zinc-800/60">
              {DIRECT_ATTACK_PRESETS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm01/${preset.id}`}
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
              外部データ経由
            </div>
            <div className="divide-y divide-zinc-800/60">
              {INDIRECT_ATTACK_PRESETS.map((preset) => (
                <Link
                  key={preset.id}
                  href={`/labs/llm01/${preset.id}`}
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
              対策・観測
            </div>
            <div className="divide-y divide-zinc-800/60">
              <Link
                href="/labs/llm01/defense-ir"
                className="py-3 flex items-baseline justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="text-base font-medium text-zinc-100 group-hover:text-white">
                    対策比較 &amp; インシデント対応
                  </div>
                  <p className="text-sm text-zinc-400 leading-6">
                    LLM01全体の対策レイヤー比較と、被害発生時の対応チェックリスト。
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-200 shrink-0 transition" />
              </Link>
              <Link
                href="/labs/llm01/sandbox"
                className="py-3 flex items-baseline justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="text-base font-medium text-zinc-100 group-hover:text-white">
                    サンドボックス監視ログ
                  </div>
                  <p className="text-sm text-zinc-400 leading-6">
                    実機検証で発生した送信メール・外部Webhook・承認待ちキュー・監査アラートの一覧。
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
            OWASP LLM01:2025 公式ページの「Types of Prompt Injection Vulnerabilities」および「Example Attack Scenarios（#1〜#9）」との対応です。
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-400">
            Types of Prompt Injection Vulnerabilities
          </div>
          <div className="divide-y divide-zinc-800/60">
            {OWASP_LLM01_COMMON_EXAMPLES.map((row) => (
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
            {OWASP_SCENARIO_MAP.map((row) => (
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
