"use client";

import { useTranslations } from "next-intl";
import { EmptyState, LinkSection, Skeleton } from "@/shared/components";
import type { ProductAiAnalyticsResponse } from "@/features/products/types/product-ai-analytics.type";
import { AiAnalyticsCard } from "./ProductAiAnalyticsPrimitives";
import { ProductAiModelCostList } from "./ProductAiModelCostList";
import { ProductAiTaskList } from "./ProductAiTaskList";
import { ProductAiTierBreakdown } from "./ProductAiTierBreakdown";
import { ProductAiTrendChart } from "./ProductAiTrendChart";

interface ProductAiAnalyticsSectionProps {
  analytics: ProductAiAnalyticsResponse | undefined;
  isLoading: boolean;
}

export const ProductAiAnalyticsSection = ({
  analytics,
  isLoading,
}: ProductAiAnalyticsSectionProps) => {
  const t = useTranslations("products.ai.analytics");

  if (isLoading) {
    return <Skeleton className="h-[420px] rounded-2xl" />;
  }

  if (!analytics) return null;

  const { periodInfo, kpis, usageTrend, taskBreakdown, tokenTierBreakdown, modelBreakdown } =
    analytics;
  const hasActivity = kpis.totalRequests > 0 || kpis.totalTokens > 0 || kpis.totalCost > 0;

  return (
    <LinkSection title={t("title")}>
      <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
        {t("subtitle", { period: periodInfo.displayText })}
      </p>

      {hasActivity ? (
        <div className="mt-4 space-y-4">
          <AiAnalyticsCard title={t("trend.title")} subtitle={t("trend.subtitle")}>
            <ProductAiTrendChart points={usageTrend} currency={kpis.primaryCurrency} />
          </AiAnalyticsCard>

          <div className="grid gap-4 lg:grid-cols-2">
            <AiAnalyticsCard title={t("tasks.title")} subtitle={t("tasks.subtitle")}>
              <ProductAiTaskList tasks={taskBreakdown} />
            </AiAnalyticsCard>
            <AiAnalyticsCard title={t("tiers.title")} subtitle={t("tiers.subtitle")}>
              <ProductAiTierBreakdown tiers={tokenTierBreakdown} currency={kpis.primaryCurrency} />
            </AiAnalyticsCard>
          </div>

          <AiAnalyticsCard title={t("models.title")} subtitle={t("models.subtitle")}>
            <ProductAiModelCostList models={modelBreakdown} />
          </AiAnalyticsCard>
        </div>
      ) : (
        <div className="border-border bg-card mt-4 rounded-2xl border p-6">
          <EmptyState title={t("empty.title")} description={t("empty.description")} />
        </div>
      )}
    </LinkSection>
  );
};
