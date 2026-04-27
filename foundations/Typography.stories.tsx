import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Foundations/Typography",
  parameters: { layout: "padded" },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

export const Scale: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-3 max-w-xl text-[var(--fg-neutral-solid)]">
      <Sample label="Display / 32px / 700" className="text-[32px] font-bold" />
      <Sample label="Heading XL / 24px / 700" className="text-2xl font-bold" />
      <Sample label="Heading LG / 20px / 700" className="text-xl font-bold" />
      <Sample label="Heading MD / 18px / 700" className="text-lg font-bold" />
      <Sample label="Heading SM / 16px / 700" className="text-base font-bold" />
      <Sample label="Body LG / 16px / 400" className="text-base" />
      <Sample label="Body MD / 14px / 400" className="text-sm" />
      <Sample label="Body SM / 13px / 400" className="text-[13px]" />
      <Sample label="Label MD / 12px / 500" className="text-xs font-medium" />
      <Sample label="Label SM / 11px / 500" className="text-[11px] font-medium" />
    </div>
  ),
};

function Sample({ label, className }: { label: string; className: string }) {
  return (
    <div className="flex items-baseline gap-3 border-b border-[var(--stroke-neutral-muted)] pb-2">
      <span className={className}>포토팟 스튜디오 예약</span>
      <span className="text-[11px] text-[var(--fg-neutral-subtle)]">{label}</span>
    </div>
  );
}
