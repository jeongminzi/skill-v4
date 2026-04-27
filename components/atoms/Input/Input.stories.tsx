import type { Meta, StoryObj } from "@storybook/react";
import { Search, X } from "lucide-react";
import { Input } from "./Input";

const meta = {
  title: "Atoms/Input",
  component: Input,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  argTypes: {
    inputSize: { control: "select", options: ["sm", "md"] },
    invalid: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: { placeholder: "스튜디오 이름을 입력하세요" },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { inputSize: "sm" } };
export const Invalid: Story = { args: { invalid: true, defaultValue: "잘못된 값" } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "비활성화" } };
export const WithLeadingIcon: Story = {
  args: { leadingIcon: <Search size={16} />, placeholder: "검색" },
};
export const WithTrailingIcon: Story = {
  args: { trailingIcon: <X size={16} />, defaultValue: "지우기" },
};
