import type { Meta, StoryObj } from "@storybook/react";
import { Camera, Heart, Sparkles, Users } from "lucide-react";
import { CategoryCircle } from "./CategoryCircle";

const meta = {
  title: "Molecules/CategoryCircle",
  component: CategoryCircle,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { label: "프로필", icon: <Camera size={24} strokeWidth={1.5} /> },
} satisfies Meta<typeof CategoryCircle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inactive: Story = {};
export const Active: Story = { args: { active: true } };

export const Group: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="flex gap-3 overflow-x-auto">
      <CategoryCircle active label="프로필" icon={<Camera size={24} strokeWidth={1.5} />} />
      <CategoryCircle label="웨딩" icon={<Heart size={24} strokeWidth={1.5} />} />
      <CategoryCircle label="가족" icon={<Users size={24} strokeWidth={1.5} />} />
      <CategoryCircle label="브랜드" icon={<Sparkles size={24} strokeWidth={1.5} />} />
    </div>
  ),
};
