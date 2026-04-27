import type { Meta, StoryObj } from "@storybook/react";
import { KeywordPill } from "./KeywordPill";

const meta = {
  title: "Molecules/KeywordPill",
  component: KeywordPill,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { children: "프로필" },
} satisfies Meta<typeof KeywordPill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inactive: Story = {};
export const Active: Story = { args: { active: true } };

export const Group: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="flex gap-2 flex-wrap">
      {["프로필", "웨딩", "바디프로필", "가족", "반려동물", "비즈니스"].map((k, i) => (
        <KeywordPill key={k} active={i === 0}>
          {k}
        </KeywordPill>
      ))}
    </div>
  ),
};
