"use client";

import { useMemo, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { AppButton, EmptyState } from "@/shared/components";
import type {
  ProductAiTrendPoint,
  ProductAnalyticsItem,
  ProductTopAiTaskItem,
} from "../../types/product-analytics.type";
import {
  ANALYTICS_METRIC_MODES,
  getAnalyticsMetricValue,
  type AnalyticsMetricMode,
} from "../../utils/product-analytics.utils";
import { ProductAnalyticsCard } from "./ProductAnalyticsCard";
import { ProductPreviewSheet } from "./ProductPreviewSheet";

interface ProductComparisonChartProps {
  products: readonly ProductAnalyticsItem[];
  trend: readonly ProductAiTrendPoint[];
  topAiTasks: readonly ProductTopAiTaskItem[];
  periodLabel: string;
  canReadDetail: boolean;
  onSelectProduct: (id: number) => void;
  emptyAction?: ReactNode;
}

export const ProductComparisonChart = ({
  products,
  trend,
  topAiTasks,
  periodLabel,
  canReadDetail,
  onSelectProduct,
  emptyAction,
}: ProductComparisonChartProps) => {
  const t = useTranslations("products.analytics.matrix");
  const [mode, setMode] = useState<AnalyticsMetricMode>("revenue");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const hasUsdCost = products.some((item) => item.aiCostUsd > 0);
  const sortedProducts = [...products].sort(
    (a, b) =>
      getAnalyticsMetricValue(b, mode, hasUsdCost) - getAnalyticsMetricValue(a, mode, hasUsdCost),
  );
  const selectedItem = products.find((item) => item.id === selectedId) ?? null;

  const topTaskByProduct = useMemo(() => {
    const map = new Map<number, ProductTopAiTaskItem>();
    for (const task of topAiTasks) {
      if (!map.has(task.productId)) map.set(task.productId, task);
    }
    return map;
  }, [topAiTasks]);

  const handleSheetOpenChange = (open: boolean) => {
    if (!open) setSelectedId(null);
  };

  return (
    <section className="space-y-4">
      <header className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div className="min-w-0 space-y-1">
          <h2 className="text-foreground text-base leading-snug font-bold tracking-tight">
            {t("title")}
          </h2>
          <p className="text-muted-foreground text-xs leading-relaxed">
            {t("subtitle", { count: products.length, period: periodLabel })}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          <span className="text-muted-foreground mr-1 text-xs font-medium">{t("sortBy")}</span>
          {ANALYTICS_METRIC_MODES.map((option) => (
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
        <div className="border-border bg-card rounded-2xl border p-6">
          <EmptyState
            title={t("emptyTitle")}
            description={t("emptyDescription")}
            action={emptyAction}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {sortedProducts.map((item, index) => (
            <ProductAnalyticsCard
              key={item.id}
              item={item}
              rank={index + 1}
              topTask={topTaskByProduct.get(item.id)}
              canReadDetail={canReadDetail}
              onSelect={setSelectedId}
            />
          ))}
        </div>
      )}

      <ProductPreviewSheet
        item={selectedItem}
        trend={trend}
        periodLabel={periodLabel}
        canReadDetail={canReadDetail}
        onOpenChange={handleSheetOpenChange}
        onOpenDetail={onSelectProduct}
      />
    </section>
  );
};
