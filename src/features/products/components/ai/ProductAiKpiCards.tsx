"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Skeleton } from "@/shared/components";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { ProductAiAnalyticsKpis } from "../../types/product-ai-analytics.type";
import { formatAiMoney } from "../../utils/product-ai.format";
import { GrowthBadge } from "../analytics/ProductAnalyticsKpiCards";

interface ProductAiKpiCardsProps {
  kpis: ProductAiAnalyticsKpis | undefined;
  isLoading: boolean;
}

const KpiTile = ({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children?: ReactNode;
}) => (
  <div className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
    <p className="text-muted-foreground text-xs font-medium">{label}</p>
    {Boolean(value) && (
      <p className="text-foreground mt-1.5 text-2xl leading-tight font-bold tabular-nums">
        {value}
      </p>
    )}
    {children}
  </div>
);

const formatRate = (rate: number | null): string =>
  rate === null ? "—" : `${formatDecimal(rate)}%`;

export const ProductAiKpiCards = ({ kpis, isLoading }: ProductAiKpiCardsProps) => {
  const t = useTranslations("products.ai.kpi");

  if (isLoading || !kpis) {
    return (
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-[124px] rounded-2xl" />
        ))}
      </div>
    );
  }

  const showRequestGrowth = kpis.compareRequests > 0;
  const showCostGrowth = kpis.compareTotalCost > 0;
  const hasCost = kpis.totalCost > 0 || kpis.costsByCurrency.some((item) => item.totalCost > 0);

  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      <KpiTile label={t("activeModels")} value={String(kpis.activeModels)}>
        <p className="text-muted-foreground mt-1 text-xs tabular-nums">
          {t("activeOf", { active: kpis.activeModels, total: kpis.totalModels })}
        </p>
      </KpiTile>

      <KpiTile label={t("requests")} value={formatNumber(kpis.totalRequests)}>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs tabular-nums">
          {showRequestGrowth && <GrowthBadge value={kpis.requestGrowthPercent} />}
          <span className="text-muted-foreground">
            {t("successRate", { rate: formatRate(kpis.successRatePercent) })}
          </span>
          <span className="text-destructive font-medium">
            {t("errors", { count: formatNumber(kpis.totalErrors) })}
          </span>
        </div>
      </KpiTile>

      <KpiTile label={t("tokens")} value={formatNumber(kpis.totalTokens)}>
        <p className="text-muted-foreground mt-1 text-xs tabular-nums">
          {t("tokensHint", {
            input: formatNumber(kpis.inputTokens),
            cached: formatNumber(kpis.cachedInputTokens),
            output: formatNumber(kpis.outputTokens),
          })}
        </p>
        <p className="text-muted-foreground mt-0.5 text-xs tabular-nums">
          {t("cacheHit", { rate: formatRate(kpis.cacheHitRatePercent) })}
        </p>
      </KpiTile>

      <KpiTile label={t("cost")}>
        {hasCost ? (
          <div className="mt-1.5 space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <p className="text-foreground text-2xl leading-tight font-bold tabular-nums">
                {formatAiMoney(kpis.totalCost, kpis.primaryCurrency)}
              </p>
              {showCostGrowth && <GrowthBadge value={kpis.costGrowthPercent} />}
            </div>
            {kpis.costsByCurrency.length > 1 &&
              kpis.costsByCurrency.map((item) => (
                <p key={item.currency} className="text-muted-foreground text-xs tabular-nums">
                  {formatAiMoney(item.totalCost, item.currency)}
                </p>
              ))}
            <p className="text-muted-foreground text-xs tabular-nums">
              {t("savings", {
                value: formatAiMoney(kpis.estimatedCacheSavings, kpis.primaryCurrency),
              })}
            </p>
            <p className="text-muted-foreground text-xs tabular-nums">
              {t("avgPer1k", {
                value:
                  kpis.avgCostPer1kRequests === null
                    ? "—"
                    : formatAiMoney(kpis.avgCostPer1kRequests, kpis.primaryCurrency),
              })}
            </p>
          </div>
        ) : (
          <p className="text-muted-foreground mt-1.5 text-sm">{t("noCost")}</p>
        )}
      </KpiTile>
    </div>
  );
};
