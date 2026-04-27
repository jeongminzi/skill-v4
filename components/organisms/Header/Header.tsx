"use client";

import { ChevronLeft } from "lucide-react";
import { type ReactNode } from "react";
import { IconButton } from "../../atoms/IconButton";

export type HeaderLeading = "back" | "logo" | "none";

export interface HeaderProps {
  leading?: HeaderLeading;
  title?: string;
  logo?: ReactNode;
  trailing?: ReactNode;
  onBack?: () => void;
  className?: string;
}

export function Header({
  leading = "back",
  title,
  logo,
  trailing,
  onBack,
  className = "",
}: HeaderProps) {
  return (
    <header
      className={[
        "flex items-center justify-between gap-3 h-14 px-3 bg-[var(--bg-layer-default)] border-b border-[var(--stroke-neutral-muted)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center gap-2 min-w-0">
        {leading === "back" ? (
          <IconButton aria-label="뒤로" variant="ghost" size="md" onClick={onBack}>
            <ChevronLeft size={22} strokeWidth={1.5} />
          </IconButton>
        ) : null}
        {leading === "logo" && logo ? <span className="shrink-0">{logo}</span> : null}
        {title ? (
          <h1 className="text-base font-bold text-[var(--fg-neutral-solid)] truncate">{title}</h1>
        ) : null}
      </div>
      {trailing ? <div className="flex items-center gap-1 shrink-0">{trailing}</div> : null}
    </header>
  );
}
