"use client";

import { useState, type ReactNode } from "react";
import { ArrowUpRight, Cpu, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, AppTooltip, EmptyState, StatusBadge, TruncatedText } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import type { ProductAnalyticsItem } from "../../types/product-analytics.type";
import { formatAiMoney } from "../../utils/product-ai.format";
import {
  formatCompactTokens,
  normalizePricingModel,
  normalizeProductStatus,
  resolveAnalyticsStatusTone,
} from "../../utils/product-analytics.utils";

type MetricMode = "revenue" | "tokens" | "cost";

interface ProductComparisonChartProps {
  products: readonly ProductAnalyticsItem[];
  periodLabel: string;
  canReadDetail: boolean;
  onSelectProduct: (id: number) => void;
  emptyAction?: ReactNode;
}

const getMetricValue = (
  item: ProductAnalyticsItem,
  mode: MetricMode,
  hasUsdCost: boolean,
): number => {
  if (mode === "revenue") return item.contractRevenue;
  if (mode === "tokens") return item.totalTokens;
  return hasUsdCost ? item.aiCostUsd : item.aiCostVnd;
};

const formatPrimaryMetric = (item: ProductAnalyticsItem, mode: MetricMode): string => {
  if (mode === "revenue") return formatVndCurrency(item.contractRevenue);
  if (mode === "tokens") return formatCompactTokens(item.totalTokens);
  if (item.aiCostsByCurrency.length > 0) {
    return item.aiCostsByCurrency
      .map((entry) => formatAiMoney(entry.amount, entry.currency))
      .join(" · ");
  }
  return formatAiMoney(item.aiCostUsd, "USD");
};

