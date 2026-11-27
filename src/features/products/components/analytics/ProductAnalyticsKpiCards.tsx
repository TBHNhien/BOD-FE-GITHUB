"use client";

import { ArrowDownRight, ArrowUpRight, Coins, Cpu, Layers, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppTooltip } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import {
  formatCurrency,
  formatDecimal,
  formatNumber,
  formatSignedPercent,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import type { ProductAnalyticsSummary } from "../../types/product-analytics.type";
import { formatAiMoney } from "../../utils/product-ai.format";
import { formatCompactTokens } from "../../utils/product-analytics.utils";

interface ProductAnalyticsKpiCardsProps {
  summary: ProductAnalyticsSummary;
}

export const GrowthBadge = ({ value }: { value: number | null }) => {
  if (value === null || Number.isNaN(value)) return null;
  const isDown = value < 0;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums",
        isDown ? "bg-destructive/10 text-destructive" : "bg-success-soft text-success",
      )}
    >
      {isDown ? <ArrowDownRight className="size-3.5" /> : <ArrowUpRight className="size-3.5" />}
      {formatSignedPercent(value)}
    </span>
  );
};

export const ProductAnalyticsKpiCards = ({ summary }: ProductAnalyticsKpiCardsProps) => {
  const t = useTranslations("products.analytics.kpi");

  const costItems =
    summary.aiCostsByCurrency.length > 0
      ? summary.aiCostsByCurrency
      : [
          ...(summary.totalAiCostUsd > 0
            ? [{ currency: "USD", currentAmount: summary.totalAiCostUsd, compareAmount: 0 }]
            : []),
          ...(summary.totalAiCostVnd > 0
            ? [{ currency: "VND", currentAmount: summary.totalAiCostVnd, compareAmount: 0 }]
            : []),
        ];

  const successRateText =
    summary.aiSuccessRatePercent === null ? "—" : `${formatDecimal(summary.aiSuccessRatePercent)}%`;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <AppTooltip
        content={
          <div className="space-y-1 tabular-nums">
            <p className="font-semibold">{t("catalog")}</p>
            <p className="text-muted-foreground">
              {t("catalogHint", {
                active: formatNumber(summary.activeProducts),
                aiEnabled: formatNumber(summary.aiEnabledProducts),
                models: formatNumber(summary.activeAiModels),
              })}
            </p>
            <p className="text-muted-foreground">
              {t("totalModelsDetail", { total: formatNumber(summary.totalAiModels) })}
            </p>
          </div>
        }
      >
        <div className="border-border bg-card hover:border-primary/35 rounded-2xl border p-5 shadow-2xs transition-colors">
          <div className="flex items-center justify-between gap-2">
            <p className="text-muted-foreground text-xs font-medium">{t("catalog")}</p>
            <span className="bg-brand-soft text-primary flex size-8 shrink-0 items-center justify-center rounded-full">
              <Layers className="size-4" />
            </span>
          </div>
          <p className="text-foreground mt-2 text-2xl leading-tight font-bold tabular-nums">
            {formatNumber(summary.totalProducts)}
          </p>
          <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed tabular-nums">
            {t("catalogHint", {
              active: formatNumber(summary.activeProducts),
              aiEnabled: formatNumber(summary.aiEnabledProducts),
              models: formatNumber(summary.activeAiModels),
            })}
          </p>
        </div>
      </AppTooltip>

      <AppTooltip
        content={
          <div className="space-y-1 tabular-nums">
            <p className="font-semibold">{t("revenue")}</p>
            <p>{formatCurrency(summary.totalContractRevenue)}</p>
            <p className="text-muted-foreground">
              {t("revenueHint", {
                projects: formatNumber(summary.totalLinkedProjects),
                products: formatNumber(summary.productsWithProjects),
              })}
            </p>
          </div>
        }
      >
        <div className="border-border bg-card hover:border-primary/35 rounded-2xl border p-5 shadow-2xs transition-colors">
          <div className="flex items-center justify-between gap-2">
            <p className="text-muted-foreground text-xs font-medium">{t("revenue")}</p>
            <span className="bg-success-soft text-success flex size-8 shrink-0 items-center justify-center rounded-full">
              <Coins className="size-4" />
            </span>
          </div>
          <div className="mt-2 flex flex-wrap items-baseline gap-2">
            <p className="text-foreground text-2xl leading-tight font-bold tabular-nums">
              {formatVndCurrency(summary.totalContractRevenue)}
            </p>
            <GrowthBadge value={summary.revenueGrowthPercent} />
          </div>
          <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed tabular-nums">
            {t("revenueHint", {
              projects: formatNumber(summary.totalLinkedProjects),
              products: formatNumber(summary.productsWithProjects),
            })}
          </p>
        </div>
      </AppTooltip>

      <AppTooltip
        content={
          <div className="space-y-1 tabular-nums">
            <p className="font-semibold">
              {t("tokens")}: {formatNumber(summary.totalAiTokens)}
            </p>
            <p className="text-muted-foreground">
              {t("tokensHint", {
                input: formatNumber(summary.totalInputTokens),
                cached: formatNumber(summary.totalCachedInputTokens),
                output: formatNumber(summary.totalOutputTokens),
              })}
            </p>
          </div>
        }
      >
        <div className="border-border bg-card hover:border-primary/35 rounded-2xl border p-5 shadow-2xs transition-colors">
          <div className="flex items-center justify-between gap-2">
            <p className="text-muted-foreground text-xs font-medium">{t("tokens")}</p>
            <span className="bg-warning-soft text-warning flex size-8 shrink-0 items-center justify-center rounded-full">
              <Sparkles className="size-4" />
            </span>
          </div>
          <div className="mt-2 flex flex-wrap items-baseline gap-2">
            <p className="text-foreground text-2xl leading-tight font-bold tabular-nums">
              {formatCompactTokens(summary.totalAiTokens)}
            </p>
            <GrowthBadge value={summary.tokenGrowthPercent} />
          </div>
          <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed tabular-nums">
            {t("tokensHint", {
              input: formatCompactTokens(summary.totalInputTokens),
              cached: formatCompactTokens(summary.totalCachedInputTokens),
              output: formatCompactTokens(summary.totalOutputTokens),
            })}
          </p>
        </div>
      </AppTooltip>

      <AppTooltip
        content={
          <div className="space-y-1 tabular-nums">
            <p className="font-semibold">{t("llmCost")}</p>
            <p className="text-muted-foreground">
              {t("llmErrorsDetail", {
                requests: formatNumber(summary.totalAiRequests),
                errors: formatNumber(summary.totalAiErrors),
                rate: successRateText,
              })}
            </p>
            {costItems.map((item) => (
              <p key={item.currency}>
                {item.currency}: {formatAiMoney(item.currentAmount, item.currency)}
              </p>
            ))}
          </div>
        }
      >
        <div className="border-border bg-card hover:border-primary/35 rounded-2xl border p-5 shadow-2xs transition-colors">
          <div className="flex items-center justify-between gap-2">
            <p className="text-muted-foreground text-xs font-medium">{t("llmCost")}</p>
            <span className="bg-brand-soft text-primary flex size-8 shrink-0 items-center justify-center rounded-full">
              <Cpu className="size-4" />
            </span>
          </div>
          {costItems.length === 0 ? (
            <p className="text-foreground mt-2 text-2xl leading-tight font-bold tabular-nums">
              $0.00
            </p>
          ) : (
            <div className="mt-2 space-y-0.5">
              {costItems.map((item) => (
                <p
                  key={item.currency}
                  className="text-foreground text-xl leading-tight font-bold tabular-nums"
                >
                  {formatAiMoney(item.currentAmount, item.currency)}
                </p>
              ))}
            </div>
          )}
          <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed tabular-nums">
            {t("llmCostHint", {
              requests: formatNumber(summary.totalAiRequests),
              rate: successRateText,
            })}
          </p>
        </div>
      </AppTooltip>
    </div>
  );
};
