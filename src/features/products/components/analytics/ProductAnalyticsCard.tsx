"use client";

import { formatUserDisplayName } from "@/shared/types/user-salutation";

import type { KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppTooltip, StatusBadge, TruncatedText } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import {
  formatCurrency,
  formatNumber,
  formatSignedPercent,
  formatVndCompact,
} from "@/shared/utils/format.utils";
import type { ProductAnalyticsItem } from "../../types/product-analytics.type";
import {
  formatAnalyticsRevenue,
  normalizeProductStatus,
  resolveAnalyticsInsight,
  resolveAnalyticsStatusTone,
} from "../../utils/product-analytics.utils";

interface ProductAnalyticsCardProps {
  item: ProductAnalyticsItem;
  rank: number;
  canReadDetail: boolean;
  onSelect: (id: number) => void;
}

const getGrowthTone = (value: number): string => {
  if (value > 0) return "text-success";
  if (value < 0) return "text-destructive";
  return "text-muted-foreground";
};

export const ProductAnalyticsCard = ({
  item,
  rank,
  canReadDetail,
  onSelect,
}: ProductAnalyticsCardProps) => {
  const t = useTranslations("products.analytics.matrix");
  const tStatus = useTranslations("products.status");

  const knownStatus = normalizeProductStatus(item.status);
  const statusLabel = knownStatus ? tStatus(knownStatus) : item.status;
  const insight = resolveAnalyticsInsight(item, knownStatus === "Active");
  const ownerLine = item.ownerName
    ? t("ownerLabel", {
        owner: formatUserDisplayName({
          fullName: item.ownerName,
          salutation: item.ownerSalutation,
        }),
      })
    : "";

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    onSelect(item.id);
  };

  const growthValue = item.revenueGrowthPercent;
  const hasGrowth = growthValue !== null && !Number.isNaN(growthValue);
  const periodRevenue = formatAnalyticsRevenue(
    item.contractRevenue,
    item.contractCurrency,
    formatVndCompact,
    formatCurrency,
  );
  const allTimeRevenue = formatAnalyticsRevenue(
    item.totalContractRevenueAllTime,
    item.contractCurrency,
    formatVndCompact,
    formatCurrency,
  );
  const revenuePositive = (item.contractRevenue ?? 0) > 0;

  const tooltipContent = (
    <div className="space-y-1 tabular-nums">
      <p className="font-semibold">{item.name}</p>
      <p className="text-muted-foreground">{t("tooltipRevenue", { value: periodRevenue })}</p>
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
        className="border-border bg-card hover:border-primary/40 focus-visible:ring-ring @container flex h-full cursor-pointer flex-col gap-4 rounded-2xl border p-5 shadow-2xs transition-colors focus-visible:ring-2 focus-visible:outline-none"
      >
        <header className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <StatusBadge
              tone={resolveAnalyticsStatusTone(item.status)}
              className="whitespace-nowrap"
            >
              {statusLabel}
            </StatusBadge>
            <span className="text-muted-foreground shrink-0 font-mono text-xs font-semibold tabular-nums">
              #{rank}
            </span>
          </div>
          <div className="min-w-0 space-y-0.5">
            <h3 className="text-foreground text-lg leading-snug font-bold tracking-tight">
              {item.name}
            </h3>
            {ownerLine.length > 0 && (
              <TruncatedText text={ownerLine} lines={1} className="text-muted-foreground text-xs" />
            )}
          </div>
        </header>

        <section className="@min-[26rem]:divide-border grid grid-cols-1 gap-4 @min-[26rem]:grid-cols-2 @min-[26rem]:gap-0 @min-[26rem]:divide-x">
          <div className="min-w-0 space-y-1.5 @min-[26rem]:pr-4">
            <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              {t("modes.revenue")}
            </p>
            <p
              className={cn(
                "text-2xl leading-tight font-bold tabular-nums",
                revenuePositive ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {periodRevenue}
            </p>
            <p className="text-muted-foreground flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs leading-snug tabular-nums">
              {hasGrowth && (
                <>
                  <span
                    className={cn(
                      "inline-flex items-center gap-0.5 font-bold",
                      getGrowthTone(growthValue),
                    )}
                  >
                    {growthValue < 0 ? (
                      <ArrowDownRight className="size-3.5" />
                    ) : (
                      <ArrowUpRight className="size-3.5" />
                    )}
                    {formatSignedPercent(growthValue)}
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span>{t("revenueAllTime", { value: allTimeRevenue })}</span>
            </p>
          </div>

          <div className="min-w-0 space-y-1.5 @min-[26rem]:pl-5">
            <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              {t("modes.projects")}
            </p>
            <p
              className={cn(
                "text-2xl leading-tight font-bold tabular-nums",
                item.periodLinkedProjects > 0 ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {formatNumber(item.periodLinkedProjects)}
            </p>
            <p className="text-muted-foreground text-xs leading-snug tabular-nums">
              {t("projectsTotal", { total: formatNumber(item.totalLinkedProjects) })}
            </p>
          </div>
        </section>

        {insight !== null && (
          <p className="bg-warning-soft text-warning rounded-xl px-3.5 py-2 text-xs leading-snug font-semibold">
            {t(insight)}
          </p>
        )}

        {item.industries.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-muted-foreground mr-0.5 text-xs font-semibold tracking-wider uppercase">
              {t("industriesLabel")}
            </span>
            {item.industries.map((industry) => (
              <span
                key={industry.id}
                className="border-border bg-secondary/70 text-secondary-foreground rounded-full border px-2.5 py-0.5 text-xs font-medium"
              >
                {industry.name}
              </span>
            ))}
          </div>
        )}

        <footer className="border-border mt-auto flex items-center justify-between gap-3 border-t pt-3 text-xs">
          <TruncatedText
            text={t("partnersCount", { count: item.partnerCount })}
            lines={1}
            className="text-muted-foreground min-w-0 flex-1 tabular-nums"
          />
          {canReadDetail && (
            <Link
              href={PATHS.PRODUCTS.DETAIL(item.id)}
              onClick={(event) => event.stopPropagation()}
              className="text-primary inline-flex shrink-0 items-center gap-1 font-semibold whitespace-nowrap hover:underline"
            >
              {t("viewDetail")}
              <ArrowRight className="size-3.5" />
            </Link>
          )}
        </footer>
      </div>
    </AppTooltip>
  );
};
