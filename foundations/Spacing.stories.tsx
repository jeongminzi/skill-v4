import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Foundations/Spacing",
  parameters: { layout: "padded" },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

const STEPS: Array<[string, string]> = [
  ["space-0", "0"],
  ["space-1", "4px"],
  ["space-2", "8px"],
  ["space-3", "12px"],
  ["space-4", "16px"],
  ["space-5", "20px"],
  ["space-6", "24px"],
  ["space-8", "32px"],
  ["space-10", "40px"],
  ["space-12", "48px"],
  ["space-16", "64px"],
];

export const Scale: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-3 max-w-xl">
      {STEPS.map(([name, label]) => (
        <div key={name} className="flex items-center gap-3">
          <code className="text-xs font-mono w-24 text-[var(--fg-neutral-muted)]">--{name}</code>
          <div
            className="bg-[var(--bg-brand-muted)] h-4 rounded-[var(--radius-sm)]"
            style={{ width: `var(--${name})` }}
          />
          <span className="text-xs text-[var(--fg-neutral-subtle)]">{label}</span>
        </div>
      ))}
    </div>
  ),
};
