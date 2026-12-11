"use client";

import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { Banknote } from "lucide-react";
import { useTranslations } from "next-intl";
import { EmptyState, SectionCard } from "@/shared/components";
import type { FinancialTrendPoint } from "../../types/dashboard.type";
import type { GeneralMonthlyRevenue } from "../../types/general.type";

const BILLION = 1_000_000_000;
const W = 640;
const H = 270;
const PAD = { left: 36, right: 40, top: 44, bottom: 28 } as const;
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;
const TICKS = [0, 1, 2, 3, 4];
const COLORS = {
  project: CHART_PALETTE[0],
  saas: CHART_PALETTE[1],
  other: CHART_PALETTE[2],
  cumulative: CHART_PALETTE[3],
} as const;

const niceCeil = (value: number): number => {
  if (!(value > 0)) return 1;
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(1e-9, value)));
  const step = [1, 2, 2.5, 5, 10].find((s) => value / magnitude <= s) ?? 10;
  return step * magnitude;
};

/** Doanh thu theo tháng chia theo Dự án / SaaS / Dịch vụ khác (cột chồng) + doanh thu lũy kế (đường, trục phải). */
export const GeneralRevenueChartCard = ({
  monthly,
  beMonthlyTrend = [],
  className,
}: {
  monthly: GeneralMonthlyRevenue;
  beMonthlyTrend?: FinancialTrendPoint[];
  className?: string;
}) => {
  const t = useTranslations("overview.general.monthly");

  const beByLabel = new Map<string, number>();
  for (const point of beMonthlyTrend) {
    beByLabel.set(point.label, point.revenue / BILLION);
  }

  const projectBillion = monthly.labels.map(
    (label, i) => (monthly.projectBillion[i] ?? 0) + (beByLabel.get(label) ?? 0),
  );
  const saasBillion = monthly.labels.map((_, i) => monthly.saasBillion[i] ?? 0);
  const otherBillion = monthly.labels.map((_, i) => monthly.otherBillion[i] ?? 0);

  const cumulativeBillion = monthly.labels.reduce<number[]>((acc, _, i) => {
    const prev = acc[i - 1] ?? 0;
    const next =
      Math.round((prev + projectBillion[i] + saasBillion[i] + otherBillion[i]) * 100) / 100;
    return [...acc, next];
  }, []);

  const totals = monthly.labels.map((_, i) => projectBillion[i] + saasBillion[i] + otherBillion[i]);
  const maxBar = Math.max(0, ...totals);
  const maxCum = Math.max(0, ...cumulativeBillion);
  const hasAnyData = maxBar > 0;

  const n = Math.max(1, monthly.labels.length);
  const leftMax = niceCeil(maxBar);
  const rightMax = niceCeil(maxCum);
  const band = PLOT_W / n;
  const barW = Math.min(44, band * 0.6);
  const yAt = (ratio: number) => PAD.top + (1 - ratio) * PLOT_H;
  const cx = (i: number) => PAD.left + band * i + band / 2;

  const legend = [
    { label: t("project"), color: COLORS.project, line: false },
    { label: t("saas"), color: COLORS.saas, line: false },
    { label: t("other"), color: COLORS.other, line: false },
    { label: t("cumulative"), color: COLORS.cumulative, line: true },
  ];

  return (
    <SectionCard
      mock={monthly.dataStatus !== "actual"}
      stretch
      titleIcon={Banknote}
      title={t("title")}
      className={className}
    >
      {!hasAnyData ? (
        <EmptyState title={t("title")} />
      ) : (
        <>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={t("title")}
            className="mx-auto h-auto w-full max-w-2xl"
          >
            <text x={0} y={16} className="fill-foreground text-xs font-semibold">
              {t("unit")}
            </text>
            <text x={W} y={16} textAnchor="end" className="fill-foreground text-xs font-semibold">
              {t("unitCumulative")}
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
                    x={PAD.left - 6}
                    y={yAt(ratio) + 4}
                    textAnchor="end"
                    className="fill-muted-foreground text-xs tabular-nums"
                  >
                    {Math.round(leftMax * ratio * 100) / 100}
                  </text>
                  <text
                    x={W - PAD.right + 6}
                    y={yAt(ratio) + 4}
                    className="fill-muted-foreground text-xs tabular-nums"
                  >
                    {Math.round(rightMax * ratio * 10) / 10}
                  </text>
                </g>
              );
            })}

            {monthly.labels.map((label, i) => {
              let acc = 0;
              return (
                <g key={label}>
                  {[
                    { v: projectBillion[i], c: COLORS.project },
                    { v: saasBillion[i], c: COLORS.saas },
                    { v: otherBillion[i], c: COLORS.other },
                  ]
                    .filter((seg) => seg.v > 0)
                    .map((seg) => {
                      const top = yAt((acc + seg.v) / leftMax);
                      const bottom = yAt(acc / leftMax);
                      acc += seg.v;
                      return (
                        <rect
                          key={seg.c}
                          x={cx(i) - barW / 2}
                          y={top}
                          width={barW}
                          height={Math.max(1, bottom - top)}
                          fill={seg.c}
                        />
                      );
                    })}
                  <text
                    x={cx(i)}
                    y={H - 8}
                    textAnchor="middle"
                    className="fill-muted-foreground text-xs"
                  >
                    {label}
                  </text>
                </g>
              );
            })}

            <polyline
              fill="none"
              stroke={COLORS.cumulative}
              strokeWidth={2.5}
              strokeLinejoin="round"
              points={cumulativeBillion.map((v, i) => `${cx(i)},${yAt(v / rightMax)}`).join(" ")}
            />
            {cumulativeBillion.map((v, i) => (
              <circle
                key={monthly.labels[i]}
                cx={cx(i)}
                cy={yAt(v / rightMax)}
                r={3}
                fill="var(--card)"
                stroke={COLORS.cumulative}
                strokeWidth={2}
              />
            ))}
          </svg>

          <div className="mt-3 overflow-x-auto">
            <ul className="text-muted-foreground mx-auto flex w-fit flex-nowrap items-center gap-x-4 text-[11px] font-medium whitespace-nowrap">
              {legend.map((item) => (
                <li key={item.label} className="inline-flex shrink-0 items-center gap-1.5">
                  {item.line ? (
                    <span className="relative inline-flex h-2.5 w-5 items-center" aria-hidden>
                      <span className="h-0.5 w-full" style={{ backgroundColor: item.color }} />
                      <span
                        className="bg-card absolute left-1/2 size-2.5 -translate-x-1/2 rounded-full border-2"
                        style={{ borderColor: item.color }}
                      />
                    </span>
                  ) : (
                    <span
                      className="size-2.5 rounded-xs"
                      style={{ background: item.color }}
                      aria-hidden
                    />
                  )}
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </SectionCard>
  );
};
