"use client";

import { TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";

interface SaasRevenueGrowthCardProps {
  labels: readonly string[];
  revenueValues: readonly number[];
  growthValues: readonly number[];
  className?: string;
}

const W = 640;
const H = 560;
const PAD = { left: 48, right: 48, top: 40, bottom: 52 } as const;
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;

const COLORS = {
  revenue: "var(--primary)",
  growth: "var(--chart-4)",
} as const;

const niceCeil = (value: number): number => {
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(1e-9, value)));
  const normalized = value / magnitude;
  const step = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((s) => normalized <= s) ?? 10;
  return step * magnitude;
};

/** Biểu đồ cột doanh thu + đường tăng trưởng SaaS theo khuôn `HrTurnoverCard` (2 trục Y, nhãn giá trị cuối). */
export const SaasRevenueGrowthCard = ({
  labels,
  revenueValues,
  growthValues,
  className,
}: SaasRevenueGrowthCardProps) => {
  const t = useTranslations("saas.chart");
  const tAxis = useTranslations("common.chartAxis");

  const count = Math.max(1, labels.length);
  const revCeiling = niceCeil(Math.max(1, ...revenueValues));
  const revTicks = [0, 1, 2, 3, 4].map((i) => Math.round((revCeiling / 4) * i));

  const growthCeiling = niceCeil(Math.max(10, ...growthValues));
  const growthTicks = [0, 1, 2, 3, 4].map((i) => Math.round((growthCeiling / 4) * i));

  const band = PLOT_W / count;
  const barW = band * 0.62;
  const cx = (i: number) => PAD.left + i * band + band / 2;
  const yRev = (v: number) => PAD.top + PLOT_H * (1 - v / revCeiling);
  const yGrowth = (v: number) => PAD.top + PLOT_H * (1 - v / growthCeiling);

  const linePoints = growthValues.map((v, i) => `${cx(i)},${yGrowth(v)}`).join(" ");
  const lastIndex = growthValues.length - 1;
  const lastGrowth = lastIndex >= 0 ? growthValues[lastIndex] : 0;
  const badgeText = formatSignedPercent(lastGrowth);
  const badgeW = Math.max(52, badgeText.length * 8 + 14);
  const badgeX = Math.min(cx(lastIndex) - badgeW / 2, W - PAD.right - badgeW);
  const badgeY = Math.max(PAD.top - 16, yGrowth(lastGrowth) - 32);

  return (
    <SectionCard
      mock
      stretch
      titleIcon={TrendingUp}
      title={t("revenueTitle")}
      className={className}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={t("revenueTitle")}
        className="mx-auto h-auto w-full max-w-lg xl:max-w-none"
      >
        {revTicks.map((tick, idx) => {
          const lineY = yRev(tick);
          const rightTick = growthTicks[idx];
          return (
            <g key={tick}>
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
                y={lineY + 5}
                textAnchor="end"
                className="fill-muted-foreground text-base tabular-nums"
              >
                {formatNumber(tick)}
              </text>
              {rightTick !== undefined && (
                <text
                  x={W - PAD.right + 6}
                  y={lineY + 5}
                  textAnchor="start"
                  className="fill-muted-foreground text-base tabular-nums"
                >
                  {rightTick}%
                </text>
              )}
            </g>
          );
        })}

        {labels.map((label, i) => {
          const value = revenueValues[i] ?? 0;
          const barTop = yRev(value);
          return (
            <g key={label}>
              <rect
                x={cx(i) - barW / 2}
                y={barTop}
                width={barW}
                height={Math.max(1, PAD.top + PLOT_H - barTop)}
                rx={2}
                fill={COLORS.revenue}
              />
              <text
                x={cx(i)}
                y={H - 28}
                textAnchor="middle"
                className="fill-muted-foreground text-base"
              >
                {label}
              </text>
            </g>
          );
        })}

        <text x={0} y={16} textAnchor="start" className="fill-foreground text-sm font-semibold">
          {tAxis("billionVnd")}
        </text>
        <text x={W} y={16} textAnchor="end" className="fill-foreground text-sm font-semibold">
          {tAxis("percent")}
        </text>

        {growthValues.length > 0 && (
          <>
            <polyline
              points={linePoints}
              fill="none"
              stroke={COLORS.growth}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
            {growthValues.map((v, i) => (
              <circle
                key={labels[i] ?? i}
                cx={cx(i)}
                cy={yGrowth(v)}
                r={3.5}
                fill="var(--card)"
                stroke={COLORS.growth}
                strokeWidth={2}
              />
            ))}

            <rect x={badgeX} y={badgeY} width={badgeW} height={22} rx={5} fill={COLORS.growth} />
            <text
              x={badgeX + badgeW / 2}
              y={badgeY + 11}
              textAnchor="middle"
              dominantBaseline="central"
              className="fill-white text-sm font-bold tabular-nums"
            >
              {badgeText}
            </text>
          </>
        )}
      </svg>

      <div className="mt-3 overflow-x-auto">
        <ul className="text-muted-foreground mx-auto flex w-fit flex-nowrap items-center gap-x-5 text-xs font-medium whitespace-nowrap">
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
