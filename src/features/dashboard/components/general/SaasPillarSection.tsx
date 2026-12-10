"use client";

import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { ArrowDownRight, ArrowUpRight, Layers, Tags, UsersRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard, TruncatedText } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import {
  formatDecimal,
  formatNumber,
  formatSignedPercent,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import type { ExecutiveOverviewData, ExecutivePortfolioData } from "../../types/dashboard.type";
import type {
  SaasPillarMock,
  SaasPortfolioEntry,
  SaasPricingTierCode,
} from "../../types/general.type";

const TIER_COLORS: Record<SaasPricingTierCode, string> = {
  enterprise: CHART_PALETTE[0],
  pro: CHART_PALETTE[1],
  starter: CHART_PALETTE[2],
};

interface SaasPortfolioSummaryCardProps {
  overview: ExecutiveOverviewData;
  portfolio: ExecutivePortfolioData;
  portfolioEntry: SaasPortfolioEntry;
  className?: string;
}

/** Danh mục sản phẩm SaaS: ưu tiên ARR thật từ BE → thuê bao đã nhập (MRR × 12, top sản phẩm); thiếu hiện "—". */
export const SaasPortfolioSummaryCard = ({
  overview,
  portfolio,
  portfolioEntry,
  className,
}: SaasPortfolioSummaryCardProps) => {
  const t = useTranslations("overview.general.saasPillar.portfolioCard");
  const { saasProductsKpi } = overview;

  const beTotalArr = portfolio.saasProducts.reduce((sum, item) => sum + item.arr, 0);
  const useBeArr = beTotalArr > 0;
  const useEntry = !useBeArr && portfolioEntry.dataStatus !== "none";

  const totalArrVnd = useBeArr ? beTotalArr : portfolioEntry.arrVnd;
  const revenueGeneratingCount = useBeArr
    ? saasProductsKpi.revenueGeneratingCount
    : (portfolioEntry.revenueGeneratingCount ?? saasProductsKpi.revenueGeneratingCount);
  const growthPercent = useBeArr ? saasProductsKpi.growthPercent : portfolioEntry.growthPercent;

  const topProducts = useBeArr
    ? [...portfolio.saasProducts]
        .sort((a, b) => b.arr - a.arr)
        .slice(0, 3)
        .map((p) => ({
          id: String(p.id),
          name: p.name,
          customerCount: p.customerCount,
          arrVnd: p.arr,
        }))
    : useEntry
      ? portfolioEntry.topProducts
      : [];

  const isActual = useBeArr || portfolioEntry.dataStatus === "actual";
  const hasGrowth = growthPercent !== null;
  const isPositiveGrowth = (growthPercent ?? 0) >= 0;
  const TrendIcon = isPositiveGrowth ? ArrowUpRight : ArrowDownRight;

  return (
    <SectionCard mock={!isActual} titleIcon={Layers} title={t("title")} className={className}>
      <div className="@container">
        <div className="divide-border grid grid-cols-1 divide-y @min-[22rem]:grid-cols-3 @min-[22rem]:divide-x @min-[22rem]:divide-y-0">
          <div className="flex flex-col items-start pb-3 @min-[22rem]:pr-3 @min-[22rem]:pb-0">
            <span className="text-muted-foreground text-xs font-medium">{t("totalProducts")}</span>
            <p className="text-foreground mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums">
              {formatNumber(saasProductsKpi.totalCount)}
            </p>
            <span className="text-muted-foreground mt-0.5 text-xs tabular-nums">
              {t("revenueProductsHint", {
                count: formatNumber(revenueGeneratingCount),
              })}
            </span>
          </div>
          <div className="flex flex-col items-start py-3 @min-[22rem]:px-3 @min-[22rem]:py-0">
            <span className="text-muted-foreground text-xs font-medium">{t("totalArr")}</span>
            <p className="text-foreground mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums">
              {totalArrVnd !== null ? formatVndCurrency(totalArrVnd) : "—"}
            </p>
          </div>
          <div className="flex flex-col items-start pt-3 @min-[22rem]:pt-0 @min-[22rem]:pl-3">
            <span className="text-muted-foreground text-xs font-medium">{t("growth")}</span>
            {hasGrowth ? (
              <p
                className={cn(
                  "mt-1 inline-flex items-center gap-0.5 text-xl leading-tight font-bold tracking-tight tabular-nums",
                  isPositiveGrowth ? "text-success" : "text-destructive",
                )}
              >
                <TrendIcon aria-hidden className="size-4 shrink-0" />
                {formatSignedPercent(growthPercent)}
              </p>
            ) : (
              <p className="text-muted-foreground mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums">
                —
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="border-border mt-4 border-t pt-3.5">
        <p className="text-muted-foreground mb-2 text-xs font-medium">{t("topTitle")}</p>
        {topProducts.length === 0 ? (
          <p className="text-muted-foreground text-xs">{t("emptyProducts")}</p>
        ) : (
          <ul className="divide-border divide-y">
            {topProducts.map((product) => (
              <li
                key={product.id}
                className="flex items-center justify-between gap-3 py-2 text-xs first:pt-0 last:pb-0"
              >
                <div className="min-w-0 flex-1">
                  <TruncatedText
                    lines={1}
                    text={product.name}
                    className="text-foreground font-medium"
                  />
                  <span className="text-muted-foreground tabular-nums">
                    {t("linkedUnits", { count: formatNumber(product.customerCount) })}
                  </span>
                </div>
                <span className="text-foreground shrink-0 font-bold tabular-nums">
                  {formatVndCurrency(product.arrVnd)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </SectionCard>
  );
};

interface SaasCustomerGroupCardProps {
  groups: SaasPillarMock["customerGroups"];
  className?: string;
}

/**
 * 4 nhóm khách hàng SaaS (Hiện tại · Mới · Gia hạn · Nghỉ) tính từ danh sách thuê bao đã nhập.
 */
export const SaasCustomerGroupCard = ({ groups, className }: SaasCustomerGroupCardProps) => {
  const t = useTranslations("overview.general.saasPillar.customerGroupCard");

  const tiles = [
    {
      key: "current",
      label: t("current"),
      value: groups.current !== null ? formatNumber(groups.current) : "—",
      boxClass: "border-chart-4/50 bg-chart-4/8",
      labelClass: "text-chart-4",
    },
    {
      key: "new",
      label: t("new"),
      value: groups.newCount !== null ? `+${formatNumber(groups.newCount)}` : "—",
      boxClass: "border-success/50 bg-success-soft/45",
      labelClass: "text-success",
    },
    {
      key: "renewed",
      label: t("renewed"),
      value: groups.renewed !== null ? formatNumber(groups.renewed) : "—",
      boxClass: "border-warning/50 bg-warning-soft/70",
      labelClass: "text-warning",
    },
    {
      key: "churned",
      label: t("churned"),
      value: groups.churned !== null ? formatNumber(groups.churned) : "—",
      boxClass: "border-destructive/50 bg-destructive/8",
      labelClass: "text-destructive",
    },
  ];

  return (
    <SectionCard
      mock={groups.dataStatus !== "actual"}
      titleIcon={UsersRound}
      title={t("title")}
      className={className}
    >
      <div className="grid grid-cols-2 gap-3">
        {tiles.map((tile) => (
          <div
            key={tile.key}
            className={cn(
              "flex flex-col items-start rounded-xl border px-3.5 py-2.5",
              tile.boxClass,
            )}
          >
            <span className={cn("text-xs font-semibold", tile.labelClass)}>{tile.label}</span>
            <p className="text-foreground mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums">
              {tile.value}
            </p>
          </div>
        ))}
      </div>

      <div className="border-border mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs">
        <span className="text-muted-foreground">
          {t("activeTotal")}:{" "}
          <span className="text-foreground font-semibold tabular-nums">
            {groups.current !== null ? formatNumber(groups.current) : "—"}
          </span>
        </span>
        <span className="text-muted-foreground">
          {t("nrr")}:{" "}
          <span className="text-success font-bold tabular-nums">
            {groups.netRetentionPercent !== null
              ? `${formatDecimal(groups.netRetentionPercent)}%`
              : "—"}
          </span>
        </span>
      </div>
    </SectionCard>
  );
};

interface SaasPnlPricingCardProps {
  pillar: SaasPillarMock;
  className?: string;
}

/**
 * P&L sản phẩm SaaS (doanh thu = Σ MRR các tháng kỳ, chi phí từ `saas-costs`) & phân bổ gói bảng giá.
 * Khi chưa có dữ liệu nhập ⇒ hiện "—" (không dùng số mẫu mâu thuẫn).
 */
export const SaasPnlPricingCard = ({ pillar, className }: SaasPnlPricingCardProps) => {
  const t = useTranslations("overview.general.saasPillar.pnlPricingCard");
  const { pnl, pricingTiers, pricingStatus } = pillar;
  const isActual = pnl.dataStatus === "actual" && pricingStatus === "actual";

  return (
    <SectionCard mock={!isActual} titleIcon={Tags} title={t("title")} className={className}>
      <div className="@container">
        <div className="divide-border grid grid-cols-1 divide-y @min-[24rem]:grid-cols-3 @min-[24rem]:divide-x @min-[24rem]:divide-y-0">
          <div className="flex flex-col items-start pb-3 @min-[24rem]:pr-3 @min-[24rem]:pb-0">
            <span className="text-muted-foreground text-xs font-medium">{t("revenue")}</span>
            <p className="text-foreground mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums">
              {pnl.revenueVnd !== null ? formatVndCurrency(pnl.revenueVnd) : "—"}
            </p>
          </div>
          <div className="flex flex-col items-start py-3 @min-[24rem]:px-3 @min-[24rem]:py-0">
            <span className="text-muted-foreground text-xs font-medium">{t("cost")}</span>
            <p className="text-foreground mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums">
              {pnl.costVnd !== null ? formatVndCurrency(pnl.costVnd) : "—"}
            </p>
          </div>
          <div className="flex flex-col items-start pt-3 @min-[24rem]:pt-0 @min-[24rem]:pl-3">
            <span className="text-muted-foreground text-xs font-medium">{t("profit")}</span>
            <p
              className={cn(
                "mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums",
                pnl.profitVnd !== null && pnl.profitVnd < 0 ? "text-destructive" : "text-success",
              )}
            >
              {pnl.profitVnd !== null ? formatVndCurrency(pnl.profitVnd) : "—"}
            </p>
            <span className="text-muted-foreground mt-0.5 text-xs tabular-nums">
              {pnl.grossMarginPercent !== null
                ? t("marginHint", { value: formatDecimal(pnl.grossMarginPercent) })
                : "—"}
            </span>
          </div>
        </div>
      </div>

      <div className="border-border mt-4 border-t pt-3.5">
        <p className="text-muted-foreground mb-2.5 text-xs font-medium">{t("pricingTitle")}</p>
        <ul className="space-y-2.5">
          {pricingTiers.map((tier) => (
            <li key={tier.code} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-foreground inline-flex min-w-0 items-center gap-2 font-medium">
                  <span
                    aria-hidden
                    className="size-2.5 shrink-0 rounded-xs"
                    style={{ backgroundColor: TIER_COLORS[tier.code] }}
                  />
                  <span>{t(`tiers.${tier.code}`)}</span>
                </span>
                <span className="text-foreground shrink-0 font-semibold tabular-nums">
                  {tier.customerCount !== null ? (
                    <>
                      {t("customersCount", { count: formatNumber(tier.customerCount) })}{" "}
                      <span className="text-muted-foreground font-medium">
                        ({tier.revenueSharePercent ?? 0}%)
                      </span>
                    </>
                  ) : (
                    "—"
                  )}
                </span>
              </div>
              <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full" aria-hidden>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.min(100, Math.max(0, tier.revenueSharePercent ?? 0))}%`,
                    backgroundColor: TIER_COLORS[tier.code],
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </SectionCard>
  );
};
