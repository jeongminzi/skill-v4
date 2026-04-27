"use client";

import { type ButtonHTMLAttributes, forwardRef } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

const variantClass: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--bg-brand-solid)] text-[var(--fg-neutral-inverted)] hover:bg-[var(--bg-brand-solid-pressed)] active:bg-[var(--bg-brand-solid-pressed)] disabled:bg-[var(--bg-neutral-strong)] disabled:text-[var(--fg-neutral-disabled)]",
  secondary:
    "bg-[var(--bg-layer-default)] border border-[var(--stroke-neutral-default)] text-[var(--fg-neutral-solid)] hover:bg-[var(--bg-neutral-weak)] disabled:text-[var(--fg-neutral-disabled)] disabled:border-[var(--stroke-neutral-muted)]",
  ghost:
    "bg-transparent text-[var(--fg-neutral-muted)] hover:bg-[var(--bg-neutral-weak)] disabled:text-[var(--fg-neutral-disabled)]",
  destructive:
    "bg-[var(--bg-critical-solid)] text-[var(--fg-neutral-inverted)] hover:bg-[var(--bg-critical-solid)] disabled:bg-[var(--bg-neutral-strong)]",
};

const sizeClass: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-[13px] gap-1.5 rounded-[var(--radius-md)]",
  md: "h-11 px-4 text-sm gap-2 rounded-[var(--radius-control)]",
  lg: "h-12 px-5 text-[15px] gap-2 rounded-[var(--radius-control)]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    loading,
    fullWidth,
    leadingIcon,
    trailingIcon,
    className = "",
    disabled,
    children,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={[
        "inline-flex items-center justify-center font-bold transition-colors disabled:cursor-not-allowed",
        variantClass[variant],
        sizeClass[size],
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {loading ? (
        <span
          aria-hidden
          className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"
        />
      ) : (
        leadingIcon
      )}
      {children}
      {!loading && trailingIcon}
    </button>
  );
});
