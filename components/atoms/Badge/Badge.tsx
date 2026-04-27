import { type HTMLAttributes } from "react";

export type BadgeTone = "neutral" | "brand" | "critical" | "positive" | "warning";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const toneClass: Record<BadgeTone, string> = {
  neutral:  "bg-[var(--bg-neutral-muted)] text-[var(--fg-neutral-muted)]",
  brand:    "bg-[var(--bg-brand-solid)]    text-[var(--fg-neutral-inverted)]",
  critical: "bg-[var(--bg-critical-solid)] text-[var(--fg-neutral-inverted)]",
  positive: "bg-[var(--bg-positive-weak)]  text-[var(--fg-positive-solid)]",
  warning:  "bg-[var(--bg-warning-weak)]   text-[var(--fg-warning-solid)]",
};

export function Badge({ tone = "brand", className = "", children, ...rest }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center font-bold rounded-[var(--radius-sm)] px-2 py-0.5 text-[10px]",
        toneClass[tone],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </span>
  );
}