export const ProductComparisonChart = ({
  products,
  periodLabel,
  canReadDetail,
  onSelectProduct,
  emptyAction,
}: ProductComparisonChartProps) => {
  const t = useTranslations("products.analytics.matrix");
  const tStatus = useTranslations("products.status");
  const tPricing = useTranslations("products.pricing");

  const [mode, setMode] = useState<MetricMode>("revenue");

  const hasUsdCost = products.some((item) => item.aiCostUsd > 0);
  const maxPrimary = Math.max(1, ...products.map((item) => getMetricValue(item, mode, hasUsdCost)));
  const maxSecondaryTokens = Math.max(1, ...products.map((item) => item.totalTokens));

  return (
    <section className="border-border bg-card rounded-2xl border p-6 shadow-2xs">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1">
          <h2 className="text-foreground text-base leading-snug font-bold tracking-tight">
            {t("title")}
          </h2>
          <p className="text-muted-foreground text-xs leading-relaxed">
            {t("subtitle", { count: products.length, period: periodLabel })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["revenue", "tokens", "cost"] as const).map((option) => (
            <AppButton
              key={option}
              type="button"
              size="sm"
              variant={mode === option ? "default" : "outline"}
              onClick={() => setMode(option)}
            >
              {t(`modes.${option}`)}
            </AppButton>
          ))}
        </div>
      </header>

      {products.length === 0 ? (
        <div className="mt-5">
          <EmptyState
            title={t("emptyTitle")}
            description={t("emptyDescription")}
            action={emptyAction}
          />
        </div>
      ) : (
        <div className="mt-5 space-y-2.5">
          {products.map((item) => {
            const primaryValue = getMetricValue(item, mode, hasUsdCost);
            const primaryPercent =
              primaryValue > 0 ? Math.max(3, (primaryValue / maxPrimary) * 100) : 0;
            const tokenPercent =
              item.totalTokens > 0 ? Math.max(3, (item.totalTokens / maxSecondaryTokens) * 100) : 0;
            const knownStatus = normalizeProductStatus(item.status);
            const statusLabel = knownStatus ? tStatus(knownStatus) : item.status;
            const knownPricing = normalizePricingModel(item.pricingModel);
            const pricingLabel = knownPricing ? tPricing(knownPricing) : item.pricingModel;

            const tooltipContent = (
              <div className="space-y-1.5 tabular-nums">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-semibold">{item.name}</span>
                  <span className="text-primary font-mono text-xs">{item.code}</span>
                </div>
                <div className="text-muted-foreground space-y-0.5">
                  <p>
                    {statusLabel}
                    {Boolean(pricingLabel) && ` · ${pricingLabel}`}
                    {Boolean(item.ownerName) && ` · ${item.ownerName}`}
                  </p>
                  {item.industries.length > 0 && (
                    <p>{item.industries.map((ind) => ind.name).join(", ")}</p>
                  )}
                </div>
                <div className="border-border grid grid-cols-2 gap-x-4 gap-y-1 border-t pt-1.5">
                  <span className="text-muted-foreground">{t("modes.revenue")}:</span>
                  <span className="text-right font-semibold">
                    {formatVndCurrency(item.contractRevenue)}
                  </span>
                  <span className="text-muted-foreground">{t("modes.tokens")}:</span>
                  <span className="text-right font-semibold">
                    {formatNumber(item.totalTokens)} ({item.tokenSharePercent}%)
                  </span>
                  <span className="text-muted-foreground">{t("modes.cost")}:</span>
                  <span className="text-right font-semibold">
                    {formatPrimaryMetric(item, "cost")}
                  </span>
                  <span className="text-muted-foreground">{t("aiUsageBar")}:</span>
                  <span className="text-right font-semibold">
                    {t("modelsCount", {
                      active: item.activeAiModelCount,
                      total: item.aiModelCount,
                    })}
                  </span>
                </div>
                {item.aiProviders.length > 0 && (
                  <p className="text-muted-foreground">
                    {t("tooltipProviders", { list: item.aiProviders.join(", ") })}
                  </p>
                )}
                {canReadDetail && <p className="text-primary font-medium">{t("clickToOpen")}</p>}
              </div>
            );

            return (
              <AppTooltip
                key={item.id}
                side="top"
                align="center"
                className="max-w-sm"
                content={tooltipContent}
              >
                <div
                  role={canReadDetail ? "button" : undefined}
                  tabIndex={canReadDetail ? 0 : undefined}
                  onClick={canReadDetail ? () => onSelectProduct(item.id) : undefined}
                  onKeyDown={
                    canReadDetail
                      ? (event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            onSelectProduct(item.id);
                          }
                        }
                      : undefined
                  }
                  className={cn(
                    "border-border/70 bg-background/50 rounded-xl border px-4 py-3 transition-colors",
                    canReadDetail &&
                      "hover:border-primary/40 hover:bg-accent/40 focus-visible:ring-ring cursor-pointer focus-visible:ring-2 focus-visible:outline-none",
                  )}
                >
                  <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-center">
                    <div className="min-w-0 space-y-1 lg:col-span-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-primary font-mono text-xs font-semibold">
                          {item.code}
                        </span>
                        <StatusBadge
                          tone={resolveAnalyticsStatusTone(item.status)}
                          className="whitespace-nowrap"
                        >
                          {statusLabel}
                        </StatusBadge>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-foreground text-sm leading-snug font-semibold">
                          {item.name}
                        </span>
                        {canReadDetail && (
                          <ArrowUpRight className="text-muted-foreground size-3.5 shrink-0" />
                        )}
                      </div>
                      <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
                        {Boolean(item.ownerName) && <span>{item.ownerName}</span>}
                        {Boolean(pricingLabel) && <span>{pricingLabel}</span>}
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Users className="size-3" />
                          {t("partnersCount", { count: item.partnerCount })}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Cpu className="size-3" />
                          {t("modelsCount", {
                            active: item.activeAiModelCount,
                            total: item.aiModelCount,
                          })}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 lg:col-span-5">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-muted-foreground">{t(`modes.${mode}`)}</span>
                          <span className="text-foreground font-semibold tabular-nums">
                            {formatPrimaryMetric(item, mode)}
                          </span>
                        </div>
                        <div className="bg-muted h-2.5 w-full overflow-hidden rounded-full">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${primaryPercent}%`,
                              backgroundColor:
                                mode === "revenue" ? "var(--chart-1)" : "var(--chart-2)",
                            }}
                          />
                        </div>
                      </div>

                      {mode === "revenue" && (
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="text-muted-foreground">{t("aiUsageBar")}</span>
                            <span className="text-muted-foreground font-medium tabular-nums">
                              {formatCompactTokens(item.totalTokens)} ·{" "}
                              {formatPrimaryMetric(item, "cost")}
                            </span>
                          </div>
                          <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{
                                width: `${tokenPercent}%`,
                                backgroundColor: "var(--chart-3)",
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums lg:col-span-3 lg:flex-col lg:items-end lg:justify-center">
                      <div className="text-foreground font-medium">
                        {t("linkedProjects", {
                          period: formatNumber(item.periodLinkedProjects),
                          total: formatNumber(item.totalLinkedProjects),
                        })}
                      </div>
                      <div className="text-muted-foreground">
                        {t("requestsCount", { count: formatNumber(item.aiRequests) })}
                      </div>
                      {item.industries.length > 0 && (
                        <TruncatedText
                          text={item.industries.map((ind) => ind.name).join(", ")}
                          lines={1}
                          className="text-muted-foreground max-w-48 text-right text-xs"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </AppTooltip>
            );
          })}
        </div>
      )}
    </section>
  );
};
