"use client";

import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import type { ProductAiTokenTier } from "@/features/products/types/product-ai-analytics.type";

export const TIER_BG_CLASS: Record<ProductAiTokenTier, string> = {
  INPUT: "bg-chart-1",
  CACHED_INPUT: "bg-chart-2",
  OUTPUT: "bg-chart-3",
};

export const clampPercent = (value: number | null | undefined): number => {
  if (value === null || value === undefined || Number.isNaN(value)) return 0;
  return Math.min(100, Math.max(0, value));
};

export const AiAnalyticsCard = ({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) => (
  <section className="border-border bg-card rounded-2xl border p-6 shadow-2xs">
    <div className="space-y-1">
      <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">{title}</h3>
      {Boolean(subtitle) && (
        <p className="text-muted-foreground text-xs leading-relaxed">{subtitle}</p>
      )}
    </div>
    <div className="mt-5">{children}</div>
  </section>
);

export const PercentBar = ({
  percent,
  className,
}: {
  percent: number | null | undefined;
  className: string;
}) => (
  <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full">
    <div
      className={cn("h-full rounded-full transition-all", className)}
      style={{ width: `${clampPercent(percent)}%` }}
    />
  </div>
);

export interface StackSegment {
  label: string;
  value: number;
  className: string;
}

export const StackedBar = ({ segments, total }: { segments: StackSegment[]; total: number }) => (
  <div className="bg-muted flex h-2 w-full overflow-hidden rounded-full">
    {total > 0 &&
      segments.map((segment) => (
        <div
          key={segment.label}
          title={segment.label}
          className={cn("h-full transition-all", segment.className)}
          style={{ width: `${clampPercent((segment.value / total) * 100)}%` }}
        />
      ))}
  </div>
);

export const TierLegend = ({ items }: { items: { label: string; className: string }[] }) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
    {items.map((item) => (
      <span key={item.label} className="flex items-center gap-1.5">
        <span className={cn("size-2.5 shrink-0 rounded-full", item.className)} />
        <span className="text-foreground font-medium">{item.label}</span>
      </span>
    ))}
  </div>
);
