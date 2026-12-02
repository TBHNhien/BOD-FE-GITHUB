"use client";

import type { KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppTooltip, StatusBadge, TruncatedText } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import {
  formatDecimal,
  formatNumber,
  formatSignedPercent,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import type {
  ProductAnalyticsItem,
  ProductTopAiTaskItem,
} from "../../types/product-analytics.type";
import {
  formatAnalyticsPrimaryMetric,
  formatCompactTokens,
  formatSuccessRate,
  normalizeProductStatus,
  resolveAnalyticsInsight,
  resolveAnalyticsStatusTone,
} from "../../utils/product-analytics.utils";

interface ProductAnalyticsCardProps {
  item: ProductAnalyticsItem;
  rank: number;
  topTask?: ProductTopAiTaskItem;
  canReadDetail: boolean;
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

interface StatCellProps {
  label: string;
  value: string;
  valueClassName?: string;
}

const StatCell = ({ label, value, valueClassName }: StatCellProps) => (
  <div className="bg-muted/40 min-w-0 rounded-xl px-3 py-2.5">
    <dt className="text-muted-foreground text-xs font-medium">{label}</dt>
    <dd
      className={cn(
        "mt-1 text-base leading-snug font-bold tabular-nums",
        valueClassName ?? "text-foreground",
      )}
    >
      {value}
    </dd>
  </div>
);

const getSuccessRateTone = (rate: number | null): string => {
  if (rate === null) return "text-muted-foreground";
  if (rate >= 95) return "text-success";
  if (rate >= 85) return "text-warning";
  return "text-destructive";
};

const getGrowthTone = (value: number): string => {
  if (value > 0) return "text-success";
  if (value < 0) return "text-destructive";
  return "text-muted-foreground";
};

const hasRecordedAiCost = (item: ProductAnalyticsItem): boolean =>
  item.aiCostUsd > 0 ||
  item.aiCostVnd > 0 ||
  item.aiCostsByCurrency.some((entry) => entry.amount > 0);

const buildFooterSummary = (
  item: ProductAnalyticsItem,
  topTask: ProductTopAiTaskItem | undefined,
  modelsFallback: string,
  partnersLabel: string,
): string => {
  const parts: string[] = [];
  const modelName = topTask?.aiModelDisplayName || topTask?.modelName;
  if (modelName) parts.push(modelName);
  if (item.aiProviders.length > 0) parts.push(item.aiProviders.join(", "));
  if (topTask?.taskName) parts.push(topTask.taskName);
  if (parts.length === 0) parts.push(modelsFallback);
  parts.push(partnersLabel);
  return parts.join(" · ");
};

export const ProductAnalyticsCard = ({
  item,
  rank,
  topTask,
  canReadDetail,
  onSelect,
}: ProductAnalyticsCardProps) => {
  const t = useTranslations("products.analytics.matrix");
  const tStatus = useTranslations("products.status");

  const knownStatus = normalizeProductStatus(item.status);
  const statusLabel = knownStatus ? tStatus(knownStatus) : item.status;
  const insight = resolveAnalyticsInsight(item, knownStatus === "Active");
  const ownerLine = item.ownerName ? t("ownerLabel", { owner: item.ownerName }) : "";
  const hasCost = hasRecordedAiCost(item);
  const tokenBarWidth =
    item.tokenSharePercent > 0 ? Math.max(1, Math.min(100, item.tokenSharePercent)) : 0;

  const footerText = buildFooterSummary(
    item,
    topTask,
    t("modelsCount", { active: item.activeAiModelCount, total: item.aiModelCount }),
    t("partnersCount", { count: item.partnerCount }),
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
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

  const growthValue = item.revenueGrowthPercent;
  const hasGrowth = growthValue !== null && !Number.isNaN(growthValue);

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

        <section className="sm:divide-border grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-0 sm:divide-x">
          <div className="min-w-0 space-y-1.5 sm:pr-4">
            <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              {t("modes.revenue")}
            </p>
            <p
              className={cn(
                "text-2xl leading-tight font-bold tabular-nums",
                item.contractRevenue > 0 ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {formatVndCurrency(item.contractRevenue)}
            </p>
            <p className="text-muted-foreground flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs leading-snug tabular-nums">
              {hasGrowth && (
                <>
                  <span
                    className={cn(
                      "inline-flex items-center gap-0.5 font-medium",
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
              <span>
                {t("revenueAllTime", {
                  value: formatVndCurrency(item.totalContractRevenueAllTime),
                })}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t("projectsInPeriod", { count: formatNumber(item.periodLinkedProjects) })}
              </span>
            </p>
          </div>

          <div className="min-w-0 space-y-1.5 sm:pl-5">
            <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              {t("modes.cost")}
            </p>
            <p
              className={cn(
                "text-2xl leading-tight font-bold break-words tabular-nums",
                hasCost ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {formatAnalyticsPrimaryMetric(item, "cost")}
            </p>
            <p className="text-muted-foreground text-xs leading-snug tabular-nums">
              {t("callsCount", { count: formatNumber(item.aiRequests) })}
            </p>
          </div>
        </section>

        {insight !== null && (
          <p className="bg-warning-soft text-warning rounded-xl px-3.5 py-2 text-xs leading-snug font-semibold">
            {t(insight)}
          </p>
        )}

        <dl className="grid grid-cols-2 gap-2.5 @min-[26rem]:grid-cols-4">
          <StatCell
            label={t("modes.tokens")}
            value={formatCompactTokens(item.totalTokens)}
            valueClassName={item.totalTokens > 0 ? "text-foreground" : "text-muted-foreground"}
          />
          <StatCell
            label={t("tileCalls")}
            value={formatNumber(item.aiRequests)}
            valueClassName={item.aiRequests > 0 ? "text-foreground" : "text-muted-foreground"}
          />
          <StatCell
            label={t("tileSuccess")}
            value={formatSuccessRate(item.aiSuccessRatePercent)}
            valueClassName={getSuccessRateTone(item.aiSuccessRatePercent)}
          />
          <StatCell
            label={t("tileErrors")}
            value={formatNumber(item.aiErrors)}
            valueClassName={item.aiErrors > 0 ? "text-foreground" : "text-muted-foreground"}
          />
        </dl>

        <section className="space-y-1.5">
          <div className="text-muted-foreground flex flex-wrap items-baseline justify-between gap-2 text-xs tabular-nums">
            <span className="font-medium">
              {t("tokenShareLabel", { share: formatDecimal(item.tokenSharePercent) })}
            </span>
            <span>
              {t("tokenBreakdown", {
                input: formatCompactTokens(item.inputTokens),
                cached: formatCompactTokens(item.cachedInputTokens),
                output: formatCompactTokens(item.outputTokens),
              })}
            </span>
          </div>
          <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${tokenBarWidth}%`,
                backgroundColor: "var(--chart-1)",
              }}
            />
          </div>
        </section>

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
            text={footerText}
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
