"use client";

import { DonutLegend } from "@/shared/components";
import type { DonutSegment } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";

export interface SaasDonutLegendItem extends DonutSegment {
  displayValue?: string;
}

/** Chú giải donut SaaS — dùng `DonutLegend` chung (Donut Legend Rule). */
interface SaasDonutLegendProps {
  segments: readonly SaasDonutLegendItem[];
  hoveredLabel?: string | null;
  onHoverChange?: (label: string | null) => void;
}

export const SaasDonutLegend = ({
  segments,
  hoveredLabel,
  onHoverChange,
}: SaasDonutLegendProps) => (
  <DonutLegend
    hoveredLabel={hoveredLabel}
    onHoverChange={onHoverChange}
    items={segments.map((segment) => ({
      key: segment.label,
      label: segment.label,
      color: segment.color,
      value: segment.displayValue ?? `${formatNumber(segment.value)}%`,
    }))}
  />
);
