"use client";

import { ExternalLink, ShieldAlert, ShieldCheck } from "lucide-react";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import type { OwaspId } from "@/lib/owasp/types";

interface OwaspSidebarProps {
  selectedId: OwaspId;
  onSelect: (id: OwaspId) => void;
}

export function OwaspSidebar({ selectedId, onSelect }: OwaspSidebarProps) {
  return (
    <aside className="w-full lg:w-72 shrink-0 border-b lg:border-b-0 lg:border-r border-slate-800 bg-slate-950 flex flex-col">
      <div className="p-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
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
        </div>
      </div>

      <div className="p-3 overflow-y-auto flex-1">
        <div className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          OWASP Top 10 for LLM (2025)
        </div>
        <nav className="space-y-1">
          {OWASP_LLM_TOP_10_2025.map((item) => {
            const isSelected = item.id === selectedId;
            const isActive = item.status === "active";
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                className={`w-full text-left rounded-lg px-3 py-2.5 transition border ${
                  isSelected
                    ? "bg-slate-800/90 border-cyan-500/50 text-white"
                    : "border-transparent hover:bg-slate-900 text-slate-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-cyan-400">
                    {item.id}
                  </span>
                  {isActive ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 text-[10px] font-medium text-emerald-300">
                      <ShieldCheck className="h-2.5 w-2.5" />
                      検証可能
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400">
                      拡張予定
                    </span>
                  )}
                </div>
                <div className="mt-0.5 text-xs font-medium leading-snug">
                  {item.titleJa}
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  {item.titleEn}
                </div>
              </button>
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
          ※本アプリは学習・検証目的のローカル完結サンドボックスです。外部通信はすべて擬似記録されます。
        </p>
      </div>
    </aside>
  );
}
