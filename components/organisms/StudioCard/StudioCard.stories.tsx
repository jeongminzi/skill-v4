import type { Meta, StoryObj } from "@storybook/react";
import { StudioCard } from "./StudioCard";

const meta = {
  title: "Organisms/StudioCard",
  component: StudioCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  argTypes: { layout: { control: "select", options: ["vertical", "horizontal", "hot"] } },
  args: {
    name: "루미에르 스튜디오",
    rating: 4.8,
    reviewCount: 124,
    price: "₩100,000",
    category: "프로필",
  },
} satisfies Meta<typeof StudioCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = { args: { layout: "vertical" } };
export const Horizontal: Story = { args: { layout: "horizontal" } };
export const Hot: Story = { args: { hot: true, layout: "vertical", name: "선셋 포토랩" } };
export const Best: Story = { args: { best: true, layout: "vertical", name: "블룸 웨딩 스튜디오" } };

export const VerticalGrid: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-3 max-w-md">
      <StudioCard name="루미에르 스튜디오" rating={4.8} reviewCount={124} price="₩100,000" category="프로필" best />
      <StudioCard name="선셋 포토랩" rating={4.6} reviewCount={89} price="₩160,000" category="바디프로필" hot />
      <StudioCard name="블룸 웨딩" rating={4.9} reviewCount={211} price="₩800,000" category="웨딩" />
      <StudioCard name="패밀리 모먼츠" rating={4.7} reviewCount={56} price="₩240,000" category="가족" />
    </div>
  ),
};

export const HorizontalList: Story = {
  render: () => (
    <div className="flex flex-col gap-2 max-w-md">
      <StudioCard layout="horizontal" name="루미에르 스튜디오" rating={4.8} reviewCount={124} price="₩100,000" category="프로필" />
      <StudioCard layout="horizontal" name="선셋 포토랩" rating={4.6} reviewCount={89} price="₩160,000" category="바디프로필" />
      <StudioCard layout="horizontal" name="블룸 웨딩" rating={4.9} reviewCount={211} price="₩800,000" category="웨딩" />
    </div>
  ),
};
