"use client";

import { DonutLegend } from "@/shared/components";
import type { DonutSegment } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";

export interface SaasDonutLegendItem extends DonutSegment {
  displayValue?: string;
}

/** Chú giải donut SaaS — dùng `DonutLegend` chung (Donut Legend Rule). */
export const SaasDonutLegend = ({ segments }: { segments: readonly SaasDonutLegendItem[] }) => (
  <DonutLegend
    items={segments.map((segment) => ({
      key: segment.label,
      label: segment.label,
      color: segment.color,
      value: segment.displayValue ?? `${formatNumber(segment.value)}%`,
    }))}
  />
);
