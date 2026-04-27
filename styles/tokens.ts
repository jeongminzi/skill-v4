/**
 * Design system token TYPES and HELPERS.
 *
 * Values live in `app/globals.css`. This file exists for IDE autocomplete
 * and small ergonomic helpers — never duplicate hex literals here.
 */

export type PrimitiveGray =
  | "gray-00" | "gray-50" | "gray-100" | "gray-200" | "gray-300"
  | "gray-400" | "gray-500" | "gray-600" | "gray-700" | "gray-800"
  | "gray-900" | "gray-1000";

export type PrimitivePink =
  | "pink-50" | "pink-100" | "pink-200" | "pink-300" | "pink-400"
  | "pink-500" | "pink-600" | "pink-700" | "pink-800" | "pink-900";

export type FgRole = "neutral" | "brand" | "critical" | "positive" | "warning" | "informative";
export type FgVariant = "solid" | "muted" | "subtle" | "disabled" | "inverted";
export type SemanticFg = `fg-${FgRole}-${FgVariant}`;

export type BgRole =
  | "layer" | "neutral" | "brand" | "critical" | "positive" | "warning" | "informative";
export type BgVariant =
  | "default" | "elevated" | "overlay"
  | "weak" | "muted" | "strong" | "solid" | "solid-pressed";
export type SemanticBg = `bg-${BgRole}-${BgVariant}`;

export type StrokeRole = "neutral" | "brand" | "critical" | "warning" | "positive" | "informative";
export type StrokeVariant = "default" | "muted" | "strong" | "solid" | "weak";
export type SemanticStroke = `stroke-${StrokeRole}-${StrokeVariant}`;

export type Spacing =
  | "space-0" | "space-1" | "space-2" | "space-3" | "space-4"
  | "space-5" | "space-6" | "space-8" | "space-10" | "space-12" | "space-16";

export type Radius =
  | "radius-none" | "radius-sm" | "radius-md" | "radius-lg"
  | "radius-xl" | "radius-2xl" | "radius-3xl" | "radius-full"
  | "radius-control" | "radius-card" | "radius-pill";

export type Shadow =
  | "shadow-sm" | "shadow-md" | "shadow-lg" | "shadow-xl"
  | "shadow-card" | "shadow-popover" | "shadow-modal";

/**
 * Helper: returns a `var(--…)` reference string. Use inside Tailwind arbitrary
 * values, e.g. `className={\`bg-[\${token.bg("brand-solid")}]\`}`.
 */
export const token = {
  fg: (name: string) => `var(--fg-${name})`,
  bg: (name: string) => `var(--bg-${name})`,
  stroke: (name: string) => `var(--stroke-${name})`,
  space: (name: string | number) => `var(--space-${name})`,
  radius: (name: string) => `var(--radius-${name})`,
  shadow: (name: string) => `var(--shadow-${name})`,
} as const;
