"use client";

import { Bell, Check, ChevronRight, TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { DonutChart, ProgressBar, SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { StrategyOverviewData } from "../../types/strategy.type";
import { LegendList } from "./LegendList";
import { SEGMENT_COLORS } from "./strategy.utils";

export const StrategyInitiativesCard = ({
  initiatives,
}: {
  initiatives: StrategyOverviewData["initiatives"];
}) => {
  const t = useTranslations("overview.strategy");

  return (
    <SectionCard
      mock
      titlePill="primary"
      title={t("initiativesTitle")}
      subtitle={t("initiativesSubtitle")}
      viewAllHref="#okr-list"
      viewAllLabel={t("viewAll")}
    >
      <ul className="divide-border divide-y">
        {initiatives.map((item) => (
          <li
            key={item.code}
            className="grid grid-cols-[2rem_1fr_auto] items-center gap-3 py-2.5 first:pt-0 last:pb-0"
          >
            <span className="bg-success-soft text-success flex size-8 items-center justify-center rounded-lg font-mono text-xs font-bold">
              {item.progress >= 100 ? <Check aria-hidden className="size-4" /> : item.code}
            </span>
            <div className="min-w-0 space-y-1.5">
              <p className="text-foreground text-sm leading-snug">{item.name}</p>
              <ProgressBar value={item.progress} ariaLabel={item.name} />
            </div>
            <span className="text-foreground text-sm font-semibold tabular-nums">
              {formatNumber(item.progress)}%
            </span>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};

export const StrategyResourceCard = ({
  allocation,
}: {
  allocation: StrategyOverviewData["resourceAllocation"];
}) => {
  const t = useTranslations("overview.strategy");
  const segments = allocation.segments.map((seg, idx) => ({
    label: seg.label,
    value: seg.percent,
    color: SEGMENT_COLORS[idx % SEGMENT_COLORS.length],
  }));

  return (
    <SectionCard
      mock
      titlePill="primary"
      title={t("resourceTitle")}
      subtitle={t("resourceSubtitle")}
    >
      <div className="flex flex-wrap items-center gap-6">
        <DonutChart
          segments={segments}
          ariaLabel={t("resourceTitle")}
          center={
            <>
              <span className="text-foreground text-xl font-bold tracking-tight tabular-nums">
                {formatDecimal(allocation.totalBudgetBillion)} {t("billionUnit")}
              </span>
              <span className="text-muted-foreground text-xs">{t("budgetTotal")}</span>
            </>
          }
        />
        <LegendList
          items={segments.map((seg) => ({
            label: seg.label,
            value: `${formatNumber(seg.value)}%`,
            color: seg.color,
          }))}
        />
      </div>
    </SectionCard>
  );
};

export const StrategyAlertsCard = ({ alerts }: { alerts: StrategyOverviewData["alerts"] }) => {
  const t = useTranslations("overview.strategy");

  return (
    <SectionCard
      mock
      titlePill="warning"
      title={t("alertsTitle")}
      subtitle={t("alertsSubtitle")}
      headerRight={<Bell aria-hidden className="text-warning size-5" />}
    >
      <ul className="divide-border divide-y">
        {alerts.map((alert) => {
          const Icon = alert.severity === "high" ? TriangleAlert : Bell;
          return (
            <li
              key={alert.key}
              className="grid grid-cols-[auto_1fr_auto] items-start gap-3 py-3 first:pt-0 last:pb-0"
            >
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-full",
                  alert.severity === "high"
                    ? "bg-destructive/10 text-destructive"
                    : "bg-warning-soft text-warning",
                )}
              >
                <Icon aria-hidden className="size-4" />
                <span className="sr-only">{t(`priority.${alert.severity}`)}</span>
              </span>
              <div className="min-w-0 space-y-0.5">
                <p className="text-foreground text-sm leading-snug font-semibold">{alert.title}</p>
                <p className="text-muted-foreground text-xs">{alert.detail}</p>
              </div>
              <ChevronRight aria-hidden className="text-warning mt-1.5 size-4 shrink-0" />
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
};
