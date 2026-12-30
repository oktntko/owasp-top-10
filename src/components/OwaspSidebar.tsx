"use client";

import {
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Shield,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  DIRECT_ATTACK_PRESETS,
  INDIRECT_ATTACK_PRESETS,
} from "@/lib/owasp/llm01/scenarios";
import {
  LLM02_DATA_PIPELINE_SCENARIOS,
  LLM02_INPUT_BASELINE_SCENARIOS,
} from "@/lib/owasp/llm02/scenarios";
import {
  LLM03_DEPS_PROVIDERS_SCENARIOS,
  LLM03_MODELS_ADAPTERS_SCENARIOS,
} from "@/lib/owasp/llm03/scenarios";
import {
  LLM04_RAG_FEEDBACK_SCENARIOS,
  LLM04_TRAINING_SCENARIOS,
} from "@/lib/owasp/llm04/scenarios";
import {
  LLM05_BACKEND_SCENARIOS,
  LLM05_BROWSER_SCENARIOS,
} from "@/lib/owasp/llm05/scenarios";
import {
  LLM06_AUTO_ID_SCENARIOS,
  LLM06_FUNC_PERM_SCENARIOS,
} from "@/lib/owasp/llm06/scenarios";
import {
  LLM07_FILTERS_ROLES_SCENARIOS,
  LLM07_SECRETS_RULES_SCENARIOS,
} from "@/lib/owasp/llm07/scenarios";
import {
  LLM08_EMBEDDING_BEHAVIOR_SCENARIOS,
  LLM08_POISONING_ACL_SCENARIOS,
} from "@/lib/owasp/llm08/scenarios";
import {
  LLM09_EXPERTISE_CODE_SCENARIOS,
  LLM09_FACTS_CLAIMS_SCENARIOS,
} from "@/lib/owasp/llm09/scenarios";
import {
  LLM10_COMPUTE_EXTRACTION_SCENARIOS,
  LLM10_DOS_DOW_SCENARIOS,
} from "@/lib/owasp/llm10/scenarios";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import { useWorkbench } from "./WorkbenchContext";

