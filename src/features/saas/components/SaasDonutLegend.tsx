"use client";

import { TruncatedText } from "@/shared/components";
import type { DonutSegment } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";

interface SaasDonutLegendProps {
  segments: readonly DonutSegment[];
}

/** Chú giải biểu đồ Donut — luôn dùng `TruncatedText` để hover xem đủ tên (quy tắc Anti-Truncation). */
export const SaasDonutLegend = ({ segments }: SaasDonutLegendProps) => (
  <ul className="w-full min-w-0 space-y-1.5 text-xs">
    {segments.map((segment) => (
      <li key={segment.label} className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden
            className="size-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: segment.color }}
          />
          <TruncatedText text={segment.label} lines={1} className="text-muted-foreground" />
        </span>
        <span className="text-foreground shrink-0 font-semibold tabular-nums">
          {formatNumber(segment.value)}%
        </span>
      </li>
    ))}
  </ul>
);
