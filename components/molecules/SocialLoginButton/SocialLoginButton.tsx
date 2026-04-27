"use client";

import { type ButtonHTMLAttributes } from "react";

export type SocialProvider = "kakao" | "naver" | "google";

export interface SocialLoginButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  provider: SocialProvider;
}

/**
 * Social login color overrides are intentionally raw — they reproduce each
 * provider's brand identity, which the design system does not own.
 */
const providerClass: Record<SocialProvider, string> = {
  kakao:  "bg-[#FEE500] text-[#191919]",
  naver:  "bg-[#03C75A] text-white",
  google: "bg-[var(--bg-layer-default)] border border-[var(--stroke-neutral-default)] text-[var(--fg-neutral-muted)]",
};

const providerLabel: Record<SocialProvider, string> = {
  kakao:  "카카오로 시작하기",
  naver:  "네이버로 시작하기",
  google: "구글로 시작하기",
};

const providerEmoji: Record<SocialProvider, string> = {
  kakao:  "💬",
  naver:  "N",
  google: "G",
};

export function SocialLoginButton({
  provider,
  className = "",
  children,
  ...rest
}: SocialLoginButtonProps) {
  return (
    <button
      type="button"
      className={[
        "w-full h-11 rounded-[var(--radius-control)] inline-flex items-center justify-center gap-2 text-sm font-bold transition-opacity hover:opacity-90",
        providerClass[provider],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      <span aria-hidden className="font-bold">
        {providerEmoji[provider]}
      </span>
      {children ?? providerLabel[provider]}
    </button>
  );
}
