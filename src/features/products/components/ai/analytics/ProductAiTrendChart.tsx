"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AppButton, AppTooltip } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import type { ProductAiUsageTrendPoint } from "@/features/products/types/product-ai-analytics.type";
import { formatAiMoney } from "@/features/products/utils/product-ai.format";
import { TierLegend } from "./ProductAiAnalyticsPrimitives";

type TrendMode = "cost" | "requests";

interface ProductAiTrendChartProps {
  points: readonly ProductAiUsageTrendPoint[];
  currency: string;
}

const TrendTooltip = ({
  point,
  currency,
}: {
  point: ProductAiUsageTrendPoint;
  currency: string;
}) => {
  const t = useTranslations("products.ai.analytics.trend");
  return (
    <div className="space-y-1 tabular-nums">
      <p className="font-semibold">{point.label}</p>
      <p className="text-muted-foreground">
        {t("tooltipRequests", { count: formatNumber(point.requestCount) })}
      </p>
      <p className="text-muted-foreground">
        {t("tooltipCost", {
          input: formatAiMoney(point.inputCost, currency),
          cached: formatAiMoney(point.cachedInputCost, currency),
          output: formatAiMoney(point.outputCost, currency),
        })}
      </p>
    </div>
  );
};

export const ProductAiTrendChart = ({ points, currency }: ProductAiTrendChartProps) => {
  const t = useTranslations("products.ai.analytics");
  const [mode, setMode] = useState<TrendMode>("cost");

  const maxValue = Math.max(
    0,
    ...points.map((point) => (mode === "cost" ? point.totalCost : point.requestCount)),
  );
  const labelStep = Math.max(1, Math.ceil(points.length / 12));

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {mode === "cost" ? (
          <TierLegend
            items={[
              { label: t("tiers.INPUT"), className: "bg-chart-1" },
              { label: t("tiers.CACHED_INPUT"), className: "bg-chart-2" },
              { label: t("tiers.OUTPUT"), className: "bg-chart-3" },
            ]}
          />
        ) : (
          <span />
        )}
        <div className="flex items-center gap-1.5">
          {(["cost", "requests"] as const).map((option) => (
            <AppButton
              key={option}
              type="button"
              size="sm"
              variant={mode === option ? "default" : "outline"}
              onClick={() => setMode(option)}
            >
              {t(`trend.modes.${option}`)}
            </AppButton>
          ))}
        </div>
      </div>

      <div className="flex h-44 items-end gap-1.5 sm:gap-2">
        {points.map((point) => {
          const value = mode === "cost" ? point.totalCost : point.requestCount;
          const barHeight = maxValue > 0 ? (value / maxValue) * 100 : 0;
          const segments =
            mode === "cost"
              ? [
                  { value: point.inputCost, className: "bg-chart-1" },
                  { value: point.cachedInputCost, className: "bg-chart-2" },
                  { value: point.outputCost, className: "bg-chart-3" },
                ]
              : [{ value: point.requestCount, className: "bg-chart-1" }];
          const segmentTotal = segments.reduce((sum, segment) => sum + segment.value, 0);

          return (
            <AppTooltip
              key={point.label}
              side="top"
              align="center"
              content={<TrendTooltip point={point} currency={currency} />}
            >
              <div
                tabIndex={0}
                className="focus-visible:ring-ring flex h-full min-w-0 flex-1 flex-col justify-end rounded-md focus-visible:ring-2 focus-visible:outline-none"
              >
                <div
                  className="flex w-full flex-col-reverse overflow-hidden rounded-t-md"
                  style={{ height: `${barHeight}%` }}
                >
                  {segmentTotal > 0 &&
                    segments.map((segment) => (
                      <div
                        key={segment.className}
                        className={segment.className}
                        style={{ height: `${(segment.value / segmentTotal) * 100}%` }}
                      />
                    ))}
                </div>
              </div>
            </AppTooltip>
          );
        })}
      </div>

      <div className="flex gap-1.5 sm:gap-2">
        {points.map((point, index) => (
          <span
            key={point.label}
            className="text-muted-foreground min-w-0 flex-1 text-center text-xs tabular-nums"
          >
            {index % labelStep === 0 ? point.label : ""}
          </span>
        ))}
      </div>
    </div>
  );
};
