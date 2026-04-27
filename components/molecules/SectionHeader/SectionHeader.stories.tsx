import type { Meta, StoryObj } from "@storybook/react";
import { SectionHeader } from "./SectionHeader";

const meta = {
  title: "Molecules/SectionHeader",
  component: SectionHeader,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: { title: "추천 스튜디오" },
} satisfies Meta<typeof SectionHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TitleOnly: Story = {};
export const WithCaption: Story = {
  args: { caption: "이번 주 인기", title: "추천 스튜디오" },
};
export const WithAction: Story = {
  args: {
    title: "예약 내역",
    action: (
      <button className="text-xs text-[var(--fg-brand-solid)] font-medium">
        더보기
      </button>
    ),
  },
};
