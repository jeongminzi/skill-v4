import { type HTMLAttributes } from "react";

export type TagTone = "neutral" | "brand";

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: TagTone;
}

const toneClass: Record<TagTone, string> = {
  neutral: "bg-[var(--bg-neutral-muted)] text-[var(--fg-neutral-muted)]",
  brand:   "bg-[var(--bg-brand-weak)]    text-[var(--fg-brand-solid)]",
};

export function Tag({ tone = "neutral", className = "", children, ...rest }: TagProps) {
  return (
    <span
      className={[
        "inline-flex items-center px-2 py-0.5 rounded-[var(--radius-pill)] text-[11px] font-medium",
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
