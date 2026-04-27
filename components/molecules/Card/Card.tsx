import { type HTMLAttributes } from "react";

export type CardElevation = "flat" | "raised";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevation?: CardElevation;
  padding?: "none" | "sm" | "md" | "lg";
}

const paddingClass = {
  none: "",
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
} as const;

export function Card({
  elevation = "flat",
  padding = "md",
  className = "",
  children,
  ...rest
}: CardProps) {
  const elevationClass =
    elevation === "raised"
      ? "shadow-[var(--shadow-card)] border-[var(--stroke-neutral-muted)]"
      : "border-[var(--stroke-neutral-muted)]";
  return (
    <div
      className={[
        "bg-[var(--bg-layer-default)] rounded-[var(--radius-card)] border",
        elevationClass,
        paddingClass[padding],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </div>
  );
}
