"use client";

import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { ChartColumnIncreasing } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import type { HrDashboardData } from "../../types/hr.type";
import { tl } from "@/shared/utils/literal.utils";

interface HrTurnoverCardProps {
  monthly: HrDashboardData["monthly"];
  className?: string;
}

const W = 640;
const H = 268;
const PAD = { left: 48, right: 16, top: 40, bottom: 34 } as const;
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;

const COLORS = {
  opening: "var(--primary)",
  hires: CHART_PALETTE[0],
  leavers: CHART_PALETTE[1],
  total: CHART_PALETTE[2],
} as const;

const range = (from: number, to: number, step: number): number[] =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);

/**
 * Cột chồng theo ảnh 4-TQ-ref: "Nhân sự đầu kỳ" (xanh đậm) + "Tuyển mới" (xanh nhạt, xếp lên trên),
 * "Nghỉ việc" (cam) treo ngược xuống dưới gốc cột; đường "Tổng nhân sự" chạy trên các cột. Một trục Y (người),
 * cắt gốc ở mức thấp để thấy chênh lệch. Nhân sự đầu kỳ = tổng cuối tháng − tuyển mới + nghỉ việc.
 */
export const HrTurnoverCard = ({ monthly, className }: HrTurnoverCardProps) => {
  const t = useTranslations("overview.hr.turnover");
  const tAxis = useTranslations("common.chartAxis");

  const rows = monthly.map((m) => ({ ...m, opening: m.headcount - m.hires + m.leavers }));
  const lo = Math.floor((Math.min(...rows.map((r) => r.opening)) - 8) / 5) * 5;
  const hi = Math.ceil((Math.max(...rows.map((r) => r.opening + r.hires)) + 2) / 5) * 5;
  const base = lo + 5; // gốc cột; phần nghỉ việc treo xuống dưới gốc này
  const ticks = range(lo, hi, hi - lo <= 40 ? 5 : 10);

  const band = PLOT_W / rows.length;
  const barW = band * 0.62;
  const y = (v: number) => PAD.top + PLOT_H * (1 - (v - lo) / (hi - lo));
  const cx = (i: number) => PAD.left + i * band + band / 2;
  const linePoints = rows.map((r, i) => `${cx(i)},${y(r.opening)}`).join(" ");
  const last = rows[rows.length - 1];
  const lastIndex = rows.length - 1;

  const legend = [
    { label: t("opening"), color: COLORS.opening, line: false },
    { label: t("hires"), color: COLORS.hires, line: false },
    { label: t("leavers"), color: COLORS.leavers, line: false },
    { label: t("headcount"), color: COLORS.total, line: true },
  ];

  return (
    <SectionCard
      stretch
      titleIcon={ChartColumnIncreasing}
      title={t("title")}
      subtitle={t("subtitle")}
      className={className}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={t("aria")}
        className="mx-auto h-auto w-full max-w-2xl"
      >
        {ticks.map((tick) => (
          <g key={tick}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={y(tick)}
              y2={y(tick)}
              stroke="var(--border)"
              strokeWidth={1}
            />
            <text
              x={PAD.left - 6}
              y={y(tick) + 5}
              textAnchor="end"
              className="fill-muted-foreground text-base tabular-nums"
            >
              {tick}
            </text>
          </g>
        ))}

        {rows.map((r, i) => (
          <g key={r.label}>
            <rect
              x={cx(i) - barW / 2}
              y={y(r.opening)}
              width={barW}
              height={Math.max(1, y(base) - y(r.opening))}
              fill={COLORS.opening}
            />
            <rect
              x={cx(i) - barW / 2}
              y={y(r.opening + r.hires)}
              width={barW}
              height={Math.max(1, y(r.opening) - y(r.opening + r.hires))}
              fill={COLORS.hires}
            />
            <rect
              x={cx(i) - barW / 2}
              y={y(base)}
              width={barW}
              height={Math.max(1, y(base - r.leavers) - y(base))}
              fill={COLORS.leavers}
            />
            <text
              x={cx(i)}
              y={H - 10}
              textAnchor="middle"
              className="fill-muted-foreground text-base"
            >
              {tl(r.label)}
            </text>
          </g>
        ))}

        <text x={0} y={15} textAnchor="start" className="fill-foreground text-sm font-semibold">
          {tAxis("people")}
        </text>

        <polyline
          points={linePoints}
          fill="none"
          stroke={COLORS.total}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        {rows.map((r, i) => (
          <circle
            key={r.label}
            cx={cx(i)}
            cy={y(r.opening)}
            r={3.5}
            fill="var(--card)"
            stroke={COLORS.total}
            strokeWidth={2}
          />
        ))}

        <rect
          x={cx(lastIndex) - 20}
          y={y(last.opening) - 32}
          width={40}
          height={22}
          rx={5}
          fill={COLORS.total}
        />
        <text
          x={cx(lastIndex)}
          y={y(last.opening) - 20}
          textAnchor="middle"
          dominantBaseline="central"
          className="fill-white text-sm font-bold tabular-nums"
        >
          {formatNumber(last.headcount)}
        </text>
      </svg>

      <ul className="text-muted-foreground mt-3 flex flex-nowrap items-center justify-between gap-x-1.5 overflow-x-auto text-[11px] font-medium whitespace-nowrap xl:gap-x-3">
        {legend.map((item) => (
          <li key={item.label} className="inline-flex shrink-0 items-center gap-1 xl:gap-1.5">
            {item.line ? (
              <span className="relative inline-flex h-2.5 w-3.5 items-center xl:w-5" aria-hidden>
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
