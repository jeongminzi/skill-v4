import { type HTMLAttributes } from "react";

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
}

export function Divider({ orientation = "horizontal", className = "", ...rest }: DividerProps) {
  const base =
    orientation === "horizontal"
      ? "w-full h-px"
      : "h-full w-px self-stretch";
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={["bg-[var(--stroke-neutral-default)]", base, className].filter(Boolean).join(" ")}
      {...rest}
    />
  );
}
