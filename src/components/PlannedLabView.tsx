"use client";

import { Construction, ExternalLink, Layers } from "lucide-react";
import type { OwaspCategory } from "@/lib/owasp/types";

interface PlannedLabViewProps {
  category: OwaspCategory;
  onJumpToLlm01: () => void;
}

export function PlannedLabView({
  category,
  onJumpToLlm01,
}: PlannedLabViewProps) {
  return (
    <div className="max-w-4xl space-y-6">
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
              <Construction className="h-3.5 w-3.5" />
              拡張モジュール予定（基盤対応済）
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white">
              {category.id} — {category.titleJa}
            </h2>
            <p className="text-sm text-slate-400">{category.titleEn}</p>
          </div>
          <a
            href={category.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-cyan-300 hover:bg-slate-700"
          >
            OWASP公式ページを見る
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          {category.summaryJa}
        </p>

        <div className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            想定している検証シナリオ
          </h3>
          <ul className="mt-2 space-y-2">
            {category.subScenarios.map((s) => (
              <li
                key={s}
                className="flex items-start gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3.5 py-2.5 text-sm text-slate-200"
              >
                <Layers className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        {category.plannedLabNote && (
          <div className="mt-4 rounded-lg border border-cyan-500/20 bg-cyan-950/20 p-3.5 text-xs text-cyan-200">
            <strong>設計メモ:</strong> {category.plannedLabNote}
          </div>
        )}

        <div className="mt-6 rounded-lg border border-slate-800 bg-slate-950 p-4 text-xs text-slate-400 space-y-1.5">
          <div className="font-semibold text-slate-200">
            このモジュールを追加する際の共通パターン
          </div>
          <p>
            <code>src/lib/owasp/{category.id.slice(0, 5).toLowerCase()}/</code>{" "}
            に <code>scenarios.ts</code>・<code>guardrails.ts</code>・
            <code>engine.ts</code> を追加し、
            <code>src/app/api/labs/{category.id.slice(0, 5).toLowerCase()}/run/route.ts</code>{" "}
            を接続するだけで、共通の X-Ray・比較ビュー・サンドボックス監視をそのまま再利用できます。
          </p>
        </div>

        <div className="mt-5">
          <button
            type="button"
            onClick={onJumpToLlm01}
            className="rounded-lg bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500 transition"
          >
            実装済みの LLM01:2025 Prompt Injection ラボへ戻る
          </button>
        </div>
      </div>
    </div>
  );
}
