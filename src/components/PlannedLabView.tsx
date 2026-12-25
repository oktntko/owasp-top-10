import { ExternalLink } from "lucide-react";
import Link from "next/link";
import type { OwaspCategory } from "@/lib/owasp/types";
import { LabPageHeader } from "./LabPageHeader";

interface PlannedLabViewProps {
  category: OwaspCategory;
}

export function PlannedLabView({ category }: PlannedLabViewProps) {
  return (
    <div className="w-full space-y-8">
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
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition"
          >
            OWASP公式ページ
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        }
      />

      <div className="space-y-6">
        <div className="space-y-2.5">
          <h3 className="text-sm font-medium uppercase tracking-wider text-zinc-500">
            想定している検証シナリオ
          </h3>
          <ul className="space-y-2.5 text-base text-zinc-300 leading-relaxed">
            {category.subScenarios.map((s) => (
              <li
                key={s}
                className="pl-3.5 border-l-2 border-zinc-800 py-1"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>

        {category.plannedLabNote && (
          <p className="rounded-lg bg-zinc-900/50 px-4 py-3 text-sm text-zinc-400 leading-relaxed">
            設計メモ: {category.plannedLabNote}
          </p>
        )}

        <div>
          <Link
            href="/labs/llm01/direct-secret-extraction"
            className="inline-flex items-center rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-white transition"
          >
            LLM01:2025 Prompt Injection ラボへ戻る
          </Link>
        </div>
      </div>
    </div>
  );
}
