"use client";

import { DonutChart, DonutLegend } from "@/shared/components";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import type { GuideChartKind, GuideOutputRow } from "../types/user-guide.type";

interface GuideIllustrationProps {
  kind: GuideChartKind;
  rows: GuideOutputRow[];
  ariaLabel: string;
}

const colorAt = (index: number) => CHART_PALETTE[index % CHART_PALETTE.length];

const percentOf = (weight: number, total: number) =>
  total > 0 ? `${Math.round((weight / total) * 100)}%` : "0%";

/** Hình minh hoạ thu nhỏ của khối trên màn BOD, vẽ từ số ví dụ (không phải số thật). */
export const GuideIllustration = ({ kind, rows, ariaLabel }: GuideIllustrationProps) => {
  const total = rows.reduce((sum, [, , weight]) => sum + Math.max(0, weight), 0);
  const max = Math.max(1, ...rows.map(([, , weight]) => weight));

  if (kind === "donut") {
    return (
      <div className="flex flex-col items-center gap-3">
        <DonutChart
          size={128}
          thickness={26}
          showPercent
          hoverCenter={false}
          ariaLabel={ariaLabel}
          segments={rows.map(([label, value, weight], i) => ({
            label,
            value: weight,
            color: colorAt(i),
            tooltipValue: value,
          }))}
        />
        <DonutLegend
          columns={1}
          items={rows.map(([label, value, weight], i) => ({
            key: label,
            label,
            color: colorAt(i),
            value,
            share: percentOf(weight, total),
          }))}
        />
      </div>
    );
  }

  if (kind === "bars") {
    return (
      <div role="img" aria-label={ariaLabel} className="flex h-36 items-end justify-center gap-3">
        {rows.map(([label, value, weight], i) => (
          <div key={label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end">
            <span className="text-foreground text-xs font-semibold tabular-nums">{value}</span>
            <span
              className="mt-1 w-full max-w-10 rounded-t-md"
              style={{
                height: `${Math.max(4, (weight / max) * 70)}%`,
                backgroundColor: colorAt(i),
              }}
            />
            <span className="text-muted-foreground mt-1 text-center text-xs leading-tight">
              {label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (kind === "line") {
    const stepX = rows.length > 1 ? 180 / (rows.length - 1) : 0;
    const points = rows.map(([, , weight], i) => ({
      x: 10 + i * stepX,
      y: 52 - (weight / max) * 44,
    }));
    return (
      <div className="space-y-1.5">
        <svg viewBox="0 0 200 60" role="img" aria-label={ariaLabel} className="h-auto w-full">
          <polyline
            fill="none"
            stroke={colorAt(0)}
            strokeWidth={2}
            strokeLinejoin="round"
            points={points.map((p) => `${p.x},${p.y}`).join(" ")}
          />
          {points.map((p) => (
            <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r={3} fill={colorAt(0)} />
          ))}
        </svg>
        <div className="flex justify-between gap-1">
          {rows.map(([label, value]) => (
            <div key={label} className="min-w-0 text-center">
              <p className="text-foreground text-xs font-semibold tabular-nums">{value}</p>
              <p className="text-muted-foreground text-xs leading-tight">{label}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === "funnel") {
    return (
      <div role="img" aria-label={ariaLabel} className="space-y-1.5">
        {rows.map(([label, value, weight], i) => (
          <div
            key={label}
            className="mx-auto flex min-w-fit items-center justify-between gap-3 rounded-lg px-3 py-1.5 text-xs text-white"
            style={{ width: `${Math.max(45, (weight / max) * 100)}%`, backgroundColor: colorAt(i) }}
          >
            <span className="font-medium">{label}</span>
            <span className="font-bold tabular-nums">{value}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <dl aria-label={ariaLabel} className="divide-border/80 divide-y divide-dashed text-xs">
      {rows.map(([label, value]) => (
        <div key={label} className="flex items-start justify-between gap-3 py-1.5">
          <dt className="text-foreground">{label}</dt>
          <dd className="text-foreground text-right font-semibold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
};
