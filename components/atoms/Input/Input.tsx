"use client";

import { type InputHTMLAttributes, forwardRef } from "react";

export type InputSize = "sm" | "md";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  inputSize?: InputSize;
  invalid?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

const sizeClass: Record<InputSize, string> = {
  sm: "h-9 text-[13px] px-3",
  md: "h-11 text-sm px-3.5",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { inputSize = "md", invalid, leadingIcon, trailingIcon, className = "", disabled, ...rest },
  ref,
) {
  const borderClass = invalid
    ? "border-[var(--stroke-critical-solid)]"
    : "border-[var(--stroke-neutral-default)] focus-within:border-[var(--stroke-brand-solid)]";

  return (
    <div
      className={[
        "inline-flex items-center gap-2 w-full bg-[var(--bg-layer-default)] border rounded-[var(--radius-control)] transition-colors",
        borderClass,
        disabled ? "opacity-60" : "",
        sizeClass[inputSize],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {leadingIcon ? <span className="text-[var(--fg-neutral-subtle)] shrink-0">{leadingIcon}</span> : null}
      <input
        ref={ref}
        disabled={disabled}
        className="flex-1 bg-transparent outline-none placeholder:text-[var(--fg-neutral-subtle)] text-[var(--fg-neutral-solid)]"
        {...rest}
      />
      {trailingIcon ? <span className="text-[var(--fg-neutral-subtle)] shrink-0">{trailingIcon}</span> : null}
    </div>
  );
});
