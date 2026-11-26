"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Skeleton } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import { formatAiMoney, type ProductAiKpi } from "../../utils/product-ai.format";

interface ProductAiKpiCardsProps {
  kpi: ProductAiKpi;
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

export const ProductAiKpiCards = ({ kpi, isLoading }: ProductAiKpiCardsProps) => {
  const t = useTranslations("products.ai.kpi");

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-[124px] rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <KpiTile label={t("activeModels")} value={String(kpi.activeModelCount)}>
        <p className="text-muted-foreground mt-1 text-xs tabular-nums">
          {t("activeOf", { active: kpi.activeModelCount, total: kpi.modelCount })}
        </p>
      </KpiTile>

      <KpiTile label={t("requests")} value={formatNumber(kpi.totalRequests)}>
        <p className="text-destructive mt-1 text-xs font-medium tabular-nums">
          {t("errors", { count: formatNumber(kpi.totalErrors) })}
        </p>
      </KpiTile>

      <KpiTile label={t("tokens")} value={formatNumber(kpi.totalTokens)}>
        <p className="text-muted-foreground mt-1 text-xs tabular-nums">
          {t("tokensHint", {
            input: formatNumber(kpi.totalInputTokens),
            cached: formatNumber(kpi.totalCachedInputTokens),
            output: formatNumber(kpi.totalOutputTokens),
          })}
        </p>
      </KpiTile>

      <KpiTile label={t("cost")}>
        {kpi.costByCurrency.length === 0 ? (
          <p className="text-muted-foreground mt-1.5 text-sm">{t("noCost")}</p>
        ) : (
          <div className="mt-1.5 space-y-1">
            {kpi.costByCurrency.map((item) => (
              <p
                key={item.currency}
                className="text-foreground text-lg leading-tight font-bold tabular-nums"
              >
                {formatAiMoney(item.amount, item.currency)}
              </p>
            ))}
          </div>
        )}
      </KpiTile>
    </div>
  );
};
