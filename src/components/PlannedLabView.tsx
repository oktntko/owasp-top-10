import { ExternalLink, Layers } from "lucide-react";
import Link from "next/link";
import type { OwaspCategory } from "@/lib/owasp/types";
import { LabPageHeader } from "./LabPageHeader";

interface PlannedLabViewProps {
  category: OwaspCategory;
}

export function PlannedLabView({ category }: PlannedLabViewProps) {
  return (
    <div className="w-full space-y-6">
      <LabPageHeader
        owaspId={category.id}
        sectionLabel={category.titleEn}
        title={category.titleJa}
        description={category.summaryJa}
        badge={{ label: "PLANNED", tone: "planned" }}
        rightSlot={
          <a
            href={category.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-cyan-300 hover:bg-slate-700"
          >
            OWASP公式ページを見る
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        }
      />

      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 space-y-5">
        <div>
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
          <div className="rounded-lg border border-cyan-500/20 bg-cyan-950/20 p-3.5 text-xs text-cyan-200">
            <strong>設計メモ:</strong> {category.plannedLabNote}
          </div>
        )}

        <div>
          <Link
            href="/labs/llm01/direct-secret-extraction"
            className="inline-flex items-center rounded-lg bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500 transition"
          >
            実装済みの LLM01:2025 Prompt Injection ラボへ戻る
          </Link>
        </div>
      </div>
    </div>
  );
}
