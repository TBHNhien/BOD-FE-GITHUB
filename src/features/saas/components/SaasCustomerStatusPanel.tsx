"use client";

import { Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { niceAxisMax } from "@/shared/utils/chart-axis.utils";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import type { SaasCustomerStatusDto } from "../types/saas.type";

type StatusTone = "active" | "new" | "renewal" | "churned";

interface StatusBarModel {
  key: StatusTone;
  shortLabel: string;
  legendLabel: string;
  value: number;
  valueLabel: string;
  shareLabel: string;
  barClass: string;
  fill: string;
  swatchClass: string;
  barPercent: number;
}

interface SaasCustomerStatusPanelProps {
  status: SaasCustomerStatusDto | undefined;
  customerGrowthPercent?: number | null;
  className?: string;
}

const shareOf = (part: number, whole: number): number => {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 1000) / 10;
};

const W = 640;
const H = 300;
const PAD = { left: 48, right: 20, top: 44, bottom: 78 } as const;
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;

/**
 * Desktop: cột CSS + legend 1 hàng (giữ nguyên).
 * Mobile (`md`↓): SVG + nhãn X nghiêng + legend 2 cột wrap đủ chữ.
 */
export const SaasCustomerStatusPanel = ({
  status,
  customerGrowthPercent,
  className,
}: SaasCustomerStatusPanelProps) => {
  const t = useTranslations("saas.customerStatus");

  const active = status?.active ?? 0;
  const newCount = status?.newCustomers ?? 0;
  const renewalCount = status?.renewalDue ?? 0;
  const churnCount = status?.churned ?? 0;
  const base = active > 0 ? active : Math.max(newCount, renewalCount, churnCount, 1);
  const maxValue = Math.max(active, newCount, renewalCount, churnCount, 1);
  const hasGrowth = customerGrowthPercent != null;

  const bars: StatusBarModel[] = [
    {
      key: "active",
      shortLabel: t("short.active"),
      legendLabel: t("active"),
      value: active,
      valueLabel: formatNumber(active),
      shareLabel: `${formatDecimal(shareOf(active, base))}%`,
      barClass: "bg-success",
      fill: "var(--success)",
      swatchClass: "bg-success",
      barPercent: (active / maxValue) * 100,
    },
    {
      key: "new",
      shortLabel: t("short.new"),
      legendLabel: t("new"),
      value: newCount,
      valueLabel: `+${formatNumber(newCount)}`,
      shareLabel: hasGrowth
        ? formatSignedPercent(customerGrowthPercent)
        : `${formatDecimal(shareOf(newCount, base))}%`,
      barClass: "bg-chart-4",
      fill: "var(--chart-4)",
      swatchClass: "bg-chart-4",
      barPercent: (newCount / maxValue) * 100,
    },
    {
      key: "renewal",
      shortLabel: t("short.renewal"),
      legendLabel: t("renewal"),
      value: renewalCount,
      valueLabel: formatNumber(renewalCount),
      shareLabel: `${formatDecimal(shareOf(renewalCount, base))}%`,
      barClass: "bg-warning",
      fill: "var(--warning)",
      swatchClass: "bg-warning",
      barPercent: (renewalCount / maxValue) * 100,
    },
    {
      key: "churned",
      shortLabel: t("short.churned"),
      legendLabel: t("churned"),
      value: churnCount,
      valueLabel: formatNumber(churnCount),
      shareLabel: `${formatDecimal(shareOf(churnCount, base))}%`,
      barClass: "bg-destructive",
      fill: "var(--destructive)",
      swatchClass: "bg-destructive",
      barPercent: (churnCount / maxValue) * 100,
    },
  ];

  const dataMax = Math.max(...bars.map((b) => b.value), 0);
  const ceiling = niceAxisMax(dataMax, { integer: true });
  const ticks = [0, 1, 2, 3, 4].map((i) => Math.round((ceiling / 4) * i));
  const band = PLOT_W / bars.length;
  const barW = band * 0.48;
  const cx = (i: number) => PAD.left + i * band + band / 2;
  const yOf = (v: number) => PAD.top + PLOT_H * (1 - Math.max(0, v) / ceiling);

  const legendValue = (bar: StatusBarModel) =>
    bar.key === "new" ? `+${formatNumber(bar.value)}` : formatNumber(bar.value);

  return (
    <SectionCard
      title={t("title")}
      titleIcon={Users}
      stretch
      className={cn("h-full", className)}
      headerRight={
        <p className="text-muted-foreground hidden text-xs font-medium tabular-nums md:block">
          {t("totalUsing", { count: formatNumber(active) })}
        </p>
      }
    >
      {/* —— Mobile only —— */}
      <div className="flex flex-col gap-3 md:hidden">
        <div className="space-y-1">
          <p className="text-muted-foreground text-xs font-medium">{t("chartCaption")}</p>
          <p className="text-muted-foreground text-xs font-medium tabular-nums">
            {t("totalUsing", { count: formatNumber(active) })}
          </p>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={t("chartCaption")}
          className="mx-auto h-auto w-full"
        >
          {ticks.map((tick) => {
            const y = yOf(tick);
            return (
              <line
                key={`m-tick-${tick}`}
                x1={PAD.left}
                x2={W - PAD.right}
                y1={y}
                y2={y}
                stroke="var(--border)"
                strokeWidth={1}
              />
            );
          })}

          {bars.map((bar, i) => {
            const x = cx(i) - barW / 2;
            const y = yOf(bar.value);
            const h = Math.max(bar.value > 0 ? 4 : 0, PAD.top + PLOT_H - y);
            return (
              <g key={`m-${bar.key}`}>
                <rect x={x} y={y} width={barW} height={h} rx={6} ry={6} fill={bar.fill} />
                {/* Số lượng sát đỉnh cột */}
                <text
                  x={cx(i)}
                  y={Math.max(14, y - 6)}
                  textAnchor="middle"
                  className="fill-foreground text-sm font-bold tabular-nums"
                >
                  {bar.valueLabel}
                </text>
                <text
                  x={cx(i)}
                  y={PAD.top + PLOT_H + 18}
                  textAnchor="end"
                  className="fill-muted-foreground text-xs font-medium"
                  transform={`rotate(-35 ${cx(i)} ${PAD.top + PLOT_H + 18})`}
                >
                  {bar.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>

        <ul className="border-border grid grid-cols-2 gap-x-3 gap-y-3 border-t pt-3">
          {bars.map((bar) => (
            <li key={`m-leg-${bar.key}`} className="flex min-w-0 items-start gap-1.5">
              <span
                aria-hidden
                className={cn("mt-0.5 size-2.5 shrink-0 rounded-xs", bar.swatchClass)}
              />
              <div className="min-w-0 text-xs leading-snug">
                <p className="text-foreground font-medium wrap-break-word">{bar.legendLabel}</p>
                <p className="font-semibold tabular-nums">
                  <span className="text-foreground">{legendValue(bar)}</span>{" "}
                  <span className="text-muted-foreground">({bar.shareLabel})</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* —— Desktop (giữ layout cũ) —— */}
      <div className="hidden min-h-0 flex-1 flex-col gap-4 md:flex">
        <p className="text-muted-foreground text-xs font-medium">{t("chartCaption")}</p>

        <div
          role="img"
          aria-label={t("chartCaption")}
          className="flex min-h-[11rem] min-w-0 flex-1 items-end gap-3 sm:gap-4"
        >
          {bars.map((bar) => {
            const heightPct = Math.min(100, Math.max(bar.value > 0 ? 8 : 0, bar.barPercent));
            return (
              <div
                key={`d-${bar.key}`}
                className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5"
              >
                {/* Cột màu + số lượng nằm sát đầu cột */}
                <div
                  className="flex w-full max-w-16 flex-col items-center justify-end sm:max-w-20"
                  style={{ height: `${heightPct}%` }}
                >
                  <span
                    className={cn(
                      "mb-1 shrink-0 text-sm leading-none font-bold tabular-nums",
                      bar.key === "new" ? "text-chart-4" : "text-foreground",
                    )}
                  >
                    {bar.valueLabel}
                  </span>
                  <div className={cn("min-h-1 w-full flex-1 rounded-t-lg", bar.barClass)} />
                </div>
                <span className="text-muted-foreground shrink-0 text-center text-xs leading-snug font-medium">
                  {bar.shortLabel}
                </span>
              </div>
            );
          })}
        </div>

        <ul className="flex flex-nowrap items-start justify-between gap-x-3 overflow-x-auto whitespace-nowrap">
          {bars.map((bar) => (
            <li key={`d-leg-${bar.key}`} className="flex min-w-0 shrink-0 items-start gap-1.5">
              <span
                aria-hidden
                className={cn("mt-0.5 size-2.5 shrink-0 rounded-xs", bar.swatchClass)}
              />
              <div className="min-w-0 text-xs leading-snug">
                <p className="text-foreground font-medium">{bar.legendLabel}</p>
                <p className="font-semibold tabular-nums">
                  <span className="text-foreground">{legendValue(bar)}</span>{" "}
                  <span className="text-muted-foreground">({bar.shareLabel})</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </SectionCard>
  );
};
