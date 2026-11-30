"use client";

import { useTranslations } from "next-intl";
import { ComboChart, DonutChart, HeatMatrix, ProgressBar, SectionCard } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import type { RiskOverviewData } from "../../types/risk.type";
import { LegendList } from "../strategy/LegendList";
import { SEGMENT_COLORS } from "../strategy/strategy.utils";
import { RISK_LEVEL_COLOR, RISK_LEVEL_PROGRESS, RISK_SCALE_ORDER } from "./risk.utils";

const percentOf = (value: number, total: number) =>
  formatNumber(Math.round((value / Math.max(1, total)) * 100));

export const RiskMatrixCard = ({ data }: { data: RiskOverviewData }) => {
  const t = useTranslations("overview.risk");
  const labelOf = (scale: (typeof RISK_SCALE_ORDER)[number], level: number) =>
    `${t(`scale.${scale}`)} (${level})`;
  const rowLabels = RISK_SCALE_ORDER.map((scale, idx) => labelOf(scale, 5 - idx));
  const colLabels = [...RISK_SCALE_ORDER].reverse().map((scale, idx) => labelOf(scale, idx + 1));

  return (
    <SectionCard
      mock
      title={t("matrixTitle")}
      subtitle={t("matrixSubtitle")}
      className="lg:col-span-7"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_12rem]">
        <HeatMatrix
          rowLabels={rowLabels}
          colLabels={colLabels}
          cells={data.matrix}
          rowAxisLabel={t("impactAxis")}
          colAxisLabel={t("likelihoodAxis")}
          ariaLabel={t("matrixTitle")}
        />
        <div className="space-y-3">
          <p className="text-foreground text-sm font-semibold tabular-nums">
            {t("totalRisks", { count: formatNumber(data.totalRisks) })}
          </p>
          <LegendList
            items={data.levelCounts.map((item) => ({
              label: t(`levelName.${item.level}`),
              value: `${formatNumber(item.count)} (${percentOf(item.count, data.totalRisks)}%)`,
              color: RISK_LEVEL_COLOR[item.level],
            }))}
          />
        </div>
      </div>
    </SectionCard>
  );
};

export const RiskGroupCard = ({ data }: { data: RiskOverviewData }) => {
  const t = useTranslations("overview.risk");
  const segments = data.groups.map((group, idx) => ({
    label: group.label,
    value: group.count,
    color: SEGMENT_COLORS[idx % SEGMENT_COLORS.length],
  }));

  return (
    <SectionCard
      mock
      title={t("groupTitle")}
      subtitle={t("groupSubtitle")}
      className="lg:col-span-5"
    >
      <div className="flex flex-wrap items-center gap-6">
        <DonutChart
          segments={segments}
          ariaLabel={t("groupTitle")}
          center={
            <>
              <span className="text-foreground text-2xl font-extrabold tracking-[-0.025em] tabular-nums">
                {formatNumber(data.totalRisks)}
              </span>
              <span className="text-muted-foreground text-xs">{t("groupCenter")}</span>
            </>
          }
        />
        <LegendList
          items={segments.map((seg) => ({
            label: seg.label,
            value: `${formatNumber(seg.value)} (${percentOf(seg.value, data.totalRisks)}%)`,
            color: seg.color,
          }))}
        />
      </div>
    </SectionCard>
  );
};

export const RiskTrendCard = ({ trend }: { trend: RiskOverviewData["trend"] }) => {
  const t = useTranslations("overview.risk");

  return (
    <SectionCard
      mock
      title={t("trendTitle")}
      subtitle={t("trendSubtitle")}
      className="lg:col-span-7"
    >
      <ComboChart
        labels={trend.labels}
        bars={[
          { label: t("newRisksLegend"), color: "var(--chart-3)", values: trend.newRisks },
          { label: t("resolvedLegend"), color: "var(--chart-1)", values: trend.resolved },
        ]}
        lines={[{ label: t("backlogLegend"), color: "var(--chart-2)", values: trend.backlog }]}
        formatTick={(value) => formatNumber(Math.round(value))}
        ariaLabel={t("trendTitle")}
      />
      <div className="text-muted-foreground mt-3 flex flex-wrap items-center gap-4 text-xs font-medium">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-xs bg-(--chart-3)" />
          {t("newRisksLegend")}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-xs bg-(--chart-1)" />
          {t("resolvedLegend")}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-(--chart-2)" />
          {t("backlogLegend")}
        </span>
      </div>
    </SectionCard>
  );
};

export const RiskLevelStatusCard = ({ data }: { data: RiskOverviewData }) => {
  const t = useTranslations("overview.risk");

  return (
    <SectionCard
      mock
      title={t("levelStatusTitle")}
      subtitle={t("levelStatusSubtitle")}
      className="lg:col-span-5"
    >
      <ul className="space-y-4">
        {data.levelCounts.map((item) => {
          const share = Math.round((item.count / Math.max(1, data.totalRisks)) * 100);
          return (
            <li key={item.level} className="grid grid-cols-[6.5rem_1fr_auto] items-center gap-3">
              <span className="text-foreground text-sm">{t(`levelName.${item.level}`)}</span>
              <ProgressBar
                value={share}
                tone={RISK_LEVEL_PROGRESS[item.level]}
                ariaLabel={t(`levelName.${item.level}`)}
              />
              <span className="text-foreground text-sm font-semibold tabular-nums">
                {formatNumber(item.count)}{" "}
                <span className="text-muted-foreground text-xs font-medium">
                  ({formatNumber(share)}%)
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
};