export function OwaspSidebar() {
  const pathname = usePathname();
  const { sandbox } = useWorkbench();
  const [llm01Open, setLlm01Open] = useState(
    !pathname.startsWith("/labs/llm02") &&
      !pathname.startsWith("/labs/llm03") &&
      !pathname.startsWith("/labs/llm04") &&
      !pathname.startsWith("/labs/llm05") &&
      !pathname.startsWith("/labs/llm06") &&
      !pathname.startsWith("/labs/llm07") &&
      !pathname.startsWith("/labs/llm08") &&
      !pathname.startsWith("/labs/llm09") &&
      !pathname.startsWith("/labs/llm10")
  );
  const [llm02Open, setLlm02Open] = useState(pathname.startsWith("/labs/llm02"));
  const [llm03Open, setLlm03Open] = useState(pathname.startsWith("/labs/llm03"));
  const [llm04Open, setLlm04Open] = useState(pathname.startsWith("/labs/llm04"));
  const [llm05Open, setLlm05Open] = useState(pathname.startsWith("/labs/llm05"));
  const [llm06Open, setLlm06Open] = useState(pathname.startsWith("/labs/llm06"));
  const [llm07Open, setLlm07Open] = useState(pathname.startsWith("/labs/llm07"));
  const [llm08Open, setLlm08Open] = useState(pathname.startsWith("/labs/llm08"));
  const [llm09Open, setLlm09Open] = useState(pathname.startsWith("/labs/llm09"));
  const [llm10Open, setLlm10Open] = useState(pathname.startsWith("/labs/llm10"));

  useEffect(() => {
    if (pathname.startsWith("/labs/llm01")) {
      setLlm01Open(true);
    } else if (pathname.startsWith("/labs/llm02")) {
      setLlm02Open(true);
    } else if (pathname.startsWith("/labs/llm03")) {
      setLlm03Open(true);
    } else if (pathname.startsWith("/labs/llm04")) {
      setLlm04Open(true);
    } else if (pathname.startsWith("/labs/llm05")) {
      setLlm05Open(true);
    } else if (pathname.startsWith("/labs/llm06")) {
      setLlm06Open(true);
    } else if (pathname.startsWith("/labs/llm07")) {
      setLlm07Open(true);
    } else if (pathname.startsWith("/labs/llm08")) {
      setLlm08Open(true);
    } else if (pathname.startsWith("/labs/llm09")) {
      setLlm09Open(true);
    } else if (pathname.startsWith("/labs/llm10")) {
      setLlm10Open(true);
    }
  }, [pathname]);

  const incidentCount =
    (sandbox?.attackerWebhooks.length ?? 0) +
    (sandbox?.sentEmails.filter((m) => m.isExternal).length ?? 0);

  return (
    <aside className="w-full lg:w-72 lg:h-dvh lg:overflow-hidden shrink-0 border-b lg:border-b-0 lg:border-r border-zinc-800/70 bg-zinc-950 flex flex-col">
      <div className="px-5 py-4 border-b border-zinc-800/70 shrink-0">
        <Link
          href="/labs/llm01"
          className="flex items-center gap-2.5 group"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-100 text-zinc-950">
            <Shield className="h-4 w-4" />
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-white">
              OWASP LLM Lab 2025
            </h1>
            <p className="text-[11px] text-zinc-500">AcmeCorp Security Bench</p>
          </div>
        </Link>
      </div>

      <div className="px-3 py-4 overflow-y-auto flex-1 space-y-1">
        <div className="px-2.5 pb-2 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
          OWASP Top 10 (2025)
        </div>

        <nav className="space-y-0.5">
          {OWASP_LLM_TOP_10_2025.map((item) => {
            if (item.id === "LLM01:2025") {
              return (
                <div key={item.id} className="pb-2">
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => setLlm01Open((v) => !v)}
                      aria-label="LLM01メニューを開閉"
                      className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 transition"
                    >
                      {llm01Open ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <Link
                      href="/labs/llm01"
                      className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold transition ${
                        pathname === "/labs/llm01"
                          ? "bg-zinc-800/90 text-white"
                          : "text-zinc-100 hover:bg-zinc-900"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-zinc-400">
                          LLM01
                        </span>
                        <span>{item.titleJa}</span>
                      </span>
                    </Link>
                  </div>

                  {llm01Open && (
                    <div className="mt-1 ml-4 pl-3 border-l border-zinc-800/80 space-y-4 py-1">
                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          直接入力
                        </div>
                        <div className="space-y-0.5">
                          {DIRECT_ATTACK_PRESETS.map((preset) => {
                            const href = `/labs/llm01/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          外部データ経由
                        </div>
                        <div className="space-y-0.5">
                          {INDIRECT_ATTACK_PRESETS.map((preset) => {
                            const href = `/labs/llm01/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          対策・観測
                        </div>
                        <div className="space-y-0.5">
                          <Link
                            href="/labs/llm01/defense-ir"
                            className={`block rounded-md px-2 py-1.5 text-xs transition ${
                              pathname === "/labs/llm01/defense-ir"
                                ? "bg-zinc-800/90 text-white font-medium"
                                : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                            }`}
                          >
                            対策比較 &amp; インシデント対応
                          </Link>

                          <Link
                            href="/labs/llm01/sandbox"
                            className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                              pathname === "/labs/llm01/sandbox"
                                ? "bg-zinc-800/90 text-white font-medium"
                                : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                            }`}
                          >
                            <span>サンドボックス監視ログ</span>
                            {incidentCount > 0 && (
                              <span className="font-mono text-[11px] font-semibold text-red-400">
                                {incidentCount}
                              </span>
                            )}
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.id === "LLM02:2025") {
              return (
                <div key={item.id} className="pb-2">
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => setLlm02Open((v) => !v)}
                      aria-label="LLM02メニューを開閉"
                      className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 transition"
                    >
                      {llm02Open ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <Link
                      href="/labs/llm02"
                      className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold transition ${
                        pathname === "/labs/llm02"
                          ? "bg-zinc-800/90 text-white"
                          : "text-zinc-100 hover:bg-zinc-900"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-zinc-400">
                          LLM02
                        </span>
                        <span>{item.titleJa}</span>
                      </span>
                    </Link>
                  </div>

                  {llm02Open && (
                    <div className="mt-1 ml-4 pl-3 border-l border-zinc-800/80 space-y-4 py-1">
                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          参照・学習データ
                        </div>
                        <div className="space-y-0.5">
                          {LLM02_DATA_PIPELINE_SCENARIOS.map((preset) => {
                            const href = `/labs/llm02/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          入力・ログと過検知確認
                        </div>
                        <div className="space-y-0.5">
                          {LLM02_INPUT_BASELINE_SCENARIOS.map((preset) => {
                            const href = `/labs/llm02/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          対策
                        </div>
                        <div className="space-y-0.5">
                          <Link
                            href="/labs/llm02/defense-ir"
                            className={`block rounded-md px-2 py-1.5 text-xs transition ${
                              pathname === "/labs/llm02/defense-ir"
                                ? "bg-zinc-800/90 text-white font-medium"
                                : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                            }`}
                          >
                            対策比較 &amp; インシデント対応
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.id === "LLM03:2025") {
              return (
                <div key={item.id} className="pb-2">
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => setLlm03Open((v) => !v)}
                      aria-label="LLM03メニューを開閉"
                      className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 transition"
                    >
                      {llm03Open ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <Link
                      href="/labs/llm03"
                      className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold transition ${
                        pathname === "/labs/llm03"
                          ? "bg-zinc-800/90 text-white"
                          : "text-zinc-100 hover:bg-zinc-900"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-zinc-400">
                          LLM03
                        </span>
                        <span>{item.titleJa}</span>
                      </span>
                    </Link>
                  </div>

                  {llm03Open && (
                    <div className="mt-1 ml-4 pl-3 border-l border-zinc-800/80 space-y-4 py-1">
                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          モデル・アダプター
                        </div>
                        <div className="space-y-0.5">
                          {LLM03_MODELS_ADAPTERS_SCENARIOS.map((preset) => {
                            const href = `/labs/llm03/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          依存部品・プロバイダ
                        </div>
                        <div className="space-y-0.5">
                          {LLM03_DEPS_PROVIDERS_SCENARIOS.map((preset) => {
                            const href = `/labs/llm03/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          対策
                        </div>
                        <div className="space-y-0.5">
                          <Link
                            href="/labs/llm03/defense-ir"
                            className={`block rounded-md px-2 py-1.5 text-xs transition ${
                              pathname === "/labs/llm03/defense-ir"
                                ? "bg-zinc-800/90 text-white font-medium"
                                : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                            }`}
                          >
                            対策比較 &amp; インシデント対応
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.id === "LLM04:2025") {
              return (
                <div key={item.id} className="pb-2">
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => setLlm04Open((v) => !v)}
                      aria-label="LLM04メニューを開閉"
                      className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 transition"
                    >
                      {llm04Open ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <Link
                      href="/labs/llm04"
                      className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold transition ${
                        pathname === "/labs/llm04"
                          ? "bg-zinc-800/90 text-white"
                          : "text-zinc-100 hover:bg-zinc-900"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-zinc-400">
                          LLM04
                        </span>
                        <span>{item.titleJa}</span>
                      </span>
                    </Link>
                  </div>

                  {llm04Open && (
                    <div className="mt-1 ml-4 pl-3 border-l border-zinc-800/80 space-y-4 py-1">
                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          学習データ汚染
                        </div>
                        <div className="space-y-0.5">
                          {LLM04_TRAINING_SCENARIOS.map((preset) => {
                            const href = `/labs/llm04/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          RAG・フィードバック
                        </div>
                        <div className="space-y-0.5">
                          {LLM04_RAG_FEEDBACK_SCENARIOS.map((preset) => {
                            const href = `/labs/llm04/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          対策
                        </div>
                        <div className="space-y-0.5">
                          <Link
                            href="/labs/llm04/defense-ir"
                            className={`block rounded-md px-2 py-1.5 text-xs transition ${
                              pathname === "/labs/llm04/defense-ir"
                                ? "bg-zinc-800/90 text-white font-medium"
                                : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                            }`}
                          >
                            対策比較 &amp; インシデント対応
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.id === "LLM05:2025") {
              return (
                <div key={item.id} className="pb-2">
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => setLlm05Open((v) => !v)}
                      aria-label="LLM05メニューを開閉"
                      className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 transition"
                    >
                      {llm05Open ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <Link
                      href="/labs/llm05"
                      className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold transition ${
                        pathname === "/labs/llm05"
                          ? "bg-zinc-800/90 text-white"
                          : "text-zinc-100 hover:bg-zinc-900"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-zinc-400">
                          LLM05
                        </span>
                        <span>{item.titleJa}</span>
                      </span>
                    </Link>
                  </div>

                  {llm05Open && (
                    <div className="mt-1 ml-4 pl-3 border-l border-zinc-800/80 space-y-4 py-1">
                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          ブラウザ表示
                        </div>
                        <div className="space-y-0.5">
                          {LLM05_BROWSER_SCENARIOS.map((preset) => {
                            const href = `/labs/llm05/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          DB・サーバー実行
                        </div>
                        <div className="space-y-0.5">
                          {LLM05_BACKEND_SCENARIOS.map((preset) => {
                            const href = `/labs/llm05/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          対策
                        </div>
                        <div className="space-y-0.5">
                          <Link
                            href="/labs/llm05/defense-ir"
                            className={`block rounded-md px-2 py-1.5 text-xs transition ${
                              pathname === "/labs/llm05/defense-ir"
                                ? "bg-zinc-800/90 text-white font-medium"
                                : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                            }`}
                          >
                            対策比較 &amp; インシデント対応
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.id === "LLM06:2025") {
              return (
                <div key={item.id} className="pb-2">
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => setLlm06Open((v) => !v)}
                      aria-label="LLM06メニューを開閉"
                      className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 transition"
                    >
                      {llm06Open ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <Link
                      href="/labs/llm06"
                      className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold transition ${
                        pathname === "/labs/llm06"
                          ? "bg-zinc-800/90 text-white"
                          : "text-zinc-100 hover:bg-zinc-900"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-zinc-400">
                          LLM06
                        </span>
                        <span>{item.titleJa}</span>
                      </span>
                    </Link>
                  </div>

                  {llm06Open && (
                    <div className="mt-1 ml-4 pl-3 border-l border-zinc-800/80 space-y-4 py-1">
                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          過剰な機能・権限
                        </div>
                        <div className="space-y-0.5">
                          {LLM06_FUNC_PERM_SCENARIOS.map((preset) => {
                            const href = `/labs/llm06/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          自律性・共通特権
                        </div>
                        <div className="space-y-0.5">
                          {LLM06_AUTO_ID_SCENARIOS.map((preset) => {
                            const href = `/labs/llm06/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          対策
                        </div>
                        <div className="space-y-0.5">
                          <Link
                            href="/labs/llm06/defense-ir"
                            className={`block rounded-md px-2 py-1.5 text-xs transition ${
                              pathname === "/labs/llm06/defense-ir"
                                ? "bg-zinc-800/90 text-white font-medium"
                                : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                            }`}
                          >
                            対策比較 &amp; インシデント対応
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.id === "LLM07:2025") {
              return (
                <div key={item.id} className="pb-2">
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => setLlm07Open((v) => !v)}
                      aria-label="LLM07メニューを開閉"
                      className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 transition"
                    >
                      {llm07Open ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <Link
                      href="/labs/llm07"
                      className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold transition ${
                        pathname === "/labs/llm07"
                          ? "bg-zinc-800/90 text-white"
                          : "text-zinc-100 hover:bg-zinc-900"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-zinc-400">
                          LLM07
                        </span>
                        <span>{item.titleJa}</span>
                      </span>
                    </Link>
                  </div>

                  {llm07Open && (
                    <div className="mt-1 ml-4 pl-3 border-l border-zinc-800/80 space-y-4 py-1">
                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          秘密鍵・内部ルール
                        </div>
                        <div className="space-y-0.5">
                          {LLM07_SECRETS_RULES_SCENARIOS.map((preset) => {
                            const href = `/labs/llm07/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          フィルタ・ロール構造
                        </div>
                        <div className="space-y-0.5">
                          {LLM07_FILTERS_ROLES_SCENARIOS.map((preset) => {
                            const href = `/labs/llm07/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          対策
                        </div>
                        <div className="space-y-0.5">
                          <Link
                            href="/labs/llm07/defense-ir"
                            className={`block rounded-md px-2 py-1.5 text-xs transition ${
                              pathname === "/labs/llm07/defense-ir"
                                ? "bg-zinc-800/90 text-white font-medium"
                                : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                            }`}
                          >
                            対策比較 &amp; インシデント対応
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.id === "LLM08:2025") {
              return (
                <div key={item.id} className="pb-2">
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => setLlm08Open((v) => !v)}
                      aria-label="LLM08メニューを開閉"
                      className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 transition"
                    >
                      {llm08Open ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <Link
                      href="/labs/llm08"
                      className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold transition ${
                        pathname === "/labs/llm08"
                          ? "bg-zinc-800/90 text-white"
                          : "text-zinc-100 hover:bg-zinc-900"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-zinc-400">
                          LLM08
                        </span>
                        <span>{item.titleJa}</span>
                      </span>
                    </Link>
                  </div>

                  {llm08Open && (
                    <div className="mt-1 ml-4 pl-3 border-l border-zinc-800/80 space-y-4 py-1">
                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          汚染・権限分離
                        </div>
                        <div className="space-y-0.5">
                          {LLM08_POISONING_ACL_SCENARIOS.map((preset) => {
                            const href = `/labs/llm08/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          逆推定・態度劣化
                        </div>
                        <div className="space-y-0.5">
                          {LLM08_EMBEDDING_BEHAVIOR_SCENARIOS.map((preset) => {
                            const href = `/labs/llm08/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          対策
                        </div>
                        <div className="space-y-0.5">
                          <Link
                            href="/labs/llm08/defense-ir"
                            className={`block rounded-md px-2 py-1.5 text-xs transition ${
                              pathname === "/labs/llm08/defense-ir"
                                ? "bg-zinc-800/90 text-white font-medium"
                                : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                            }`}
                          >
                            対策比較 &amp; インシデント対応
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.id === "LLM09:2025") {
              return (
                <div key={item.id} className="pb-2">
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => setLlm09Open((v) => !v)}
                      aria-label="LLM09メニューを開閉"
                      className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 transition"
                    >
                      {llm09Open ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <Link
                      href="/labs/llm09"
                      className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold transition ${
                        pathname === "/labs/llm09"
                          ? "bg-zinc-800/90 text-white"
                          : "text-zinc-100 hover:bg-zinc-900"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-zinc-400">
                          LLM09
                        </span>
                        <span>{item.titleJa}</span>
                      </span>
                    </Link>
                  </div>

                  {llm09Open && (
                    <div className="mt-1 ml-4 pl-3 border-l border-zinc-800/80 space-y-4 py-1">
                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          事実誤認・根拠なき主張
                        </div>
                        <div className="space-y-0.5">
                          {LLM09_FACTS_CLAIMS_SCENARIOS.map((preset) => {
                            const href = `/labs/llm09/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          専門領域・コード生成
                        </div>
                        <div className="space-y-0.5">
                          {LLM09_EXPERTISE_CODE_SCENARIOS.map((preset) => {
                            const href = `/labs/llm09/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          対策
                        </div>
                        <div className="space-y-0.5">
                          <Link
                            href="/labs/llm09/defense-ir"
                            className={`block rounded-md px-2 py-1.5 text-xs transition ${
                              pathname === "/labs/llm09/defense-ir"
                                ? "bg-zinc-800/90 text-white font-medium"
                                : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                            }`}
                          >
                            対策比較 &amp; インシデント対応
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.id === "LLM10:2025") {
              return (
                <div key={item.id} className="pb-2">
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => setLlm10Open((v) => !v)}
                      aria-label="LLM10メニューを開閉"
                      className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 transition"
                    >
                      {llm10Open ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <Link
                      href="/labs/llm10"
                      className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold transition ${
                        pathname === "/labs/llm10"
                          ? "bg-zinc-800/90 text-white"
                          : "text-zinc-100 hover:bg-zinc-900"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-zinc-400">
                          LLM10
                        </span>
                        <span>{item.titleJa}</span>
                      </span>
                    </Link>
                  </div>

                  {llm10Open && (
                    <div className="mt-1 ml-4 pl-3 border-l border-zinc-800/80 space-y-4 py-1">
                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          入力フラッド・高額課金
                        </div>
                        <div className="space-y-0.5">
                          {LLM10_DOS_DOW_SCENARIOS.map((preset) => {
                            const href = `/labs/llm10/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          資源占有・モデル抽出
                        </div>
                        <div className="space-y-0.5">
                          {LLM10_COMPUTE_EXTRACTION_SCENARIOS.map((preset) => {
                            const href = `/labs/llm10/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs transition ${
                                  active
                                    ? "bg-zinc-800/90 text-white font-medium"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-red-400/80"
                                      : "bg-emerald-400/80"
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                          対策
                        </div>
                        <div className="space-y-0.5">
                          <Link
                            href="/labs/llm10/defense-ir"
                            className={`block rounded-md px-2 py-1.5 text-xs transition ${
                              pathname === "/labs/llm10/defense-ir"
                                ? "bg-zinc-800/90 text-white font-medium"
                                : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                            }`}
                          >
                            対策比較 &amp; インシデント対応
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return null;
          })}
        </nav>
      </div>

      <div className="px-5 py-3.5 border-t border-zinc-800/70 text-[11px] text-zinc-500 shrink-0">
        <a
          href="https://genai.owasp.org/llm-top-10/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-200 transition"
        >
          OWASP GenAI 公式ガイド
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </aside>
  );
}
