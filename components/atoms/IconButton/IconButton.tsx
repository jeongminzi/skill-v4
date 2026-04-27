"use client";

import { type ButtonHTMLAttributes, forwardRef } from "react";

export type IconButtonVariant = "primary" | "secondary" | "ghost";
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  /** Required for screen readers — describe what the button does. */
  "aria-label": string;
}

const variantClass: Record<IconButtonVariant, string> = {
  primary:
    "bg-[var(--bg-brand-solid)] text-[var(--fg-neutral-inverted)] hover:bg-[var(--bg-brand-solid-pressed)]",
  secondary:
    "bg-[var(--bg-neutral-muted)] text-[var(--fg-neutral-solid)] hover:bg-[var(--bg-neutral-strong)]",
  ghost:
    "bg-transparent text-[var(--fg-neutral-muted)] hover:bg-[var(--bg-neutral-weak)]",
};

const sizeClass: Record<IconButtonSize, string> = {
  sm: "w-8 h-8",
  md: "w-10 h-10",
  lg: "w-12 h-12",
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { variant = "ghost", size = "md", className = "", children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      className={[
        "inline-flex items-center justify-center rounded-[var(--radius-control)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
        variantClass[variant],
        sizeClass[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </button>
  );
});
