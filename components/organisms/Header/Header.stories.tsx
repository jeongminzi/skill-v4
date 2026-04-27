import type { Meta, StoryObj } from "@storybook/react";
import { Bell, Search } from "lucide-react";
import { Header } from "./Header";
import { IconButton } from "../../atoms/IconButton";

const meta = {
  title: "Organisms/Header",
  component: Header,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  argTypes: {
    leading: { control: "select", options: ["back", "logo", "none"] },
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BackWithTitle: Story = { args: { leading: "back", title: "예약 상세" } };

export const LogoWithActions: Story = {
  args: {
    leading: "logo",
    logo: <span className="text-base font-bold text-[var(--fg-brand-solid)]">포토팟</span>,
    trailing: (
      <>
        <IconButton aria-label="검색" variant="ghost"><Search size={20} /></IconButton>
        <IconButton aria-label="알림" variant="ghost"><Bell size={20} /></IconButton>
      </>
    ),
  },
};

export const TitleOnly: Story = { args: { leading: "none", title: "스튜디오 검색" } };
