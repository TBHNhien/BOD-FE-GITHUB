"use client";

import { TruncatedText } from "@/shared/components";
import type { DonutSegment } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";

export interface SaasDonutLegendItem extends DonutSegment {
  displayValue?: string;
}

interface SaasDonutLegendProps {
  segments: readonly SaasDonutLegendItem[];
}

/** Chú giải biểu đồ Donut đồng bộ với `StructureDonutCard` — dùng `TruncatedText` để không cắt chữ. */
export const SaasDonutLegend = ({ segments }: SaasDonutLegendProps) => (
  <ul className="w-full min-w-0 space-y-2 text-xs">
    {segments.map((segment) => (
      <li key={segment.label} className="flex items-center justify-between gap-2">
        <span className="text-foreground inline-flex min-w-0 items-center gap-2">
          <span
            aria-hidden
            className="size-2.5 shrink-0 rounded-xs"
            style={{ backgroundColor: segment.color }}
          />
          <TruncatedText text={segment.label} lines={1} className="text-foreground" />
        </span>
        <span className="text-foreground shrink-0 font-semibold tabular-nums">
          {segment.displayValue ?? `${formatNumber(segment.value)}%`}
        </span>
      </li>
    ))}
  </ul>
);
