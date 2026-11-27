"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AppButton, EmptyState } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import type { ProductAiTrendPoint } from "../../types/product-analytics.type";
import { formatAiMoney } from "../../utils/product-ai.format";
import { formatCompactTokens, getChartColor } from "../../utils/product-analytics.utils";

type TrendMetric = "tokens" | "costUsd";

interface ProductAiTrendCardProps {
  trend: readonly ProductAiTrendPoint[];
}

const formatCostAxisTick = (value: number): string => {
  if (value === 0) return "$0";
  if (value >= 1) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(value);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(value);
};

export const ProductAiTrendCard = ({ trend }: ProductAiTrendCardProps) => {
  const t = useTranslations("products.analytics.trend");
  const [metric, setMetric] = useState<TrendMetric>("tokens");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const productMeta = new Map<number, { code: string; name: string; color: string }>();
  for (const point of trend) {
    for (const item of point.byProduct) {
      if (!productMeta.has(item.productId)) {
        productMeta.set(item.productId, {
          code: item.productCode,
          name: item.productName,
          color: getChartColor(productMeta.size),
        });
      }
    }
  }
  const legendItems = [...productMeta.entries()];

  const pointTotals = trend.map((point) =>
    metric === "tokens" ? point.totalTokens : point.totalCostUsd,
  );
  const rawMax = Math.max(0, ...pointTotals);
  const maxTotal = rawMax > 0 ? rawMax * 1.15 : 1;
  const hasAnyValue = rawMax > 0;

  const chartWidth = 680;
  const chartHeight = 224;
  const padLeft = 74;
  const padRight = 18;
  const padTop = 16;
  const padBottom = 30;
  const plotW = chartWidth - padLeft - padRight;
  const plotH = chartHeight - padTop - padBottom;
  const stepX = plotW / Math.max(1, trend.length);
  const barWidth = Math.min(36, Math.max(8, stepX * 0.5));
  const labelStep = Math.max(1, Math.ceil(trend.length / 10));

  const ticks = [0, maxTotal * 0.5, maxTotal];
  const activePoint = activeIndex !== null ? (trend[activeIndex] ?? null) : null;
  const tooltipLeftPercent =
    activeIndex !== null
      ? Math.min(82, Math.max(18, ((padLeft + stepX * activeIndex + stepX / 2) / chartWidth) * 100))
      : 50;

  return (
    <section className="border-border bg-card rounded-2xl border p-6 shadow-2xs">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1">
          <h2 className="text-foreground text-base leading-snug font-bold tracking-tight">
            {t("title")}
          </h2>
          <p className="text-muted-foreground text-xs leading-relaxed">{t("subtitle")}</p>
        </div>

        <div className="flex items-center gap-1.5">
          {(["tokens", "costUsd"] as const).map((option) => (
            <AppButton
              key={option}
              type="button"
              size="sm"
              variant={metric === option ? "default" : "outline"}
              onClick={() => setMetric(option)}
            >
              {t(`metrics.${option}`)}
            </AppButton>
          ))}
        </div>
      </header>

      {trend.length === 0 || !hasAnyValue ? (
        <div className="mt-5">
          <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {legendItems.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
              {legendItems.map(([id, meta]) => (
                <div key={id} className="flex items-center gap-1.5">
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: meta.color }}
                  />
                  <span className="text-foreground font-medium">{meta.name}</span>
                  <span className="text-muted-foreground font-mono">({meta.code})</span>
                </div>
              ))}
            </div>
          )}

          <div className="relative">
            {Boolean(activePoint) && (
              <div
                style={{ left: `${tooltipLeftPercent}%` }}
                className="border-border bg-popover text-popover-foreground pointer-events-none absolute top-0 z-20 w-60 -translate-x-1/2 rounded-xl border px-3.5 py-2.5 text-xs tabular-nums shadow-lg"
              >
                <div className="flex items-center justify-between gap-2 font-semibold">
                  <span>{activePoint!.label}</span>
                  <span className="text-muted-foreground font-normal">
                    {t("tooltipRequests", { count: formatNumber(activePoint!.totalRequests) })}
                  </span>
                </div>
                <div className="text-muted-foreground mt-1 flex items-center justify-between gap-2">
                  <span>
                    {t("tooltipTokens", { value: formatNumber(activePoint!.totalTokens) })}
                  </span>
                  <span className="text-foreground font-semibold">
                    {formatAiMoney(activePoint!.totalCostUsd, "USD")}
                  </span>
                </div>
                {activePoint!.byProduct.length > 0 && (
                  <ul className="border-border mt-1.5 space-y-1 border-t pt-1.5">
                    {activePoint!.byProduct.map((entry) => (
                      <li key={entry.productId} className="flex items-center justify-between gap-2">
                        <span className="flex min-w-0 items-center gap-1.5">
                          <span
                            className="size-2 shrink-0 rounded-full"
                            style={{
                              backgroundColor:
                                productMeta.get(entry.productId)?.color ?? "var(--chart-1)",
                            }}
                          />
                          <span className="font-mono">{entry.productCode}</span>
                        </span>
                        <span className="font-medium">
                          {metric === "tokens"
                            ? formatCompactTokens(entry.totalTokens)
                            : formatAiMoney(entry.costUsd, "USD")}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className="h-56 w-full min-w-[460px]"
                role="img"
                aria-label={t("title")}
              >
                {ticks.map((tickValue, idx) => {
                  const y = padTop + plotH - (tickValue / maxTotal) * plotH;
                  const label =
                    metric === "tokens"
                      ? formatCompactTokens(tickValue)
                      : formatCostAxisTick(tickValue);
                  return (
                    <g key={idx}>
                      <line
                        x1={padLeft}
                        x2={chartWidth - padRight}
                        y1={y}
                        y2={y}
                        stroke="var(--border)"
                        strokeDasharray={idx === 0 ? undefined : "3 3"}
                      />
                      <text
                        x={padLeft - 10}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-muted-foreground text-xs tabular-nums"
                      >
                        {label}
                      </text>
                    </g>
                  );
                })}

                {trend.map((point, index) => {
                  const centerX = padLeft + stepX * index + stepX / 2;
                  const x = centerX - barWidth / 2;
                  let cursorY = padTop + plotH;

                  const segments = point.byProduct
                    .map((entry) => {
                      const value = metric === "tokens" ? entry.totalTokens : entry.costUsd;
                      if (value <= 0) return null;
                      const rawHeight = (value / maxTotal) * plotH;
                      const height = Math.max(2, Math.min(rawHeight, cursorY - padTop));
                      const y = Math.max(padTop, cursorY - height);
                      cursorY = y;
                      return {
                        productId: entry.productId,
                        y,
                        height,
                        color: productMeta.get(entry.productId)?.color ?? "var(--chart-1)",
                      };
                    })
                    .filter((seg): seg is NonNullable<typeof seg> => seg !== null);

                  const showLabel = index % labelStep === 0 || index === trend.length - 1;

                  return (
                    <g
                      key={point.label}
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseLeave={() => setActiveIndex((prev) => (prev === index ? null : prev))}
                      className="cursor-pointer"
                    >
                      <rect
                        x={padLeft + stepX * index}
                        y={padTop}
                        width={stepX}
                        height={plotH}
                        fill={activeIndex === index ? "var(--accent)" : "transparent"}
                        opacity={0.4}
                        rx={6}
                      />
                      {segments.map((seg) => (
                        <rect
                          key={seg.productId}
                          x={x}
                          y={seg.y}
                          width={barWidth}
                          height={seg.height}
                          fill={seg.color}
                          rx={2}
                        />
                      ))}
                      {showLabel && (
                        <text
                          x={centerX}
                          y={chartHeight - 10}
                          textAnchor="middle"
                          className="fill-muted-foreground text-xs font-medium tabular-nums"
                        >
                          {point.label}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
