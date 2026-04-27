import { CheckCircle2, Info, OctagonAlert, TriangleAlert, X } from "lucide-react";
import { type ReactNode } from "react";

export type AlertTone = "informative" | "positive" | "warning" | "critical";

export interface AlertProps {
  tone?: AlertTone;
  title?: string;
  children?: ReactNode;
  onDismiss?: () => void;
  className?: string;
}

const toneClass: Record<AlertTone, string> = {
  informative: "bg-[var(--bg-informative-weak)] text-[var(--fg-informative-solid)] border-[var(--stroke-informative-solid)]",
  positive:    "bg-[var(--bg-positive-weak)] text-[var(--fg-positive-solid)] border-[var(--stroke-positive-solid)]",
  warning:     "bg-[var(--bg-warning-weak)] text-[var(--fg-warning-solid)] border-[var(--stroke-warning-solid)]",
  critical:    "bg-[var(--bg-critical-weak)] text-[var(--fg-critical-solid)] border-[var(--stroke-critical-solid)]",
};

const toneIcon: Record<AlertTone, ReactNode> = {
  informative: <Info size={18} strokeWidth={2} />,
  positive:    <CheckCircle2 size={18} strokeWidth={2} />,
  warning:     <TriangleAlert size={18} strokeWidth={2} />,
  critical:    <OctagonAlert size={18} strokeWidth={2} />,
};

export function Alert({ tone = "informative", title, children, onDismiss, className = "" }: AlertProps) {
  return (
    <div
      role="status"
      className={[
        "flex items-start gap-3 p-3 border-l-4 rounded-[var(--radius-md)]",
        toneClass[tone],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="shrink-0 mt-0.5">{toneIcon[tone]}</span>
      <div className="flex-1 min-w-0 text-sm">
        {title ? <p className="font-bold mb-0.5">{title}</p> : null}
        {children ? <div className="leading-relaxed">{children}</div> : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          aria-label="닫기"
          onClick={onDismiss}
          className="shrink-0 opacity-70 hover:opacity-100"
        >
          <X size={16} />
        </button>
      ) : null}
    </div>
  );
}
