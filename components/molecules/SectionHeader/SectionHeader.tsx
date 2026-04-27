import { type ReactNode } from "react";

export interface SectionHeaderProps {
  title: string;
  caption?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({ title, caption, action, className = "" }: SectionHeaderProps) {
  return (
    <div
      className={[
        "flex items-center justify-between gap-3",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="min-w-0">
        {caption ? (
          <p className="text-[11px] text-[var(--fg-neutral-subtle)] font-medium mb-0.5">{caption}</p>
        ) : null}
        <h2 className="text-base font-bold text-[var(--fg-neutral-solid)] truncate">{title}</h2>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
