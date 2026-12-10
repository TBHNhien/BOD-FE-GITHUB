"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { niceAxisMax } from "@/shared/utils/chart-axis.utils";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
export type CrmFunnelTrendKey = "lead" | "opportunity" | "won";

export interface CrmFunnelTrendSeries {
  key: CrmFunnelTrendKey;
  label: string;
  /** Tổng theo bộ lọc hiện tại (cùng số với phễu). */
  count: number;
  /** % so với Tiềm năng (cùng cách tính với phễu); `null` khi không có Tiềm năng. */
  percent: number | null;
  color: string;
}

export interface CrmFunnelTrendPoint {
  month: number;
  label: string;
  counts: Record<CrmFunnelTrendKey, number>;
}

const W = 680;
const H = 440;
// Có tên trục đứng → PAD.top >= 44, chữ đơn vị ở y=16 (luật Vertical Axis Clearance).
const PAD = { left: 46, right: 20, top: 44, bottom: 38 } as const;
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;
const TICKS = [0, 1, 2, 3, 4];

/** Tiềm năng · Cơ hội · Chốt thắng phát sinh theo từng tháng: mỗi tầng phễu một đường, chú giải `số (xx%)` bên phải. */
export const CrmFunnelTrendChart = ({
  series,
  months,
  ariaLabel,
}: {
  series: readonly CrmFunnelTrendSeries[];
  months: readonly CrmFunnelTrendPoint[];
  ariaLabel: string;
}) => {
  const tAxis = useTranslations("common.chartAxis");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const maxVal = Math.max(
    0,
    ...months.flatMap((month) => series.map((item) => month.counts[item.key] ?? 0)),
  );
  const ceiling = niceAxisMax(maxVal, { integer: true });
  const n = Math.max(1, months.length);
  const xAt = (i: number) => (n === 1 ? PAD.left + PLOT_W / 2 : PAD.left + (PLOT_W * i) / (n - 1));
  const yAt = (ratio: number) => PAD.top + (1 - ratio) * PLOT_H;
  const stepW = n > 1 ? PLOT_W / (n - 1) : PLOT_W;
  const activePoint = activeIdx !== null ? months[activeIdx] : null;

  return (
    <div className="@container">
      <div className="grid grid-cols-1 items-center gap-5 @min-[36rem]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="relative">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="group"
            aria-label={ariaLabel}
            className="mx-auto h-auto w-full max-w-2xl"
            onPointerLeave={() => setActiveIdx(null)}
          >
            <text x={0} y={16} className="fill-foreground text-sm font-semibold">
              {tAxis("count")}
            </text>

            {TICKS.map((i) => {
              const ratio = i / (TICKS.length - 1);
              return (
                <g key={i}>
                  <line
                    x1={PAD.left}
                    x2={W - PAD.right}
                    y1={yAt(ratio)}
                    y2={yAt(ratio)}
                    stroke="var(--border)"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={PAD.left - 8}
                    y={yAt(ratio) + 5}
                    textAnchor="end"
                    className="fill-muted-foreground text-base tabular-nums"
                  >
                    {formatNumber(Math.round(ceiling * ratio))}
                  </text>
                </g>
              );
            })}

            {activeIdx !== null && (
              <line
                x1={xAt(activeIdx)}
                x2={xAt(activeIdx)}
                y1={PAD.top}
                y2={yAt(0)}
                stroke="var(--muted-foreground)"
                strokeOpacity={0.35}
                strokeDasharray="3 3"
              />
            )}

            {series.map((item) => {
              const points = months.map((month, i) => ({
                x: xAt(i),
                y: yAt((month.counts[item.key] ?? 0) / ceiling),
              }));
              return (
                <g key={item.key}>
                  <polyline
                    points={points.map((p) => `${p.x},${p.y}`).join(" ")}
                    fill="none"
                    stroke={item.color}
                    strokeWidth={2.5}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                  {points.map((p, i) => (
                    <circle
                      key={months[i].month}
                      cx={p.x}
                      cy={p.y}
                      r={activeIdx === i ? 5.5 : 3.75}
                      fill="var(--card)"
                      stroke={item.color}
                      strokeWidth={activeIdx === i ? 2.75 : 2.25}
                    />
                  ))}
                </g>
              );
            })}

            {months.map((month, i) => (
              <g key={month.month}>
                <text
                  x={xAt(i)}
                  y={H - 10}
                  textAnchor="middle"
                  className={
                    activeIdx === i
                      ? "fill-foreground text-base font-semibold tabular-nums"
                      : "fill-muted-foreground text-base tabular-nums"
                  }
                >
                  {month.label}
                </text>
                {/* Vùng bắt rê chuột / chạm / Tab cho từng tháng. */}
                <rect
                  x={xAt(i) - stepW / 2}
                  y={PAD.top - 8}
                  width={stepW}
                  height={PLOT_H + 34}
                  fill="transparent"
                  tabIndex={0}
                  role="img"
                  aria-label={`${month.label}: ${series
                    .map((item) => `${item.label} ${formatNumber(month.counts[item.key] ?? 0)}`)
                    .join(", ")}`}
                  className="cursor-pointer focus-visible:outline-none"
                  onPointerEnter={() => setActiveIdx(i)}
                  onPointerDown={() => setActiveIdx(i)}
                  onFocus={() => setActiveIdx(i)}
                  onBlur={() => setActiveIdx(null)}
                />
              </g>
            ))}
          </svg>

          {activePoint !== null && activeIdx !== null && (
            <div
              className="border-border bg-popover text-popover-foreground pointer-events-none absolute top-2 z-10 min-w-44 rounded-xl border px-3 py-2 text-xs shadow-md"
              style={activeIdx >= months.length / 2 ? { left: "1rem" } : { right: "1rem" }}
            >
              <p className="text-foreground mb-1.5 font-semibold">{activePoint.label}</p>
              <ul className="space-y-1">
                {series.map((item) => (
                  <li
                    key={item.key}
                    className="flex items-center justify-between gap-3 tabular-nums"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden
                        className="size-2.5 shrink-0 rounded-xs"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-muted-foreground">{item.label}</span>
                    </span>
                    <strong className="text-foreground font-semibold">
                      {formatNumber(activePoint.counts[item.key] ?? 0)}
                    </strong>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <ul className="divide-border divide-y text-xs">
          {series.map((item) => (
            <li
              key={item.key}
              className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden
                  className="size-2.5 shrink-0 rounded-xs"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-foreground">{item.label}</span>
              </span>
              <span className="text-right tabular-nums">
                <strong className="text-foreground font-semibold">
                  {formatNumber(item.count)}
                </strong>{" "}
                <span className="text-muted-foreground">
                  ({item.percent === null ? "—" : `${formatDecimal(item.percent)}%`})
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
