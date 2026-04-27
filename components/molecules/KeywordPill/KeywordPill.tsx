"use client";

import { type ButtonHTMLAttributes } from "react";

export interface KeywordPillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function KeywordPill({ active = false, className = "", children, ...rest }: KeywordPillProps) {
  return (
    <button
      type="button"
      className={[
        "inline-flex items-center whitespace-nowrap text-xs font-medium px-3 py-1 rounded-[var(--radius-pill)] transition-colors",
        active
          ? "bg-[var(--bg-brand-solid)] text-[var(--fg-neutral-inverted)] border border-[var(--stroke-brand-solid)]"
          : "bg-[var(--bg-layer-default)] text-[var(--fg-brand-solid)] border-[1.5px] border-[var(--stroke-brand-solid)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </button>
  );
}
