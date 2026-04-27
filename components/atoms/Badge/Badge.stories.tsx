import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta = {
  title: "Atoms/Badge",
  component: Badge,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    tone: { control: "select", options: ["neutral", "brand", "critical", "positive", "warning"] },
  },
  args: { children: "BEST" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Brand: Story = { args: { tone: "brand", children: "BEST" } };
export const Critical: Story = { args: { tone: "critical", children: "HOT" } };
export const Positive: Story = { args: { tone: "positive", children: "결제완료" } };
export const Warning: Story = { args: { tone: "warning", children: "확인필요" } };
export const Neutral: Story = { args: { tone: "neutral", children: "대기" } };

export const AllTones: Story = {
  render: () => (
    <div className="flex gap-2 items-center">
      <Badge tone="brand">BEST</Badge>
      <Badge tone="critical">HOT</Badge>
      <Badge tone="positive">결제완료</Badge>
      <Badge tone="warning">확인필요</Badge>
      <Badge tone="neutral">대기</Badge>
    </div>
  ),
};
