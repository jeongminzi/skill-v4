"use client";

import { type ReactNode } from "react";

export interface BottomTabItem {
  key: string;
  label: string;
  icon: ReactNode;
}

export interface BottomTabBarProps {
  items: BottomTabItem[];
  active: string;
  onChange: (key: string) => void;
  /**
   * Set to false on depth-2+ screens (detail / checkout / sub-settings).
   * The component returns null instead of rendering — consumers don't need to
   * wrap with `{!isDetail && <BottomTabBar … />}`.
   */
  visible?: boolean;
  className?: string;
}

export function BottomTabBar({
  items,
  active,
  onChange,
  visible = true,
  className = "",
}: BottomTabBarProps) {
  if (!visible) return null;
  return (
    <nav
      className={[
        "fixed bottom-0 left-0 right-0 bg-[var(--bg-layer-default)] border-t border-[var(--stroke-neutral-muted)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <ul className="flex justify-around items-stretch h-16">
        {items.map((item) => {
          const isActive = item.key === active;
          return (
            <li key={item.key} className="flex-1">
              <button
                type="button"
                onClick={() => onChange(item.key)}
                className={[
                  "w-full h-full flex flex-col items-center justify-center gap-1 transition-colors",
                  isActive
                    ? "text-[var(--fg-brand-solid)]"
                    : "text-[var(--fg-neutral-subtle)] hover:text-[var(--fg-neutral-muted)]",
                ].join(" ")}
                aria-current={isActive ? "page" : undefined}
              >
                <span className="shrink-0">{item.icon}</span>
                <span className="text-[11px] font-medium">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
