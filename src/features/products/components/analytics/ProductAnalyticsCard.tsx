"use client";

import type { KeyboardEvent } from "react";
import { Cpu, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppTooltip, StatusBadge, TruncatedText } from "@/shared/components";
import { formatDecimal, formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import type { ProductAnalyticsItem } from "../../types/product-analytics.type";
import {
  formatAnalyticsPrimaryMetric,
  formatCompactTokens,
  formatSuccessRate,
  normalizePricingModel,
  normalizeProductStatus,
  resolveAnalyticsInsight,
  resolveAnalyticsStatusTone,
} from "../../utils/product-analytics.utils";
import { GrowthBadge } from "./ProductAnalyticsKpiCards";

interface ProductAnalyticsCardProps {
  item: ProductAnalyticsItem;
  rank: number;
  catalogRevenue: number;
  onSelect: (id: number) => void;
}

interface MetricTileProps {
  label: string;
  value: string;
  hint: string;
}

export const MetricTile = ({ label, value, hint }: MetricTileProps) => (
  <div className="bg-muted/40 min-w-0 rounded-xl p-3">
    <dt className="text-muted-foreground text-xs font-medium">{label}</dt>
    <dd className="text-foreground mt-1 text-base leading-snug font-bold break-words tabular-nums">
      {value}
    </dd>
    <dd className="text-muted-foreground mt-1 text-xs leading-relaxed tabular-nums">{hint}</dd>
  </div>
);

export const ProductAnalyticsCard = ({
  item,
  rank,
  catalogRevenue,
  onSelect,
}: ProductAnalyticsCardProps) => {
  const t = useTranslations("products.analytics.matrix");
  const tStatus = useTranslations("products.status");
  const tPricing = useTranslations("products.pricing");

  const knownStatus = normalizeProductStatus(item.status);
  const statusLabel = knownStatus ? tStatus(knownStatus) : item.status;
  const knownPricing = normalizePricingModel(item.pricingModel);
  const pricingLabel = knownPricing ? tPricing(knownPricing) : item.pricingModel;
  const revenueShare = catalogRevenue > 0 ? (item.contractRevenue / catalogRevenue) * 100 : 0;
  const insight = resolveAnalyticsInsight(item, knownStatus === "Active");
  const industryNames = item.industries.map((industry) => industry.name).join(", ");
  const subtitle = [item.ownerName, pricingLabel].filter(Boolean).join(" · ");

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    onSelect(item.id);
  };

  const tooltipContent = (
    <div className="space-y-1 tabular-nums">
      <p className="font-semibold">{item.name}</p>
      <p className="text-muted-foreground">
        {t("tooltipTokens", {
          total: formatNumber(item.totalTokens),
          share: formatDecimal(item.tokenSharePercent),
        })}
      </p>
      {item.aiProviders.length > 0 && (
        <p className="text-muted-foreground">
          {t("tooltipProviders", { list: item.aiProviders.join(", ") })}
        </p>
      )}
      <p className="text-primary font-medium">{t("clickToOpen")}</p>
    </div>
  );

  return (
    <AppTooltip side="top" align="center" className="max-w-sm" content={tooltipContent}>
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(item.id)}
        onKeyDown={handleKeyDown}
        className="border-border bg-card hover:border-primary/40 focus-visible:ring-ring flex h-full cursor-pointer flex-col gap-4 rounded-2xl border p-5 shadow-2xs transition-colors focus-visible:ring-2 focus-visible:outline-none"
      >
        <header className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1.5">
            <StatusBadge
              tone={resolveAnalyticsStatusTone(item.status)}
              className="whitespace-nowrap"
            >
              {statusLabel}
            </StatusBadge>
            <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
              {item.name}
            </h3>
            {subtitle.length > 0 && (
              <p className="text-muted-foreground text-xs leading-relaxed">{subtitle}</p>
            )}
          </div>
          <span className="text-muted-foreground shrink-0 font-mono text-xs font-semibold tabular-nums">
            #{rank}
          </span>
        </header>

        <section className="space-y-2">
          <p className="text-muted-foreground text-xs font-medium">{t("modes.revenue")}</p>
          <div className="flex flex-wrap items-baseline gap-2">
            <p className="text-foreground text-2xl leading-tight font-bold tabular-nums">
              {formatVndCurrency(item.contractRevenue)}
            </p>
            <GrowthBadge value={item.revenueGrowthPercent} />
          </div>
          <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${Math.min(100, revenueShare)}%`,
                backgroundColor: "var(--chart-1)",
              }}
            />
          </div>
          <p className="text-muted-foreground text-xs leading-relaxed tabular-nums">
            {t("revenueShare", { share: formatDecimal(revenueShare) })} ·{" "}
            {t("revenueAllTime", { value: formatVndCurrency(item.totalContractRevenueAllTime) })}
          </p>
        </section>

        <dl className="grid grid-cols-3 gap-2">
          <MetricTile
            label={t("tileProjects")}
            value={formatNumber(item.periodLinkedProjects)}
            hint={t("tileProjectsTotal", { total: formatNumber(item.totalLinkedProjects) })}
          />
          <MetricTile
            label={t("modes.tokens")}
            value={formatCompactTokens(item.totalTokens)}
            hint={t("tileTokensShare", { share: formatDecimal(item.tokenSharePercent) })}
          />
          <MetricTile
            label={t("modes.cost")}
            value={formatAnalyticsPrimaryMetric(item, "cost")}
            hint={t("tileCostHint", {
              requests: formatNumber(item.aiRequests),
              rate: formatSuccessRate(item.aiSuccessRatePercent),
            })}
          />
        </dl>

        <footer className="border-border mt-auto flex flex-col gap-2.5 border-t pt-3">
          {insight !== null && (
            <p className="bg-warning-soft text-warning self-start rounded-full px-2.5 py-1 text-xs font-medium">
              {t(insight)}
            </p>
          )}
          <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums">
            <span className="inline-flex items-center gap-1">
              <Users className="size-3" />
              {t("partnersCount", { count: item.partnerCount })}
            </span>
            <span className="inline-flex items-center gap-1">
              <Cpu className="size-3" />
              {t("modelsCount", {
                active: item.activeAiModelCount,
                total: item.aiModelCount,
              })}
            </span>
          </div>
          {industryNames.length > 0 && (
            <TruncatedText
              text={industryNames}
              lines={2}
              className="text-muted-foreground text-xs"
            />
          )}
        </footer>
      </div>
    </AppTooltip>
  );
};
