import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

/**
 * ## 사용법
 *
 * ### Server Component (RSC)에서 — `type="submit"`만 쓰는 경우
 * ```tsx
 * import { Button } from '@/components/atoms/Button';
 *
 * export default function Page() {
 *   return (
 *     <form action="/api/submit">
 *       <Button variant="primary" type="submit">제출</Button>
 *     </form>
 *   );
 * }
 * ```
 *
 * ### Client Component에서 — `onClick` / loading state
 * ```tsx
 * 'use client';
 * import { useState } from 'react';
 * import { Button } from '@/components/atoms/Button';
 *
 * export default function SubmitForm() {
 *   const [loading, setLoading] = useState(false);
 *   return (
 *     <Button loading={loading} onClick={() => setLoading(true)} fullWidth>
 *       예약하기
 *     </Button>
 *   );
 * }
 * ```
 *
 * ## Props
 * - `variant`: primary | secondary | ghost | destructive
 * - `size`: sm | md | lg
 * - `loading`: 로딩 스피너 표시 + 자동 disabled
 * - `fullWidth`: 부모 너비를 모두 채움
 * - `leadingIcon` / `trailingIcon`: lucide-react 같은 아이콘 컴포넌트 슬롯
 */
const meta = {
  title: "Atoms/Button",
  component: Button,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "ghost", "destructive"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    loading: { control: "boolean" },
    fullWidth: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: { children: "예약하기" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { variant: "primary" } };
export const Secondary: Story = { args: { variant: "secondary" } };
export const Ghost: Story = { args: { variant: "ghost", children: "취소" } };
export const Destructive: Story = { args: { variant: "destructive", children: "삭제" } };

export const Small: Story = { args: { size: "sm" } };
export const Medium: Story = { args: { size: "md" } };
export const Large: Story = { args: { size: "lg" } };

export const Loading: Story = { args: { loading: true, children: "처리 중..." } };
export const FullWidth: Story = {
  args: { fullWidth: true, children: "전체 너비 버튼" },
  parameters: { layout: "padded" },
};
export const Disabled: Story = { args: { disabled: true } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="flex flex-col gap-4 items-start">
      <div className="flex gap-2">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
      </div>
      <div className="flex gap-2 items-center">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="flex gap-2">
        <Button loading>Loading</Button>
        <Button disabled>Disabled</Button>
      </div>
    </div>
  ),
};
