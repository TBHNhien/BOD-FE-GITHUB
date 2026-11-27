"use client";

import { Cpu, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AppButton,
  AppTooltip,
  DetailSheet,
  StatusBadge,
  TruncatedText,
} from "@/shared/components";
import { formatDecimal, formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import type { ProductAiTrendPoint, ProductAnalyticsItem } from "../../types/product-analytics.type";
import { formatAiMoney } from "../../utils/product-ai.format";
import {
  formatAnalyticsPrimaryMetric,
  formatCompactTokens,
  formatSuccessRate,
  normalizePricingModel,
  normalizeProductStatus,
  resolveAnalyticsStatusTone,
} from "../../utils/product-analytics.utils";
import { MetricTile } from "./ProductAnalyticsCard";

interface ProductPreviewSheetProps {
  item: ProductAnalyticsItem | null;
  trend: readonly ProductAiTrendPoint[];
  periodLabel: string;
  canReadDetail: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenDetail: (id: number) => void;
}

interface ProductPreviewBodyProps {
  item: ProductAnalyticsItem;
  trend: readonly ProductAiTrendPoint[];
}

const ProductPreviewBody = ({ item, trend }: ProductPreviewBodyProps) => {
  const t = useTranslations("products.analytics.preview");
  const tMatrix = useTranslations("products.analytics.matrix");
  const tStatus = useTranslations("products.status");
  const tPricing = useTranslations("products.pricing");

  const knownStatus = normalizeProductStatus(item.status);
  const statusLabel = knownStatus ? tStatus(knownStatus) : item.status;
  const knownPricing = normalizePricingModel(item.pricingModel);
  const pricingLabel = knownPricing ? tPricing(knownPricing) : item.pricingModel;
  const industryNames = item.industries.map((industry) => industry.name).join(", ");

  const points = trend.map((point) => {
    const entry = point.byProduct.find((product) => product.productId === item.id);
    return {
      label: point.label,
      tokens: entry?.totalTokens ?? 0,
      costUsd: entry?.costUsd ?? 0,
    };
  });
  const maxTokens = Math.max(0, ...points.map((point) => point.tokens));

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge tone={resolveAnalyticsStatusTone(item.status)} className="whitespace-nowrap">
          {statusLabel}
        </StatusBadge>
        {Boolean(pricingLabel) && (
          <span className="text-muted-foreground text-xs">{pricingLabel}</span>
        )}
      </div>

      <dl className="grid grid-cols-3 gap-2">
        <MetricTile
          label={tMatrix("modes.revenue")}
          value={formatVndCurrency(item.contractRevenue)}
          hint={tMatrix("revenueAllTime", {
            value: formatVndCurrency(item.totalContractRevenueAllTime),
          })}
        />
        <MetricTile
          label={tMatrix("modes.tokens")}
          value={formatCompactTokens(item.totalTokens)}
          hint={tMatrix("tileTokensShare", { share: formatDecimal(item.tokenSharePercent) })}
        />
        <MetricTile
          label={tMatrix("modes.cost")}
          value={formatAnalyticsPrimaryMetric(item, "cost")}
          hint={tMatrix("tileCostHint", {
            requests: formatNumber(item.aiRequests),
            rate: formatSuccessRate(item.aiSuccessRatePercent),
          })}
        />
      </dl>

      <section className="space-y-3">
        <div className="space-y-1">
          <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
            {t("trendTitle")}
          </h3>
          <p className="text-muted-foreground text-xs leading-relaxed">{t("trendSubtitle")}</p>
        </div>

        {maxTokens === 0 ? (
          <p className="text-muted-foreground text-xs">{t("trendEmpty")}</p>
        ) : (
          <>
            <div className="flex h-44 items-end gap-2">
              {points.map((point) => {
                const height = point.tokens > 0 ? Math.max(4, (point.tokens / maxTokens) * 100) : 0;
                return (
                  <AppTooltip
                    key={point.label}
                    side="top"
                    content={
                      <div className="space-y-0.5 tabular-nums">
                        <p className="font-semibold">{point.label}</p>
                        <p>{t("barTokens", { value: formatCompactTokens(point.tokens) })}</p>
                        <p className="text-muted-foreground">
                          {formatAiMoney(point.costUsd, "USD")}
                        </p>
                      </div>
                    }
                  >
                    <div className="flex h-full min-w-0 flex-1 items-end">
                      <div
                        className="w-full rounded-t-lg transition-all"
                        style={{ height: `${height}%`, backgroundColor: "var(--chart-1)" }}
                      />
                    </div>
                  </AppTooltip>
                );
              })}
            </div>
            <div className="flex gap-2">
              {points.map((point) => (
                <span
                  key={point.label}
                  className="text-muted-foreground flex-1 text-center text-xs tabular-nums"
                >
                  {point.label}
                </span>
              ))}
            </div>
          </>
        )}
      </section>

      <section className="text-muted-foreground space-y-2 text-xs tabular-nums">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1">
            <Users className="size-3" />
            {tMatrix("partnersCount", { count: item.partnerCount })}
          </span>
          <span className="inline-flex items-center gap-1">
            <Cpu className="size-3" />
            {tMatrix("modelsCount", {
              active: item.activeAiModelCount,
              total: item.aiModelCount,
            })}
          </span>
        </div>
        {item.aiProviders.length > 0 && (
          <p>{tMatrix("tooltipProviders", { list: item.aiProviders.join(", ") })}</p>
        )}
        {industryNames.length > 0 && (
          <TruncatedText text={`${t("industries")}: ${industryNames}`} lines={3} />
        )}
      </section>
    </>
  );
};

export const ProductPreviewSheet = ({
  item,
  trend,
  periodLabel,
  canReadDetail,
  onOpenChange,
  onOpenDetail,
}: ProductPreviewSheetProps) => {
  const t = useTranslations("products.analytics.preview");

  return (
    <DetailSheet
      open={item !== null}
      onOpenChange={onOpenChange}
      title={item?.name ?? ""}
      description={t("description", { period: periodLabel })}
      footer={
        item !== null && canReadDetail ? (
          <AppButton type="button" size="lg" onClick={() => onOpenDetail(item.id)}>
            {t("openDetail")}
          </AppButton>
        ) : undefined
      }
    >
      {item !== null && <ProductPreviewBody item={item} trend={trend} />}
    </DetailSheet>
  );
};
