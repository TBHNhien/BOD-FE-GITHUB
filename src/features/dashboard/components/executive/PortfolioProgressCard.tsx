"use client";

import { useTranslations } from "next-intl";
import { DonutChart, SectionCard } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatNumber } from "@/shared/utils/format.utils";
import type { ExecutivePortfolioData } from "../../types/dashboard.type";
import { DonutLegend } from "./chart-parts";

interface PortfolioProgressCardProps {
  summary: ExecutivePortfolioData["summary"];
}

/** THẬT: đếm theo `scheduleStatus` từ `/dashboard/executive/portfolio`. */
export const PortfolioProgressCard = ({ summary }: PortfolioProgressCardProps) => {
  const t = useTranslations("overview.executive.portfolio");

  const segments = [
    { label: t("onTrack"), value: summary.onTrackCount, color: "var(--chart-1)" },
    { label: t("atRisk"), value: summary.atRiskCount, color: "var(--chart-2)" },
    { label: t("delayed"), value: summary.delayedCount, color: "var(--destructive)" },
    { label: t("notAssessed"), value: summary.notAssessedCount, color: "var(--muted-foreground)" },
  ];

  return (
    <SectionCard title={t("title")} subtitle={t("subtitle")} viewAllHref={PATHS.PROJECTS.ROOT}>
      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <DonutChart
          ariaLabel={t("title")}
          segments={segments}
          center={
            <>
              <span className="text-foreground text-2xl font-extrabold tracking-[-0.03em] tabular-nums">
                {formatNumber(summary.totalProjectCount)}
              </span>
              <span className="text-muted-foreground text-xs">{t("center")}</span>
            </>
          }
        />
        <DonutLegend
          items={segments.map((seg) => ({
            label: seg.label,
            value: formatNumber(seg.value),
            color: seg.color,
          }))}
        />
      </div>
    </SectionCard>
  );
};
