"use client";

import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { niceAxisMax } from "@/shared/utils/chart-axis.utils";
import { formatDecimal, formatSignedPercent } from "@/shared/utils/format.utils";

interface SaasRevenueGrowthCardProps {
  labels: readonly string[];
  /** Doanh thu từng tháng (tỷ đồng); `null` sau cutoffDate → không vẽ cột. */
  revenueValues: readonly (number | null)[];
  /** Tăng trưởng YoY (%); `null` khi năm trước <= 0 hoặc sau cutoffDate → ngắt đường (connectNulls: false). */
  growthValues: readonly (number | null)[];
  mock?: boolean;
  className?: string;
}

const W = 640;
const H = 310;
const PAD = { left: 46, right: 48, top: 46, bottom: 38 } as const;
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;

const COLORS = {
  revenue: "var(--primary)",
  growth: CHART_PALETTE[1],
} as const;

const isFiniteNum = (v: number | null | undefined): v is number =>
  v !== null && v !== undefined && Number.isFinite(v);

/** Biểu đồ cột doanh thu + đường tăng trưởng YoY 12 tháng (2 trục Y, bỏ qua điểm `null`). */
export const SaasRevenueGrowthCard = ({
  labels,
  revenueValues,
  growthValues,
  mock = false,
  className,
}: SaasRevenueGrowthCardProps) => {
  const t = useTranslations("saas.chart");
  const tAxis = useTranslations("common.chartAxis");

  const count = Math.max(1, labels.length);
  const finiteRevs = revenueValues.filter(isFiniteNum);
  const revCeiling = niceAxisMax(Math.max(0.4, ...finiteRevs));
  const revTicks = [0, 1, 2, 3, 4].map((i) => Math.round((revCeiling / 4) * i * 100) / 100);

  const finiteGrowths = growthValues.filter(isFiniteNum);
  const maxGrowth = Math.max(10, ...finiteGrowths);
  const minGrowth = Math.min(0, ...finiteGrowths);
  const growthCeiling = niceAxisMax(maxGrowth, { integer: true });
  const growthFloor = minGrowth < 0 ? -niceAxisMax(Math.abs(minGrowth), { integer: true }) : 0;
  const growthSpan = Math.max(1, growthCeiling - growthFloor);
  const growthTicks = [0, 1, 2, 3, 4].map((i) => Math.round(growthFloor + (growthSpan / 4) * i));

  const band = PLOT_W / count;
  const barW = band * 0.56;
  const cx = (i: number) => PAD.left + i * band + band / 2;
  const yRev = (v: number) => PAD.top + PLOT_H * (1 - Math.max(0, v) / revCeiling);
  const yGrowth = (v: number) => PAD.top + PLOT_H * (1 - (v - growthFloor) / growthSpan);

  // Tách chuỗi tăng trưởng theo các đoạn liên tiếp khác null (connectNulls: false).
  const growthSegments: { x: number; y: number }[][] = [];
  let currentRun: { x: number; y: number }[] = [];
  growthValues.forEach((v, i) => {
    if (isFiniteNum(v)) {
      currentRun.push({ x: cx(i), y: yGrowth(v) });
    } else if (currentRun.length > 0) {
      growthSegments.push(currentRun);
      currentRun = [];
    }
  });
  if (currentRun.length > 0) growthSegments.push(currentRun);

  let lastGrowthIdx = -1;
  for (let i = growthValues.length - 1; i >= 0; i -= 1) {
    if (isFiniteNum(growthValues[i])) {
      lastGrowthIdx = i;
      break;
    }
  }
  const lastGrowth = lastGrowthIdx >= 0 ? (growthValues[lastGrowthIdx] as number) : null;
  const badgeText = lastGrowth !== null ? formatSignedPercent(lastGrowth) : "";
  const badgeW = Math.max(52, badgeText.length * 8 + 14);
  const badgeX =
    lastGrowthIdx >= 0
      ? Math.max(PAD.left, Math.min(cx(lastGrowthIdx) - badgeW / 2, W - PAD.right - badgeW))
      : PAD.left;
  const badgeY = lastGrowth !== null ? Math.max(PAD.top - 18, yGrowth(lastGrowth) - 28) : PAD.top;

  return (
    <SectionCard
      mock={mock}
      stretch
      titleIcon={TrendingUp}
      title={t("revenueTitle")}
      className={className}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={t("revenueTitle")}
        className="mx-auto h-auto w-full max-w-2xl"
      >
        {revTicks.map((tick, idx) => {
          const lineY = yRev(tick);
          const rightTick = growthTicks[idx];
          return (
            <g key={`tick-${idx}`}>
              <line
                x1={PAD.left}
                x2={W - PAD.right}
                y1={lineY}
                y2={lineY}
                stroke="var(--border)"
                strokeWidth={1}
              />
              <text
                x={PAD.left - 6}
                y={lineY + 4}
                textAnchor="end"
                className="fill-muted-foreground text-xs tabular-nums"
              >
                {formatDecimal(tick)}
              </text>
              {rightTick !== undefined && (
                <text
                  x={W - PAD.right + 6}
                  y={lineY + 4}
                  textAnchor="start"
                  className="fill-muted-foreground text-xs tabular-nums"
                >
                  {rightTick}%
                </text>
              )}
            </g>
          );
        })}

        {labels.map((label, i) => {
          const value = revenueValues[i];
          const hasBar = isFiniteNum(value) && value > 0;
          const barTop = hasBar ? yRev(value) : PAD.top + PLOT_H;
          return (
            <g key={label}>
              {hasBar && (
                <rect
                  x={cx(i) - barW / 2}
                  y={barTop}
                  width={barW}
                  height={Math.max(2, PAD.top + PLOT_H - barTop)}
                  rx={3}
                  fill={COLORS.revenue}
                />
              )}
              <text
                x={cx(i)}
                y={H - 14}
                textAnchor="middle"
                className="fill-muted-foreground text-xs"
              >
                {label}
              </text>
            </g>
          );
        })}

        <text x={0} y={16} textAnchor="start" className="fill-foreground text-xs font-semibold">
          {tAxis("billionVnd")}
        </text>
        <text x={W} y={16} textAnchor="end" className="fill-foreground text-xs font-semibold">
          {tAxis("percent")}
        </text>

        {finiteGrowths.length > 0 && (
          <>
            {growthSegments
              .filter((run) => run.length > 1)
              .map((run, runIdx) => (
                <polyline
                  key={`run-${runIdx}`}
                  points={run.map((p) => `${p.x},${p.y}`).join(" ")}
                  fill="none"
                  stroke={COLORS.growth}
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              ))}
            {growthValues.map((v, i) =>
              isFiniteNum(v) ? (
                <circle
                  key={labels[i] ?? i}
                  cx={cx(i)}
                  cy={yGrowth(v)}
                  r={3.5}
                  fill="var(--card)"
                  stroke={COLORS.growth}
                  strokeWidth={2}
                />
              ) : null,
            )}

            {lastGrowth !== null && (
              <>
                <rect
                  x={badgeX}
                  y={badgeY}
                  width={badgeW}
                  height={20}
                  rx={5}
                  fill={COLORS.growth}
                />
                <text
                  x={badgeX + badgeW / 2}
                  y={badgeY + 10}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="fill-white text-xs font-bold tabular-nums"
                >
                  {badgeText}
                </text>
              </>
            )}
          </>
        )}
      </svg>

      <div className="mt-2.5 overflow-x-auto">
        <ul className="text-muted-foreground mx-auto flex w-fit flex-nowrap items-center gap-x-5 text-[11px] font-medium whitespace-nowrap">
          <li className="inline-flex shrink-0 items-center gap-1.5">
            <span
              className="size-2.5 rounded-xs"
              style={{ backgroundColor: COLORS.revenue }}
              aria-hidden
            />
            {t("revenueSeries")}
          </li>
          <li className="inline-flex shrink-0 items-center gap-1.5">
            <span className="relative inline-flex h-2.5 w-5 items-center" aria-hidden>
              <span className="h-0.5 w-full" style={{ backgroundColor: COLORS.growth }} />
              <span
                className="border-card absolute left-1/2 size-2 -translate-x-1/2 rounded-full border"
                style={{ backgroundColor: COLORS.growth }}
              />
            </span>
            {t("growthSeries")}
          </li>
        </ul>
      </div>
    </SectionCard>
  );
};
