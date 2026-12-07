"use client";

import { Building2, Layers, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { isForbiddenError } from "@/shared/api/errors";
import { AppButton, DonutChart, DonutLegend, SectionCard, Skeleton } from "@/shared/components";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import {
  CRM_OPEN_STAGES,
  CRM_PIPELINE_STAGE_COLOR,
  resolveStatusBreakdownColor,
} from "../constants/crm.constants";
import type {
  CrmFunnelData,
  CrmOpenPipelineStage,
  CrmStatusBreakdownData,
  CrmStatusCountItem,
} from "../types/crm.type";

interface CrmStatusBreakdownSectionProps {
  data: CrmFunnelData;
  leads?: CrmStatusBreakdownData["leads"];
  customers?: CrmStatusBreakdownData["customers"];
  breakdownLoading?: boolean;
  breakdownError?: unknown;
  onRetryBreakdown?: () => void;
}

const formatShare = (percentage: number): string =>
  Number.isInteger(percentage) ? `${percentage}%` : `${formatDecimal(percentage)}%`;

const StageDonutCard = ({
  title,
  titleIcon: TitleIcon,
  total,
  centerLabel,
  items,
  colorFor,
  loading = false,
  error,
  onRetry,
}: {
  title: string;
  titleIcon: typeof UserPlus;
  total: number;
  centerLabel: string;
  items: readonly CrmStatusCountItem[];
  colorFor: (status: string) => string;
  loading?: boolean;
  error?: unknown;
  onRetry?: () => void;
}) => {
  const t = useTranslations("crm");
  const tCommon = useTranslations("common");
  const hasData = total > 0;
  const forbidden = isForbiddenError(error);

  return (
    <SectionCard title={title} titleIcon={TitleIcon} className="h-full">
      {loading ? (
        <div className="flex items-center justify-center gap-6">
          <Skeleton className="size-40 shrink-0 rounded-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-3 w-32" />
          </div>
        </div>
      ) : error ? (
        <div className="flex flex-col items-start gap-3">
          <p className="text-muted-foreground text-xs">
            {forbidden ? tCommon("forbiddenDescription") : tCommon("errorTitle")}
          </p>
          {Boolean(onRetry) && !forbidden && (
            <AppButton type="button" variant="outline" size="sm" onClick={onRetry}>
              {tCommon("retry")}
            </AppButton>
          )}
        </div>
      ) : !hasData ? (
        <p className="text-muted-foreground text-xs">{t("overview.statusBreakdown.empty")}</p>
      ) : (
        <div className="@container">
          <div className="flex flex-col items-center justify-center gap-4 @min-[18rem]:flex-row @min-[18rem]:gap-6">
            <div className="w-2/5 max-w-40 min-w-28 shrink">
              <DonutChart
                fluid
                size={160}
                thickness={32}
                showPercent
                ariaLabel={title}
                segments={items
                  .filter((item) => item.count > 0)
                  .map((item) => ({
                    label: item.label,
                    value: item.count,
                    color: colorFor(item.status),
                  }))}
                center={
                  <>
                    <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                      {formatNumber(total)}
                    </span>
                    <span className="text-muted-foreground text-xs">{centerLabel}</span>
                  </>
                }
              />
            </div>
            <DonutLegend
              items={items.map((item) => ({
                key: item.status,
                label: item.label,
                color: colorFor(item.status),
                value: formatNumber(item.count),
                share: formatShare(item.percentage),
              }))}
            />
          </div>
        </div>
      )}
    </SectionCard>
  );
};

export const CrmStatusBreakdownSection = ({
  data,
  leads,
  customers,
  breakdownLoading = false,
  breakdownError,
  onRetryBreakdown,
}: CrmStatusBreakdownSectionProps) => {
  const t = useTranslations("crm");

  const stageLabels = {
    DISCOVERY: t("enums.stage.DISCOVERY"),
    EVALUATION: t("enums.stage.EVALUATION"),
    PROPOSAL: t("enums.stage.PROPOSAL"),
    NEGOTIATION: t("enums.stage.NEGOTIATION"),
  } satisfies Record<CrmOpenPipelineStage, string>;

  const optyItems = CRM_OPEN_STAGES.map((stage) => {
    const row = data.stageBreakdowns.find((item) => item.stage === stage);
    const count = row?.count ?? 0;
    return {
      status: stage,
      label: stageLabels[stage],
      count,
      percentage: 0,
    };
  });
  const optyTotal = optyItems.reduce((sum, item) => sum + item.count, 0);
  const optyWithShare = optyItems.map((item) => ({
    ...item,
    percentage: optyTotal > 0 ? Math.round((item.count / optyTotal) * 100) : 0,
  }));

  return (
    <section
      aria-label={t("overview.statusBreakdown.title")}
      className="grid grid-cols-1 gap-4 xl:grid-cols-3"
    >
      <StageDonutCard
        title={t("overview.statusBreakdown.leads")}
        titleIcon={UserPlus}
        total={leads?.total ?? 0}
        centerLabel={t("overview.statusBreakdown.leadsCenter")}
        items={leads?.items ?? []}
        colorFor={(status) => resolveStatusBreakdownColor("leads", status)}
        loading={breakdownLoading}
        error={breakdownError}
        onRetry={onRetryBreakdown}
      />
      <StageDonutCard
        title={t("overview.statusBreakdown.opportunities")}
        titleIcon={Layers}
        total={optyTotal}
        centerLabel={t("overview.statusBreakdown.opportunitiesCenter")}
        items={optyWithShare}
        colorFor={(status) =>
          CRM_PIPELINE_STAGE_COLOR[status as CrmOpenPipelineStage] ?? "var(--chart-5)"
        }
      />
      <StageDonutCard
        title={t("overview.statusBreakdown.customers")}
        titleIcon={Building2}
        total={customers?.total ?? 0}
        centerLabel={t("overview.statusBreakdown.customersCenter")}
        items={customers?.items ?? []}
        colorFor={(status) => resolveStatusBreakdownColor("customers", status)}
        loading={breakdownLoading}
        error={breakdownError}
        onRetry={onRetryBreakdown}
      />
    </section>
  );
};
