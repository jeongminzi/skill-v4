import type { Meta, StoryObj } from "@storybook/react";
import { Tag } from "./Tag";

const meta = {
  title: "Atoms/Tag",
  component: Tag,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: { tone: { control: "select", options: ["neutral", "brand"] } },
  args: { children: "프로필" },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = { args: { tone: "neutral" } };
export const Brand: Story = { args: { tone: "brand" } };
export const AllTones: Story = {
  render: () => (
    <div className="flex gap-2">
      <Tag tone="neutral">프로필</Tag>
      <Tag tone="brand">웨딩</Tag>
    </div>
  ),
};
