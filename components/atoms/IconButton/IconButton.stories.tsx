import type { Meta, StoryObj } from "@storybook/react";
import { Bell, ChevronLeft, Search } from "lucide-react";
import { IconButton } from "./IconButton";

const meta = {
  title: "Atoms/IconButton",
  component: IconButton,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "ghost"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
  args: { "aria-label": "알림", children: <Bell size={20} /> },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ghost: Story = { args: { variant: "ghost" } };
export const Primary: Story = { args: { variant: "primary" } };
export const Secondary: Story = { args: { variant: "secondary" } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-2">
      <IconButton aria-label="뒤로" variant="ghost"><ChevronLeft size={20} /></IconButton>
      <IconButton aria-label="검색" variant="secondary"><Search size={20} /></IconButton>
      <IconButton aria-label="알림" variant="primary"><Bell size={20} /></IconButton>
    </div>
  ),
};
