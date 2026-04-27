"use client";

import { type ButtonHTMLAttributes } from "react";

export interface CategoryCircleProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  label: string;
  icon: React.ReactNode;
}

export function CategoryCircle({
  active = false,
  label,
  icon,
  className = "",
  ...rest
}: CategoryCircleProps) {
  return (
    <button
      type="button"
      className={["flex flex-col items-center gap-1.5 shrink-0", className].filter(Boolean).join(" ")}
      {...rest}
    >
      <span
        className={[
          "w-14 h-14 rounded-full border-2 flex items-center justify-center text-2xl transition-colors",
          active
            ? "border-[var(--stroke-brand-solid)] bg-[var(--bg-brand-weak)]"
            : "border-[var(--stroke-neutral-default)] bg-[var(--bg-layer-default)]",
        ].join(" ")}
      >
        {icon}
      </span>
      <span
        className={[
          "text-[11px]",
          active ? "text-[var(--fg-brand-solid)] font-bold" : "text-[var(--fg-neutral-muted)]",
        ].join(" ")}
      >
        {label}
      </span>
    </button>
  );
}
