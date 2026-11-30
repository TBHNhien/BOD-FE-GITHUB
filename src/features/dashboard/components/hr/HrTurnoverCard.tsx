"use client";

import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { HrDashboardData } from "../../types/hr.type";

interface HrTurnoverCardProps {
  monthly: HrDashboardData["monthly"];
  className?: string;
}

const W = 640;
const H = 250;
const PAD = { left: 34, right: 30, top: 22, bottom: 28 } as const;
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;

const COLORS = {
  headcount: "var(--chart-1)",
  hires: "var(--chart-2)",
  leavers: "var(--chart-3)",
  attrition: "var(--chart-4)",
} as const;

const range = (from: number, to: number, step: number): number[] =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);

/**
 * Cột "Tổng nhân sự" theo trục trái (cắt gốc ở mức thấp nhất để thấy chênh lệch), cột tuyển/nghỉ và
 * đường tỷ lệ nghỉ việc theo trục phải (0–10) — hai thang khác nhau nên không dùng ComboChart một trục.
 */
export const HrTurnoverCard = ({ monthly, className }: HrTurnoverCardProps) => {
  const t = useTranslations("overview.hr.turnover");

  const heads = monthly.map((m) => m.headcount);
  const lo = Math.floor((Math.min(...heads) - 5) / 5) * 5;
  const hi = Math.ceil((Math.max(...heads) + 2) / 10) * 10;
  const leftTicks = range(lo, hi, hi - lo <= 30 ? 5 : 10);
  const rightMax = Math.max(
    10,
    Math.ceil(Math.max(...monthly.flatMap((m) => [m.hires, m.leavers, m.attritionPercent])) / 2) *
      2,
  );
  const rightTicks = range(0, rightMax, 2);

  const band = PLOT_W / monthly.length;
  const yLeft = (v: number) => PAD.top + PLOT_H * (1 - (v - lo) / (hi - lo));
  const yRight = (v: number) => PAD.top + PLOT_H * (1 - v / rightMax);
  const bottom = PAD.top + PLOT_H;

  const bigW = band * 0.42;
  const smallW = band * 0.16;
  const groupX = (i: number) => PAD.left + i * band + (band - (bigW + smallW * 2)) / 2;
  const linePoints = monthly
    .map((m, i) => `${PAD.left + i * band + band / 2},${yRight(m.attritionPercent)}`)
    .join(" ");

  const last = monthly[monthly.length - 1];
  const lastIndex = monthly.length - 1;

  const legend = [
    { label: t("headcount"), color: COLORS.headcount, line: false },
    { label: t("hires"), color: COLORS.hires, line: false },
    { label: t("leavers"), color: COLORS.leavers, line: false },
    { label: t("attrition"), color: COLORS.attrition, line: true },
  ];

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")} className={className}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t("aria")} className="h-auto w-full">
        {leftTicks.map((tick) => (
          <g key={`l${tick}`}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={yLeft(tick)}
              y2={yLeft(tick)}
              stroke="var(--border)"
              strokeWidth={1}
            />
            <text
              x={PAD.left - 6}
              y={yLeft(tick) + 4}
              textAnchor="end"
              className="fill-muted-foreground text-[11px] tabular-nums"
            >
              {tick}
            </text>
          </g>
        ))}
        {rightTicks.map((tick) => (
          <text
            key={`r${tick}`}
            x={W - PAD.right + 6}
            y={yRight(tick) + 4}
            className="fill-muted-foreground text-[11px] tabular-nums"
          >
            {tick}
          </text>
        ))}

        {monthly.map((m, i) => (
          <g key={m.label}>
            <rect
              x={groupX(i)}
              y={yLeft(m.headcount)}
              width={bigW}
              height={bottom - yLeft(m.headcount)}
              rx={2}
              fill={COLORS.headcount}
            />
            <rect
              x={groupX(i) + bigW}
              y={yRight(m.hires)}
              width={smallW}
              height={bottom - yRight(m.hires)}
              rx={1.5}
              fill={COLORS.hires}
            />
            <rect
              x={groupX(i) + bigW + smallW}
              y={yRight(m.leavers)}
              width={smallW}
              height={bottom - yRight(m.leavers)}
              rx={1.5}
              fill={COLORS.leavers}
            />
            <text
              x={PAD.left + i * band + band / 2}
              y={H - 8}
              textAnchor="middle"
              className="fill-muted-foreground text-[11px]"
            >
              {m.label}
            </text>
          </g>
        ))}

        <polyline
          points={linePoints}
          fill="none"
          stroke={COLORS.attrition}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        {monthly.map((m, i) => (
          <circle
            key={m.label}
            cx={PAD.left + i * band + band / 2}
            cy={yRight(m.attritionPercent)}
            r={3}
            fill="var(--card)"
            stroke={COLORS.attrition}
            strokeWidth={1.5}
          />
        ))}

        <g>
          <rect
            x={groupX(lastIndex) + bigW / 2 - 14}
            y={yLeft(last.headcount) - 20}
            width={28}
            height={16}
            rx={4}
            fill={COLORS.headcount}
          />
          <text
            x={groupX(lastIndex) + bigW / 2}
            y={yLeft(last.headcount) - 8}
            textAnchor="middle"
            className="fill-white text-xs font-bold tabular-nums"
          >
            {formatNumber(last.headcount)}
          </text>
          <rect
            x={PAD.left + lastIndex * band + band / 2 - 18}
            y={yRight(last.attritionPercent) - 22}
            width={36}
            height={16}
            rx={4}
            fill={COLORS.attrition}
          />
          <text
            x={PAD.left + lastIndex * band + band / 2}
            y={yRight(last.attritionPercent) - 10}
            textAnchor="middle"
            className="fill-white text-xs font-bold tabular-nums"
          >
            {formatDecimal(last.attritionPercent)}%
          </text>
        </g>
      </svg>

      <ul className="text-muted-foreground mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs font-medium">
        {legend.map((item) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            {item.line ? (
              <span className="relative inline-flex h-2.5 w-5 items-center" aria-hidden>
                <span className="h-0.5 w-full" style={{ backgroundColor: item.color }} />
                <span
                  className="border-card absolute left-1/2 size-2 -translate-x-1/2 rounded-full border"
                  style={{ backgroundColor: item.color }}
                />
              </span>
            ) : (
              <span
                className="size-2.5 rounded-xs"
                style={{ backgroundColor: item.color }}
                aria-hidden
              />
            )}
            {item.label}
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};
