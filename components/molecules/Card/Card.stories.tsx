import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";

const meta = {
  title: "Molecules/Card",
  component: Card,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  argTypes: {
    elevation: { control: "select", options: ["flat", "raised"] },
    padding: { control: "select", options: ["none", "sm", "md", "lg"] },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Flat: Story = {
  args: { elevation: "flat" },
  render: (args) => (
    <Card {...args} className="max-w-sm">
      <h3 className="text-sm font-bold mb-1">예약 안내</h3>
      <p className="text-xs text-[var(--fg-neutral-muted)]">예약은 24시간 전까지 변경 가능합니다.</p>
    </Card>
  ),
};

export const Raised: Story = {
  args: { elevation: "raised" },
  render: (args) => (
    <Card {...args} className="max-w-sm">
      <h3 className="text-sm font-bold mb-1">알림 활성화</h3>
      <p className="text-xs text-[var(--fg-neutral-muted)]">
        예약 확정 시 푸시 알림을 보내드립니다.
      </p>
    </Card>
  ),
};
