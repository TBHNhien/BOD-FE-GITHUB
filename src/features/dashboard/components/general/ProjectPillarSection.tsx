"use client";

import {
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  FileText,
  FolderKanban,
  Handshake,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { KpiTile, ProgressBar, SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import {
  formatBillionVnd,
  formatDecimal,
  formatNumber,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import type { ExecutiveOverviewData, ExecutivePortfolioData } from "../../types/dashboard.type";
import type { ProjectPillarMock } from "../../types/general.type";
import { deriveProjectPnl } from "../../utils/business-pillars.utils";

interface ProjectRealKpiStripProps {
  overview: ExecutiveOverviewData;
  portfolio: ExecutivePortfolioData;
}

/** 4 ô KPI THẬT (BE) riêng của trụ cột Dự án — viền liền nền trắng phẳng, không mock. */
export const ProjectRealKpiStrip = ({ overview, portfolio }: ProjectRealKpiStripProps) => {
  const t = useTranslations("overview.general.projectPillar.kpi");
  const { projectsKpi } = overview;
  const { summary } = portfolio;
  const attentionCount = summary.atRiskCount + summary.delayedCount;

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <KpiTile
        iconTone="info"
        label={t("active")}
        value={formatNumber(projectsKpi.activeCount)}
        icon={<FolderKanban className="size-4" />}
        hint={t("onScheduleHint", { onSchedule: formatNumber(projectsKpi.onScheduleCount) })}
      />
      <KpiTile
        iconTone="success"
        label={t("acceptedRevenue")}
        value={formatVndCurrency(summary.acceptedRevenue)}
        icon={<CheckCircle2 className="size-4" />}
      />
      <KpiTile
        iconTone="primary"
        label={t("pipelineRevenue")}
        value={formatVndCurrency(summary.totalPipelineRevenue)}
        icon={<FileText className="size-4" />}
      />
      <KpiTile
        iconTone="warning"
        accent={attentionCount > 0 ? "warning" : undefined}
        label={t("attention")}
        value={formatNumber(attentionCount)}
        icon={<AlertTriangle className="size-4" />}
        hint={t("attentionHint", {
          atRisk: formatNumber(summary.atRiskCount),
          delayed: formatNumber(summary.delayedCount),
        })}
      />
    </div>
  );
};

interface ProjectPnlAcceptanceCardProps {
  portfolio: ExecutivePortfolioData;
  pillar: ProjectPillarMock;
  className?: string;
}

/**
 * MOCK (trộn số nghiệm thu thật + biên lợi nhuận & hồ sơ mẫu): P&L dự án tổng hợp, tỷ lệ nghiệm thu và hồ sơ HĐ · PL · SoW · BBNT.
 */
export const ProjectPnlAcceptanceCard = ({
  portfolio,
  pillar,
  className,
}: ProjectPnlAcceptanceCardProps) => {
  const t = useTranslations("overview.general.projectPillar.pnlCard");
  const { summary } = portfolio;
  const pnl = deriveProjectPnl(summary.acceptedRevenue, summary.totalPipelineRevenue, pillar);

  return (
    <SectionCard mock titleIcon={FileCheck2} title={t("title")} className={className}>
      <div className="@container">
        <div className="divide-border grid grid-cols-1 divide-y @min-[26rem]:grid-cols-3 @min-[26rem]:divide-x @min-[26rem]:divide-y-0">
          <div className="flex flex-col items-start pb-3 @min-[26rem]:pr-4 @min-[26rem]:pb-0">
            <span className="text-muted-foreground text-xs font-medium">{t("revenue")}</span>
            <p className="text-foreground mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums">
              {formatVndCurrency(pnl.revenueVnd)}
            </p>
          </div>
          <div className="flex flex-col items-start py-3 @min-[26rem]:px-4 @min-[26rem]:py-0">
            <span className="text-muted-foreground text-xs font-medium">{t("cost")}</span>
            <p className="text-foreground mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums">
              {formatVndCurrency(pnl.costVnd)}
            </p>
          </div>
          <div className="flex flex-col items-start pt-3 @min-[26rem]:pt-0 @min-[26rem]:pl-4">
            <span className="text-muted-foreground text-xs font-medium">{t("profit")}</span>
            <p className="text-success mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums">
              {formatVndCurrency(pnl.profitVnd)}
            </p>
            <span className="text-muted-foreground mt-0.5 text-xs tabular-nums">
              {t("marginHint", { value: formatDecimal(pnl.marginPercent) })}
            </span>
          </div>
        </div>
      </div>

      <div className="border-border mt-4 border-t pt-3.5">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
          <span className="text-muted-foreground font-medium">{t("acceptanceTitle")}</span>
          <span className="text-foreground font-bold tabular-nums">
            {`${formatDecimal(pnl.acceptanceRatePercent)}%`}
          </span>
        </div>
        <ProgressBar
          value={pnl.acceptanceRatePercent}
          tone="success"
          ariaLabel={t("acceptanceAria")}
        />
      </div>

      <div className="border-border mt-4 border-t pt-3.5">
        <p className="text-muted-foreground mb-2.5 text-xs font-medium">{t("docsTitle")}</p>
        <div className="@container">
          <ul className="divide-border grid grid-cols-2 divide-y @min-[20rem]:grid-cols-4 @min-[20rem]:divide-x @min-[20rem]:divide-y-0">
            {pillar.docs.map((doc, idx) => (
              <li
                key={doc.code}
                className={cn(
                  "flex flex-col items-start py-2 @min-[20rem]:py-0",
                  idx % 2 === 1 && "border-border border-l pl-3 @min-[20rem]:border-l-0",
                  idx % 2 === 0 && "pr-3",
                  idx === 0 && "@min-[20rem]:pr-3 @min-[20rem]:pl-0",
                  idx > 0 && idx < pillar.docs.length - 1 && "@min-[20rem]:px-3",
                  idx === pillar.docs.length - 1 && "@min-[20rem]:pr-0 @min-[20rem]:pl-3",
                )}
              >
                <span className="text-muted-foreground text-xs font-medium">
                  {t(`docs.${doc.code}`)}
                </span>
                <span className="text-foreground mt-0.5 text-sm font-bold tabular-nums">
                  {`${formatNumber(doc.completedCount)}/${formatNumber(doc.totalCount)}`}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionCard>
  );
};

interface ProjectCrmSummaryCardProps {
  portfolio: ExecutivePortfolioData;
  pillar: ProjectPillarMock;
  className?: string;
}

/**
 * MOCK (trộn CRM theo dự án mẫu + phân bổ trạng thái tiến độ thật từ `portfolio.summary`).
 */
export const ProjectCrmSummaryCard = ({
  portfolio,
  pillar,
  className,
}: ProjectCrmSummaryCardProps) => {
  const t = useTranslations("overview.general.projectPillar.crmCard");
  const { summary } = portfolio;
  const { crm } = pillar;

  const crmStats = [
    { key: "openOpps", label: t("openOpps"), value: formatNumber(crm.openOpportunities) },
    {
      key: "pipelineValue",
      label: t("pipelineValue"),
      value: formatBillionVnd(crm.pipelineBillion),
    },
    { key: "winRate", label: t("winRate"), value: `${formatDecimal(crm.winRatePercent)}%` },
    { key: "wonInPeriod", label: t("wonInPeriod"), value: formatNumber(crm.wonInPeriod) },
  ];

  const scheduleSegments = [
    { key: "onTrack", label: t("onTrack"), count: summary.onTrackCount, color: "var(--chart-1)" },
    { key: "atRisk", label: t("atRisk"), count: summary.atRiskCount, color: "var(--chart-2)" },
    { key: "delayed", label: t("delayed"), count: summary.delayedCount, color: "var(--chart-3)" },
    {
      key: "notAssessed",
      label: t("notAssessed"),
      count: summary.notAssessedCount,
      color: "var(--muted-foreground)",
    },
  ];
  const scheduleTotal = scheduleSegments.reduce((sum, item) => sum + item.count, 0);

  return (
    <SectionCard mock titleIcon={Handshake} title={t("title")} className={className}>
      <div className="@container">
        <div className="divide-border grid grid-cols-1 divide-y @min-[20rem]:grid-cols-2 @min-[20rem]:divide-y-0">
          {crmStats.map((item, idx) => {
            const isRightCol = idx % 2 === 1;
            const isBottomRow = idx >= 2;
            return (
              <div
                key={item.key}
                className={cn(
                  "flex flex-col items-start py-2.5 first:pt-0 last:pb-0",
                  isRightCol &&
                    "@min-[20rem]:border-border @min-[20rem]:border-l @min-[20rem]:pl-4",
                  !isRightCol && "@min-[20rem]:pr-4",
                  isBottomRow &&
                    "@min-[20rem]:border-border @min-[20rem]:border-t @min-[20rem]:pt-3",
                  !isBottomRow && "@min-[20rem]:pt-0",
                )}
              >
                <span className="text-muted-foreground text-xs font-medium">{item.label}</span>
                <p className="text-foreground mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="border-border mt-4 border-t pt-3.5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <span className="text-muted-foreground font-medium">{t("scheduleTitle")}</span>
          <span className="text-foreground font-semibold tabular-nums">
            {t("projectCount", { count: formatNumber(scheduleTotal) })}
          </span>
        </div>

        <div className="bg-muted flex h-2 w-full overflow-hidden rounded-full" aria-hidden>
          {scheduleTotal > 0 &&
            scheduleSegments
              .filter((s) => s.count > 0)
              .map((seg) => (
                <div
                  key={seg.key}
                  className="h-full"
                  style={{
                    width: `${(seg.count / scheduleTotal) * 100}%`,
                    backgroundColor: seg.color,
                  }}
                />
              ))}
        </div>

        <ul className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
          {scheduleSegments.map((seg) => (
            <li key={seg.key} className="inline-flex items-center gap-1.5">
              <span
                aria-hidden
                className="size-2.5 shrink-0 rounded-xs"
                style={{ backgroundColor: seg.color }}
              />
              <span className="text-muted-foreground">{seg.label}</span>
              <span className="text-foreground font-semibold tabular-nums">
                ({formatNumber(seg.count)})
              </span>
            </li>
          ))}
        </ul>
      </div>
    </SectionCard>
  );
};
