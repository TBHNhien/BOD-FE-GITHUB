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
      <div className="text-muted-foreground mb-3 flex flex-wrap items-center justify-center gap-5 text-xs font-medium">
        <span className="inline-flex items-center gap-1.5">
          <span className="bg-destructive/70 size-2.5 rounded-xs" />
          {t("newRisksLegend")}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="bg-chart-1 size-2.5 rounded-xs" />
          {t("resolvedLegend")}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="bg-chart-3 size-2.5 rounded-full" />
          {t("backlogLegend")}
        </span>
      </div>
      <ComboChart
        labels={trend.labels}
        bars={[
          { label: t("newRisksLegend"), color: "var(--destructive)", values: trend.newRisks },
          { label: t("resolvedLegend"), color: "var(--chart-1)", values: trend.resolved },
        ]}
        lines={[{ label: t("backlogLegend"), color: "var(--chart-3)", values: trend.backlog }]}
        formatTick={(value) => formatNumber(Math.round(value))}
        ariaLabel={t("trendTitle")}
      />
    </SectionCard>
  );
};

export const RiskLevelStatusCard = ({ data }: { data: RiskOverviewData }) => {
  const t = useTranslations("overview.risk");
  const maxCount = Math.max(1, ...data.levelCounts.map((item) => item.count));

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
            <li key={item.level} className="grid grid-cols-[6.5rem_1fr_2.75rem] items-center gap-3">
              <span className="text-foreground text-sm font-medium">
                {t(`levelName.${item.level}`)}
              </span>
              <div className="flex items-center gap-2">
                <ProgressBar
                  value={(item.count / maxCount) * 100}
                  tone={RISK_LEVEL_PROGRESS[item.level]}
                  ariaLabel={t(`levelName.${item.level}`)}
                  className="h-2.5 flex-1"
                />
                <span
                  className="w-6 shrink-0 text-right text-sm font-bold tabular-nums"
                  style={{ color: RISK_LEVEL_COLOR[item.level] }}
                >
                  {formatNumber(item.count)}
                </span>
              </div>
              <span className="text-muted-foreground text-right text-xs font-medium tabular-nums">
                {formatNumber(share)}%
              </span>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
};
