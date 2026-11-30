"use client";

import { useTranslations } from "next-intl";
import { EmptyState, TruncatedText } from "@/shared/components";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { ProductAiModelBreakdown } from "@/features/products/types/product-ai-analytics.type";
import { formatAiMoney } from "@/features/products/utils/product-ai.format";
import { StackedBar, TierLegend } from "./ProductAiAnalyticsPrimitives";

interface ProductAiModelCostListProps {
  models: readonly ProductAiModelBreakdown[];
}

const formatUnitPrice = (value: number | null, currency: string): string =>
  value === null ? "—" : formatAiMoney(value, currency);

const formatRate = (value: number | null): string =>
  value === null ? "—" : `${formatDecimal(value)}%`;

export const ProductAiModelCostList = ({ models }: ProductAiModelCostListProps) => {
  const t = useTranslations("products.ai.analytics.models");
  const tTiers = useTranslations("products.ai.analytics.tiers");

  if (models.length === 0) {
    return <EmptyState title={t("empty")} />;
  }

  return (
    <div className="space-y-5">
      <TierLegend
        items={[
          { label: tTiers("INPUT"), className: "bg-chart-1" },
          { label: tTiers("CACHED_INPUT"), className: "bg-chart-2" },
          { label: tTiers("OUTPUT"), className: "bg-chart-3" },
        ]}
      />
      <ul className="grid gap-5 lg:grid-cols-2">
        {models.map((model) => (
          <li key={model.aiModelId} className="space-y-2.5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-0.5">
                <TruncatedText
                  text={model.name}
                  lines={1}
                  className="text-foreground text-sm font-semibold"
                />
                <TruncatedText
                  text={`${model.provider} · ${model.modelName}`}
                  lines={1}
                  className="text-muted-foreground font-mono text-xs"
                />
              </div>
              <p className="text-foreground shrink-0 text-sm font-bold tabular-nums">
                {formatAiMoney(model.totalCost, model.currency)}
              </p>
            </div>

            <StackedBar
              total={model.totalCost}
              segments={[
                {
                  label: tTiers("INPUT"),
                  value: model.inputCost,
                  className: "bg-chart-1",
                },
                {
                  label: tTiers("CACHED_INPUT"),
                  value: model.cachedInputCost,
                  className: "bg-chart-2",
                },
                {
                  label: tTiers("OUTPUT"),
                  value: model.outputCost,
                  className: "bg-chart-3",
                },
              ]}
            />

            <p className="text-muted-foreground text-xs tabular-nums">
              {t("meta", {
                requests: formatNumber(model.requestCount),
                cacheHit: formatRate(model.cacheHitRatePercent),
                savings: formatAiMoney(model.estimatedCacheSavings, model.currency),
              })}
            </p>
            <p className="text-muted-foreground text-xs tabular-nums">
              {t("price", {
                input: formatUnitPrice(model.inputPricePerMillion, model.currency),
                cached: formatUnitPrice(model.cachedInputPricePerMillion, model.currency),
                output: formatUnitPrice(model.outputPricePerMillion, model.currency),
              })}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};
