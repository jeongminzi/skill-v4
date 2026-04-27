import type { Meta, StoryObj } from "@storybook/react";

/**
 * ## Color tokens
 *
 * 두 레이어로 구성됩니다.
 *
 * 1. **Primitive** — 원시 색상 스케일 (gray, pink, amber, green, red).
 *    UI 코드에서 직접 참조 금지.
 * 2. **Semantic** — 역할 기반 (`fg.*`, `bg.*`, `stroke.*`).
 *    UI 코드는 이 레이어만 참조합니다.
 *
 * ### Tailwind에서 사용
 * ```tsx
 * <div className="bg-[var(--bg-brand-solid)] text-[var(--fg-neutral-inverted)]">
 *   Primary CTA
 * </div>
 * ```
 *
 * ### CSS에서 사용
 * ```css
 * .button { background-color: var(--bg-brand-solid); color: var(--fg-neutral-inverted); }
 * .button:hover { background-color: var(--bg-brand-solid-pressed); }
 * ```
 */
const meta = {
  title: "Foundations/Colors",
  parameters: { layout: "padded" },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

type Swatch = { name: string; usage: string };

function SwatchRow({ name, usage }: Swatch) {
  return (
    <div className="flex items-center gap-3 p-3 border border-[var(--stroke-neutral-muted)] rounded-[var(--radius-lg)]">
      <div
        className="w-12 h-12 rounded-[var(--radius-md)] border border-[var(--stroke-neutral-muted)] shrink-0"
        style={{ backgroundColor: `var(--${name})` }}
      />
      <div className="min-w-0">
        <code className="text-xs font-mono text-[var(--fg-neutral-solid)]">--{name}</code>
        <p className="text-xs text-[var(--fg-neutral-muted)] mt-0.5">{usage}</p>
      </div>
    </div>
  );
}

export const Foreground: StoryObj = {
  render: () => (
    <div className="grid gap-2 max-w-2xl">
      <h3 className="text-base font-bold mb-2">Foreground (text & icon)</h3>
      <SwatchRow name="fg-neutral-solid" usage="기본 본문 텍스트 (gray-900)" />
      <SwatchRow name="fg-neutral-muted" usage="보조 텍스트 (gray-700)" />
      <SwatchRow name="fg-neutral-subtle" usage="placeholder, 부가정보 (gray-500)" />
      <SwatchRow name="fg-neutral-disabled" usage="비활성 텍스트 (gray-400)" />
      <SwatchRow name="fg-neutral-inverted" usage="어두운 배경 위 흰 텍스트 (gray-00)" />
      <SwatchRow name="fg-brand-solid" usage="브랜드 강조 텍스트 (pink-500)" />
      <SwatchRow name="fg-critical-solid" usage="에러 텍스트 (red-600)" />
      <SwatchRow name="fg-positive-solid" usage="성공 텍스트 (green-600)" />
      <SwatchRow name="fg-warning-solid" usage="주의 텍스트 (amber-800)" />
      <SwatchRow name="fg-informative-solid" usage="정보 안내 텍스트 (blue-700)" />
    </div>
  ),
};

export const Background: StoryObj = {
  render: () => (
    <div className="grid gap-2 max-w-2xl">
      <h3 className="text-base font-bold mb-2">Background</h3>
      <SwatchRow name="bg-layer-default" usage="기본 화면/카드 배경" />
      <SwatchRow name="bg-neutral-weak" usage="섹션 배경 (gray-50)" />
      <SwatchRow name="bg-neutral-muted" usage="강조 약한 배경 (gray-100)" />
      <SwatchRow name="bg-neutral-strong" usage="구분 강한 배경 (gray-200)" />
      <SwatchRow name="bg-brand-weak" usage="브랜드 tint 배경 (pink-50)" />
      <SwatchRow name="bg-brand-muted" usage="브랜드 강조 약 (pink-100)" />
      <SwatchRow name="bg-brand-solid" usage="Primary CTA 배경 (pink-500)" />
      <SwatchRow name="bg-brand-solid-pressed" usage="Primary CTA 눌림 (pink-700)" />
      <SwatchRow name="bg-critical-weak" usage="에러 메시지 tint (red-50)" />
      <SwatchRow name="bg-positive-weak" usage="성공 toast tint (green-50)" />
      <SwatchRow name="bg-warning-weak" usage="경고 알림 tint (amber-200)" />
      <SwatchRow name="bg-informative-weak" usage="정보 안내 tint (blue-100)" />
    </div>
  ),
};

export const Stroke: StoryObj = {
  render: () => (
    <div className="grid gap-2 max-w-2xl">
      <h3 className="text-base font-bold mb-2">Stroke (border / divider)</h3>
      <SwatchRow name="stroke-neutral-default" usage="기본 테두리 (gray-200)" />
      <SwatchRow name="stroke-neutral-muted" usage="은은한 구분선 (gray-100)" />
      <SwatchRow name="stroke-neutral-strong" usage="강한 테두리 (gray-300)" />
      <SwatchRow name="stroke-brand-solid" usage="브랜드 테두리 (pink-500)" />
      <SwatchRow name="stroke-critical-solid" usage="에러 입력 테두리 (red-600)" />
      <SwatchRow name="stroke-positive-solid" usage="성공 강조 테두리 (green-600)" />
      <SwatchRow name="stroke-warning-solid" usage="주의 강조 테두리 (amber-600)" />
      <SwatchRow name="stroke-informative-solid" usage="정보 강조 테두리 (blue-700)" />
    </div>
  ),
};

function ChromaticRamp({ name }: { name: string }) {
  const steps = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000];
  return (
    <div>
      <h4 className="text-sm font-bold mb-2">{name}</h4>
      <div className="grid grid-cols-10 gap-1">
        {steps.map((step) => (
          <div key={step} className="text-center">
            <div
              className="w-full h-12 rounded-[var(--radius-sm)] border border-[var(--stroke-neutral-muted)]"
              style={{ backgroundColor: `var(--${name}-${step})` }}
            />
            <code className="text-[10px] font-mono mt-1 block">{step}</code>
          </div>
        ))}
      </div>
    </div>
  );
}

export const PrimitiveChromatic: StoryObj = {
  name: "Primitive: Chromatic ramps (V4 mandatory minimum)",
  render: () => (
    <div className="flex flex-col gap-4 max-w-3xl">
      <ChromaticRamp name="pink" />
      <ChromaticRamp name="green" />
      <ChromaticRamp name="red" />
      <ChromaticRamp name="amber" />
      <ChromaticRamp name="yellow" />
      <ChromaticRamp name="blue" />
    </div>
  ),
};

export const PrimitiveGray: StoryObj = {
  name: "Primitive: Gray scale",
  render: () => (
    <div className="grid grid-cols-6 gap-2 max-w-3xl">
      {["00", "50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "1000"].map((step) => (
        <div key={step} className="text-center">
          <div
            className="w-full h-14 rounded-[var(--radius-md)] border border-[var(--stroke-neutral-muted)]"
            style={{ backgroundColor: `var(--gray-${step})` }}
          />
          <code className="text-[11px] font-mono mt-1 block">gray-{step}</code>
        </div>
      ))}
    </div>
  ),
};
