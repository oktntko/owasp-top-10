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

const BADGE_STYLES: Record<"attack" | "benign" | "planned", string> = {
  attack: "bg-rose-500/20 text-rose-300 border-rose-500/30",
  benign: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  planned: "bg-amber-500/15 text-amber-300 border-amber-500/30",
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
    <header className="space-y-2">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded bg-cyan-500/15 border border-cyan-500/30 px-2 py-0.5 font-mono font-semibold text-cyan-300">
              {owaspId}
            </span>
            <span className="text-slate-500">/</span>
            <span className="text-slate-300 font-medium">{sectionLabel}</span>
            {badge && (
              <span
                className={`ml-0.5 rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${BADGE_STYLES[badge.tone]}`}
              >
                {badge.label}
              </span>
            )}
            {meta && (
              <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
                · {meta}
              </span>
            )}
          </div>

          <h2 className="text-xl font-bold text-white">{title}</h2>

          {description && (
            <p className="text-sm text-slate-300 leading-relaxed">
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
