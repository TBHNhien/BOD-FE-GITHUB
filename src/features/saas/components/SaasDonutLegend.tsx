"use client";

import { TruncatedText } from "@/shared/components";
import type { DonutSegment } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";

export interface SaasDonutLegendItem extends DonutSegment {
  displayValue?: string;
}

interface SaasDonutLegendProps {
  segments: readonly SaasDonutLegendItem[];
  /** Chỉ hiện tên (khi % đã in trên vòng và chú giải đặt cạnh vòng); giá trị vẫn có trong tooltip. */
  labelsOnly?: boolean;
}

/** Chú giải biểu đồ Donut đồng bộ với `StructureDonutCard` — dùng `TruncatedText` để không cắt chữ. */
export const SaasDonutLegend = ({ segments, labelsOnly = false }: SaasDonutLegendProps) => (
  <ul
    className={
      labelsOnly ? "min-w-0 shrink space-y-1.5 text-xs" : "w-full min-w-0 space-y-2 text-xs"
    }
  >
    {segments.map((segment) => (
      <li
        key={segment.label}
        className="flex items-center justify-between gap-2"
        title={
          labelsOnly
            ? `${segment.label}: ${segment.displayValue ?? `${formatNumber(segment.value)}%`}`
            : undefined
        }
      >
        <span className="text-foreground inline-flex min-w-0 items-center gap-2">
          <span
            aria-hidden
            className="size-2.5 shrink-0 rounded-xs"
            style={{ backgroundColor: segment.color }}
          />
          <TruncatedText text={segment.label} lines={1} className="text-foreground" />
        </span>
        {!labelsOnly && (
          <span className="text-foreground shrink-0 font-semibold tabular-nums">
            {segment.displayValue ?? `${formatNumber(segment.value)}%`}
          </span>
        )}
      </li>
    ))}
  </ul>
);
