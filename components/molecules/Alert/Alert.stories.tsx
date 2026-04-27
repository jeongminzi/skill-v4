import type { Meta, StoryObj } from "@storybook/react";
import { Alert } from "./Alert";

const meta = {
  title: "Molecules/Alert",
  component: Alert,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  argTypes: {
    tone: { control: "select", options: ["informative", "positive", "warning", "critical"] },
  },
  args: { title: "예약이 확정되었습니다", children: "스튜디오에 예약 확정 알림을 보냈습니다." },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Informative: Story = { args: { tone: "informative", title: "안내", children: "예약은 24시간 전까지 변경 가능합니다." } };
export const Positive: Story = { args: { tone: "positive" } };
export const Warning: Story = { args: { tone: "warning", title: "확인 필요", children: "촬영 시작 24시간 이내에는 50% 환불만 가능합니다." } };
export const Critical: Story = { args: { tone: "critical", title: "예약 실패", children: "선택한 시간대는 이미 예약되었습니다." } };

export const AllTones: Story = {
  render: () => (
    <div className="flex flex-col gap-3 max-w-md">
      <Alert tone="informative" title="안내">예약은 24시간 전까지 변경 가능합니다.</Alert>
      <Alert tone="positive" title="예약 확정">스튜디오에 예약 확정 알림을 보냈습니다.</Alert>
      <Alert tone="warning" title="확인 필요">촬영 24시간 이내에는 50% 환불만 가능합니다.</Alert>
      <Alert tone="critical" title="예약 실패">선택한 시간대는 이미 예약되었습니다.</Alert>
    </div>
  ),
};
