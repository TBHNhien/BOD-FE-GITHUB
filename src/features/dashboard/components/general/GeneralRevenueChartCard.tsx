"use client";

import { Banknote } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import type { GeneralMonthlyRevenue } from "../../types/general.type";

const W = 640;
const H = 256;
const PAD = { left: 36, right: 40, top: 30, bottom: 28 } as const;
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;
const TICKS = [0, 1, 2, 3, 4];
const COLORS = {
  project: "var(--chart-1)",
  saas: "var(--chart-4)",
  other: "var(--chart-5)",
  cumulative: "var(--chart-3)",
} as const;

const niceCeil = (value: number): number => {
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(1e-9, value)));
  const step = [1, 2, 2.5, 5, 10].find((s) => value / magnitude <= s) ?? 10;
  return step * magnitude;
};

/** MOCK: doanh thu theo tháng chia theo Dự án / SaaS / Dịch vụ khác (cột chồng) + doanh thu lũy kế (đường, trục phải). */
export const GeneralRevenueChartCard = ({
  monthly,
  className,
}: {
  monthly: GeneralMonthlyRevenue;
  className?: string;
}) => {
  const t = useTranslations("overview.general.monthly");
  const n = monthly.labels.length;
  const totals = monthly.labels.map(
    (_, i) => monthly.projectBillion[i] + monthly.saasBillion[i] + monthly.otherBillion[i],
  );
  const leftMax = niceCeil(Math.max(...totals));
  const rightMax = niceCeil(Math.max(...monthly.cumulativeBillion));
  const band = PLOT_W / n;
  const barW = band * 0.6;
  const yAt = (ratio: number) => PAD.top + (1 - ratio) * PLOT_H;
  const cx = (i: number) => PAD.left + band * i + band / 2;

  const legend = [
    { label: t("project"), color: COLORS.project, line: false },
    { label: t("saas"), color: COLORS.saas, line: false },
    { label: t("other"), color: COLORS.other, line: false },
    { label: t("cumulative"), color: COLORS.cumulative, line: true },
  ];

  return (
    <SectionCard mock stretch titleIcon={Banknote} title={t("title")} className={className}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={t("title")}
        className="mx-auto h-auto w-full max-w-2xl"
      >
        <text x={0} y={14} className="fill-foreground text-xs font-semibold">
          {t("unit")}
        </text>
        <text x={W} y={14} textAnchor="end" className="fill-foreground text-xs font-semibold">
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
                {Math.round(rightMax * ratio)}
              </text>
            </g>
          );
        })}

        {monthly.labels.map((label, i) => {
          let acc = 0;
          return (
            <g key={label}>
              {[
                { v: monthly.projectBillion[i], c: COLORS.project },
                { v: monthly.saasBillion[i], c: COLORS.saas },
                { v: monthly.otherBillion[i], c: COLORS.other },
              ].map((seg) => {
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
          points={monthly.cumulativeBillion
            .map((v, i) => `${cx(i)},${yAt(v / rightMax)}`)
            .join(" ")}
        />
        {monthly.cumulativeBillion.map((v, i) => (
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
        <ul className="text-muted-foreground mx-auto flex w-fit flex-nowrap items-center gap-x-4 text-xs font-medium whitespace-nowrap">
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
    </SectionCard>
  );
};
