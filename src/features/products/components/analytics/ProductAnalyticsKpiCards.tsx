"use client";

import { ArrowDownRight, ArrowUpRight, Coins, FolderKanban, Layers } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppTooltip } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import {
  formatCurrency,
  formatNumber,
  formatSignedPercent,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import type { ProductAnalyticsSummary } from "../../types/product-analytics.type";

interface ProductAnalyticsKpiCardsProps {
  summary: ProductAnalyticsSummary;
}

export const GrowthBadge = ({ value }: { value: number | null }) => {
  if (value === null || Number.isNaN(value)) return null;
  const isDown = value < 0;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-bold tabular-nums",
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

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <div className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
        <div className="flex items-center justify-between gap-2">
          <p className="text-muted-foreground text-xs font-medium">{t("catalog")}</p>
          <span className="text-primary flex size-8 shrink-0 items-center justify-center">
            <Layers className="size-4" />
          </span>
        </div>
        <p className="text-foreground mt-2 text-2xl leading-tight font-bold tabular-nums">
          {formatNumber(summary.totalProducts)}
        </p>
        <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed tabular-nums">
          {t("catalogHint", { active: formatNumber(summary.activeProducts) })}
        </p>
      </div>

      <AppTooltip
        content={
          <div className="space-y-1 tabular-nums">
            <p className="font-semibold">{t("revenue")}</p>
            <p>{formatCurrency(summary.totalContractRevenue)}</p>
          </div>
        }
      >
        <div className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <p className="text-muted-foreground text-xs font-medium">{t("revenue")}</p>
            <span className="text-success flex size-8 shrink-0 items-center justify-center">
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
            {t("revenueHint", { products: formatNumber(summary.productsWithProjects) })}
          </p>
        </div>
      </AppTooltip>

      <div className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
        <div className="flex items-center justify-between gap-2">
          <p className="text-muted-foreground text-xs font-medium">{t("linkedProjects")}</p>
          <span className="text-primary flex size-8 shrink-0 items-center justify-center">
            <FolderKanban className="size-4" />
          </span>
        </div>
        <p className="text-foreground mt-2 text-2xl leading-tight font-bold tabular-nums">
          {formatNumber(summary.totalLinkedProjects)}
        </p>
        <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed tabular-nums">
          {t("linkedProjectsHint", { products: formatNumber(summary.productsWithProjects) })}
        </p>
      </div>
    </div>
  );
};
