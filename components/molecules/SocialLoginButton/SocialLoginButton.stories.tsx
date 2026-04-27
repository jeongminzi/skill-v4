import type { Meta, StoryObj } from "@storybook/react";
import { SocialLoginButton } from "./SocialLoginButton";

const meta = {
  title: "Molecules/SocialLoginButton",
  component: SocialLoginButton,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  argTypes: {
    provider: { control: "select", options: ["kakao", "naver", "google"] },
  },
  args: { provider: "kakao" },
} satisfies Meta<typeof SocialLoginButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Kakao: Story = { args: { provider: "kakao" } };
export const Naver: Story = { args: { provider: "naver" } };
export const Google: Story = { args: { provider: "google" } };

export const Stack: Story = {
  render: () => (
    <div className="w-72 flex flex-col gap-2">
      <SocialLoginButton provider="kakao" />
      <SocialLoginButton provider="naver" />
      <SocialLoginButton provider="google" />
    </div>
  ),
};
