import { type ReactNode } from "react";

export interface InfoRowProps {
  label: string;
  value: ReactNode;
  className?: string;
  emphasizeValue?: boolean;
}

export function InfoRow({ label, value, emphasizeValue = false, className = "" }: InfoRowProps) {
  return (
    <div
      className={[
        "flex items-center justify-between gap-3 py-2 text-sm",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="text-[var(--fg-neutral-muted)] shrink-0">{label}</span>
      <span
        className={[
          "text-right",
          emphasizeValue
            ? "text-[var(--fg-brand-solid)] font-bold"
            : "text-[var(--fg-neutral-solid)] font-medium",
        ].join(" ")}
      >
        {value}
      </span>
    </div>
  );
}
