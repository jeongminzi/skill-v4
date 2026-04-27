import type { Meta, StoryObj } from "@storybook/react";
import { Divider } from "./Divider";

const meta = {
  title: "Atoms/Divider",
  component: Divider,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  argTypes: { orientation: { control: "select", options: ["horizontal", "vertical"] } },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: () => (
    <div className="w-64">
      <p className="text-sm text-[var(--fg-neutral-muted)] mb-3">위 콘텐츠</p>
      <Divider />
      <p className="text-sm text-[var(--fg-neutral-muted)] mt-3">아래 콘텐츠</p>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="flex items-center h-12 gap-3">
      <span className="text-sm">왼쪽</span>
      <Divider orientation="vertical" />
      <span className="text-sm">오른쪽</span>
    </div>
  ),
};
