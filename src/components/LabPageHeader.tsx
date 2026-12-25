import type { ReactNode } from "react";

interface LabPageHeaderProps {
  owaspId: string;
  sectionLabel: string;
  title: string;
  description?: string;
  badge?: {
    label: string;
    tone: "attack" | "benign" | "planned";
  };
  meta?: string;
  rightSlot?: ReactNode;
  children?: ReactNode;
}

const BADGE_DOT: Record<"attack" | "benign" | "planned", string> = {
  attack: "bg-red-400",
  benign: "bg-emerald-400",
  planned: "bg-zinc-500",
};

export function LabPageHeader({
  owaspId,
  sectionLabel,
  title,
  description,
  badge,
  meta,
  rightSlot,
  children,
}: LabPageHeaderProps) {
  return (
    <header className="space-y-3 pb-7 border-b border-zinc-800/70">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-500">
            <span className="font-mono text-zinc-300">{owaspId}</span>
            <span>/</span>
            <span>{sectionLabel}</span>
            {badge && (
              <span className="inline-flex items-center gap-1.5 ml-1 text-xs font-mono text-zinc-300">
                <span className={`h-2 w-2 rounded-full ${BADGE_DOT[badge.tone]}`} />
                {badge.label}
              </span>
            )}
            {meta && (
              <span className="font-mono text-xs text-zinc-500 hidden sm:inline">
                · {meta}
              </span>
            )}
          </div>

          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50">
            {title}
          </h2>

          {description && (
            <p className="text-base text-zinc-300 leading-7 max-w-3xl">
              {description}
            </p>
          )}
        </div>

        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>

      {children}
    </header>
  );
}
