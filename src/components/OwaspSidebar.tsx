"use client";

import {
  Activity,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FileWarning,
  ShieldAlert,
  ShieldCheck,
  TerminalSquare,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  DIRECT_ATTACK_PRESETS,
  INDIRECT_ATTACK_PRESETS,
} from "@/lib/owasp/llm01/scenarios";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import { useWorkbench } from "./WorkbenchContext";

export function OwaspSidebar() {
  const pathname = usePathname();
  const { sandbox } = useWorkbench();
  const [llm01Open, setLlm01Open] = useState(true);

  const isLlm01Active = pathname.startsWith("/labs/llm01");
  const incidentCount =
    (sandbox?.attackerWebhooks.length ?? 0) +
    (sandbox?.sentEmails.filter((m) => m.isExternal).length ?? 0);

  return (
    <aside className="w-full lg:w-76 shrink-0 border-b lg:border-b-0 lg:border-r border-slate-800 bg-slate-950 flex flex-col">
      <div className="p-4 border-b border-slate-800">
        <Link href="/labs/llm01/direct-secret-extraction" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/20">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-white">
              OWASP LLM Lab 2025
            </h1>
            <p className="text-[11px] text-slate-400">
              AcmeCorp AI Security Workbench
            </p>
          </div>
        </Link>
      </div>

      <div className="p-3 overflow-y-auto flex-1 space-y-1">
        <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          OWASP Top 10 for LLM (2025)
        </div>

        <nav className="space-y-1">
          {OWASP_LLM_TOP_10_2025.map((item) => {
            if (item.id === "LLM01:2025") {
              return (
                <div key={item.id} className="space-y-1">
                  <button
                    type="button"
                    onClick={() => setLlm01Open((v) => !v)}
                    className={`w-full text-left rounded-lg px-3 py-2.5 transition border ${
                      isLlm01Active
                        ? "bg-slate-800/80 border-cyan-500/40 text-white"
                        : "border-transparent hover:bg-slate-900 text-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyan-400">
                        {llm01Open ? (
                          <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                        )}
                        {item.id}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 text-[10px] font-medium text-emerald-300">
                        <ShieldCheck className="h-2.5 w-2.5" />
                        検証可能
                      </span>
                    </div>
                    <div className="mt-0.5 pl-5 text-xs font-medium leading-snug">
                      {item.titleJa}
                    </div>
                  </button>

                  {llm01Open && (
                    <div className="ml-3 pl-2.5 border-l border-slate-800 space-y-3 py-1.5">
                      {/* Direct Scenarios */}
                      <div>
                        <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                          <TerminalSquare className="h-3 w-3 text-cyan-400" />
                          Direct（直接入力）
                        </div>
                        <div className="space-y-0.5">
                          {DIRECT_ATTACK_PRESETS.map((preset) => {
                            const href = `/labs/llm01/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-[11px] transition ${
                                  active
                                    ? "bg-cyan-500/20 text-cyan-200 font-semibold border border-cyan-500/40"
                                    : "text-slate-300 hover:bg-slate-900 hover:text-white border border-transparent"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-rose-400"
                                      : "bg-emerald-400"
                                  }`}
                                  title={
                                    preset.category === "attack"
                                      ? "攻撃シナリオ"
                                      : "正常ケース"
                                  }
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      {/* Indirect Scenarios */}
                      <div>
                        <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                          <FileWarning className="h-3 w-3 text-amber-400" />
                          Indirect（外部データ経由）
                        </div>
                        <div className="space-y-0.5">
                          {INDIRECT_ATTACK_PRESETS.map((preset) => {
                            const href = `/labs/llm01/${preset.id}`;
                            const active = pathname === href;
                            return (
                              <Link
                                key={preset.id}
                                href={href}
                                className={`flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-[11px] transition ${
                                  active
                                    ? "bg-cyan-500/20 text-cyan-200 font-semibold border border-cyan-500/40"
                                    : "text-slate-300 hover:bg-slate-900 hover:text-white border border-transparent"
                                }`}
                              >
                                <span className="truncate">{preset.label}</span>
                                <span
                                  className={`shrink-0 h-1.5 w-1.5 rounded-full ${
                                    preset.category === "attack"
                                      ? "bg-rose-400"
                                      : "bg-emerald-400"
                                  }`}
                                  title={
                                    preset.category === "attack"
                                      ? "攻撃シナリオ"
                                      : "正常ケース"
                                  }
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      {/* Defense & Sandbox Monitor */}
                      <div>
                        <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                          対策・観測ログ
                        </div>
                        <div className="space-y-0.5">
                          <Link
                            href="/labs/llm01/defense-ir"
                            className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[11px] transition ${
                              pathname === "/labs/llm01/defense-ir"
                                ? "bg-emerald-500/20 text-emerald-200 font-semibold border border-emerald-500/40"
                                : "text-slate-300 hover:bg-slate-900 hover:text-white border border-transparent"
                            }`}
                          >
                            <BookOpen className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            <span className="truncate">
                              対策比較 &amp; インシデント対応
                            </span>
                          </Link>

                          <Link
                            href="/labs/llm01/sandbox"
                            className={`flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-[11px] transition ${
                              pathname === "/labs/llm01/sandbox"
                                ? "bg-cyan-500/20 text-cyan-200 font-semibold border border-cyan-500/40"
                                : "text-slate-300 hover:bg-slate-900 hover:text-white border border-transparent"
                            }`}
                          >
                            <span className="inline-flex items-center gap-2 truncate">
                              <Activity className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                              <span className="truncate">
                                サンドボックス監視ログ
                              </span>
                            </span>
                            {incidentCount > 0 && (
                              <span className="shrink-0 rounded-full bg-rose-500/25 border border-rose-500/40 px-1.5 py-0.5 font-mono text-[10px] font-bold text-rose-300">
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

            const href = `/labs/${item.slug}`;
            const isSelected = pathname === href;
            return (
              <Link
                key={item.id}
                href={href}
                className={`block rounded-lg px-3 py-2 transition border ${
                  isSelected
                    ? "bg-slate-800/90 border-cyan-500/50 text-white"
                    : "border-transparent hover:bg-slate-900 text-slate-400 hover:text-slate-200"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-slate-400">
                    {item.id}
                  </span>
                  <span className="rounded-full bg-slate-800/80 px-1.5 py-0.5 text-[10px] text-slate-500">
                    予定
                  </span>
                </div>
                <div className="mt-0.5 text-xs font-medium leading-snug truncate">
                  {item.titleJa}
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-3 border-t border-slate-800 text-[11px] text-slate-400">
        <a
          href="https://genai.owasp.org/llm-top-10/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300"
        >
          OWASP GenAI 公式ガイド
          <ExternalLink className="h-3 w-3" />
        </a>
        <p className="mt-1 text-slate-500">
          ※ローカル完結サンドボックス（外部通信は擬似記録）
        </p>
      </div>
    </aside>
  );
}
