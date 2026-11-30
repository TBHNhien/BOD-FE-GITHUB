"use client";

import { useTranslations } from "next-intl";
import { ComboChart, DonutChart, SectionCard } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import type { StrategyOverviewData } from "../../types/strategy.type";
import { LegendList } from "./LegendList";

export const OkrCompletionCard = ({
  completion,
}: {
  completion: StrategyOverviewData["okrCompletion"];
}) => {
  const t = useTranslations("overview.strategy");
  const total = completion.achieved + completion.inProgress + completion.atRisk;
  const share = (value: number) =>
    `${formatNumber(Math.round((value / Math.max(1, total)) * 100))}%`;

  const segments = [
    { label: t("achieved"), value: completion.achieved, color: "var(--chart-1)" },
    { label: t("inProgress"), value: completion.inProgress, color: "var(--chart-2)" },
    { label: t("atRiskLegend"), value: completion.atRisk, color: "var(--chart-3)" },
  ];

  return (
    <SectionCard
      mock
      titlePill="primary"
      title={t("completionTitle")}
      subtitle={t("completionSubtitle")}
    >
      <div className="flex flex-wrap items-center gap-6">
        <DonutChart
          segments={segments}
          ariaLabel={t("completionTitle")}
          center={
            <>
              <span className="text-foreground text-2xl font-extrabold tracking-[-0.025em] tabular-nums">
                {formatNumber(completion.percent)}%
              </span>
              <span className="text-muted-foreground text-xs">{t("completionCenter")}</span>
            </>
          }
        />
        <LegendList
          items={segments.map((seg) => ({
            label: `${seg.label} (${formatNumber(seg.value)})`,
            value: share(seg.value),
            color: seg.color,
          }))}
        />
      </div>
    </SectionCard>
  );
};

export const OkrQuarterlyCard = ({
  quarterly,
}: {
  quarterly: StrategyOverviewData["quarterly"];
}) => {
  const t = useTranslations("overview.strategy");

  return (
    <SectionCard
      mock
      titlePill="primary"
      title={t("quarterlyTitle")}
      subtitle={t("quarterlySubtitle")}
    >
      <div className="text-muted-foreground mb-3 flex flex-wrap items-center gap-4 text-xs font-medium">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-xs bg-(--chart-1)" />
          {t("actual")}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-(--chart-3)" />
          {t("plan")}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3.5 border-t-2 border-dashed border-(--chart-2)" />
          {t("yearTarget")}
        </span>
      </div>
      <ComboChart
        labels={quarterly.labels}
        bars={[{ label: t("actual"), color: "var(--chart-1)", values: quarterly.actual }]}
        lines={[
          { label: t("plan"), color: "var(--chart-3)", values: quarterly.plan },
          {
            label: t("yearTarget"),
            color: "var(--chart-2)",
            values: quarterly.yearTarget,
            dashed: true,
          },
        ]}
        formatTick={(value) => `${Math.round(value)}%`}
        formatBarValue={(value) => `${Math.round(value)}%`}
        height={200}
        ariaLabel={t("quarterlyTitle")}
      />
    </SectionCard>
  );
};
