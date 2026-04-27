import type { Meta, StoryObj } from "@storybook/react";
import { Calendar, Camera, Heart, Home, User } from "lucide-react";
import { useState } from "react";
import { BottomTabBar } from "./BottomTabBar";

const items = [
  { key: "home", label: "홈", icon: <Home size={20} strokeWidth={1.5} /> },
  { key: "studio", label: "스튜디오", icon: <Camera size={20} strokeWidth={1.5} /> },
  { key: "booking", label: "예약", icon: <Calendar size={20} strokeWidth={1.5} /> },
  { key: "favorite", label: "찜", icon: <Heart size={20} strokeWidth={1.5} /> },
  { key: "mypage", label: "프로필", icon: <User size={20} strokeWidth={1.5} /> },
];

const meta = {
  title: "Organisms/BottomTabBar",
  component: BottomTabBar,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof BottomTabBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: () => {
    const Demo = () => {
      const [active, setActive] = useState("home");
      return (
        <div className="relative h-[200px] bg-[var(--bg-neutral-weak)]">
          <BottomTabBar items={items} active={active} onChange={setActive} />
        </div>
      );
    };
    return <Demo />;
  },
};

export const HiddenOnDetail: Story = {
  name: "Hidden on Depth-2 screens",
  render: () => (
    <div className="relative h-[200px] bg-[var(--bg-neutral-weak)] flex items-center justify-center text-sm text-[var(--fg-neutral-muted)]">
      <span>visible=false → 렌더링 안 됨 (상세/체크아웃 화면)</span>
      <BottomTabBar items={items} active="home" onChange={() => {}} visible={false} />
    </div>
  ),
};
