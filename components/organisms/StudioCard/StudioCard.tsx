"use client";

import { Image as ImageIcon, Star } from "lucide-react";
import { type HTMLAttributes } from "react";
import { Badge } from "../../atoms/Badge";
import { Tag } from "../../atoms/Tag";

export type StudioCardLayout = "vertical" | "horizontal" | "hot";

export interface StudioCardProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  imageSrc?: string;
  rating?: number;
  reviewCount?: number;
  price?: string;
  category?: string;
  hot?: boolean;
  best?: boolean;
  layout?: StudioCardLayout;
}

export function StudioCard({
  name,
  imageSrc,
  rating,
  reviewCount,
  price,
  category,
  hot,
  best,
  layout = "vertical",
  className = "",
  ...rest
}: StudioCardProps) {
  const isHorizontal = layout === "horizontal";

  return (
    <article
      className={[
        "bg-[var(--bg-layer-default)] rounded-[var(--radius-card)] overflow-hidden border border-[var(--stroke-neutral-muted)] hover:shadow-[var(--shadow-card)] transition-shadow cursor-pointer",
        isHorizontal ? "flex gap-3 p-3" : "flex flex-col",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      <div
        className={[
          "relative bg-[var(--bg-neutral-muted)] flex items-center justify-center text-[var(--fg-neutral-subtle)] overflow-hidden",
          isHorizontal ? "w-20 h-20 rounded-[var(--radius-lg)] shrink-0" : "h-32",
        ].join(" ")}
      >
        {imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageSrc} alt={name} className="w-full h-full object-cover" />
        ) : (
          <ImageIcon size={22} strokeWidth={1.5} />
        )}
        {(hot || best) && (
          <div className="absolute top-2 left-2 flex gap-1">
            {best ? <Badge tone="brand">BEST</Badge> : null}
            {hot ? <Badge tone="critical">HOT</Badge> : null}
          </div>
        )}
      </div>

      <div className={isHorizontal ? "flex-1 min-w-0 flex flex-col justify-between" : "p-3"}>
        <div>
          <h3 className="text-sm font-bold text-[var(--fg-neutral-solid)] truncate">{name}</h3>
          {category ? <Tag tone="neutral" className="mt-1">{category}</Tag> : null}
        </div>
        <div className="flex items-center justify-between mt-2">
          {rating != null ? (
            <div className="flex items-center gap-1 text-[11px] text-[var(--fg-neutral-muted)]">
              <Star size={12} className="text-[var(--fg-warning-solid)] fill-current" />
              <span className="font-bold text-[var(--fg-neutral-solid)]">{rating.toFixed(1)}</span>
              {reviewCount != null ? <span>({reviewCount})</span> : null}
            </div>
          ) : <span />}
          {price ? (
            <span className="text-sm font-bold text-[var(--fg-brand-solid)]">{price}</span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
