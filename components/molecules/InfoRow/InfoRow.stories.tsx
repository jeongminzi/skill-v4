import type { Meta, StoryObj } from "@storybook/react";
import { InfoRow } from "./InfoRow";

const meta = {
  title: "Molecules/InfoRow",
  component: InfoRow,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: { label: "예약일시", value: "2026.05.10 (토) 14:00" },
} satisfies Meta<typeof InfoRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Emphasized: Story = { args: { label: "총 결제 금액", value: "₩100,000", emphasizeValue: true } };

export const Stack: Story = {
  render: () => (
    <div className="w-80 divide-y divide-[var(--stroke-neutral-muted)]">
      <InfoRow label="스튜디오" value="루미에르 스튜디오" />
      <InfoRow label="예약일시" value="2026.05.10 (토) 14:00" />
      <InfoRow label="촬영시간" value="2시간" />
      <InfoRow label="결제수단" value="카카오페이" />
      <InfoRow label="총 결제 금액" value="₩100,000" emphasizeValue />
    </div>
  ),
};
