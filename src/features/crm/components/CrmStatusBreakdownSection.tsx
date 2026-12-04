"use client";

import { Building2, Layers, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { DonutChart, DonutLegend, SectionCard } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import { CRM_OPEN_STAGES, CRM_PIPELINE_STAGE_COLOR } from "../constants/crm.constants";
import type { CrmFunnelData, CrmOpenPipelineStage, CrmStatusCountItem } from "../types/crm.type";

interface CrmStatusBreakdownSectionProps {
  data: CrmFunnelData;
}

/** Tỷ trọng mock theo mockup CEO — Lead / Customer chưa có API cơ cấu 4 giai đoạn. */
const LEAD_STAGE_WEIGHTS = [0.35, 0.27, 0.23, 0.15] as const;
const CUSTOMER_STAGE_WEIGHTS = [0.21, 0.25, 0.32, 0.22] as const;

const distributeByWeights = (total: number, weights: readonly number[]): number[] => {
  if (total <= 0) return weights.map(() => 0);
  const raw = weights.map((w) => Math.floor(total * w));
  let remainder = total - raw.reduce((sum, n) => sum + n, 0);
  let i = 0;
  while (remainder > 0) {
    raw[i % raw.length] += 1;
    remainder -= 1;
    i += 1;
  }
  return raw;
};

const toStageItems = (
  counts: readonly number[],
  labels: Record<CrmOpenPipelineStage, string>,
): CrmStatusCountItem[] => {
  const total = counts.reduce((sum, n) => sum + n, 0);
  return CRM_OPEN_STAGES.map((stage, index) => {
    const count = counts[index] ?? 0;
    return {
      status: stage,
      label: labels[stage],
      count,
      percentage: total > 0 ? Math.round((count / total) * 100) : 0,
    };
  });
};

const StageDonutCard = ({
  title,
  titleIcon: TitleIcon,
  total,
  centerLabel,
  items,
  mock = false,
}: {
  title: string;
  titleIcon: typeof UserPlus;
  total: number;
  centerLabel: string;
  items: readonly CrmStatusCountItem[];
  mock?: boolean;
}) => {
  const t = useTranslations("crm");
  const hasData = total > 0;

  return (
    <SectionCard title={title} titleIcon={TitleIcon} className="h-full" mock={mock}>
      {!hasData ? (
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
                segments={items.map((item) => ({
                  label: item.label,
                  value: item.count,
                  color: CRM_PIPELINE_STAGE_COLOR[item.status as CrmOpenPipelineStage],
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
                color: CRM_PIPELINE_STAGE_COLOR[item.status as CrmOpenPipelineStage],
                value: formatNumber(item.count),
                share: `${item.percentage}%`,
              }))}
            />
          </div>
        </div>
      )}
    </SectionCard>
  );
};

export const CrmStatusBreakdownSection = ({ data }: CrmStatusBreakdownSectionProps) => {
  const t = useTranslations("crm");

  const stageLabels = {
    DISCOVERY: t("enums.stage.DISCOVERY"),
    EVALUATION: t("enums.stage.EVALUATION"),
    PROPOSAL: t("enums.stage.PROPOSAL"),
    NEGOTIATION: t("enums.stage.NEGOTIATION"),
  } satisfies Record<CrmOpenPipelineStage, string>;

  const optyCounts = CRM_OPEN_STAGES.map((stage) => {
    const row = data.stageBreakdowns.find((item) => item.stage === stage);
    return row?.count ?? 0;
  });
  const optyItems = toStageItems(optyCounts, stageLabels);
  const optyTotal = optyCounts.reduce((sum, n) => sum + n, 0);

  const leadItems = toStageItems(
    distributeByWeights(data.leadCount, LEAD_STAGE_WEIGHTS),
    stageLabels,
  );
  const customerItems = toStageItems(
    distributeByWeights(data.customerCount, CUSTOMER_STAGE_WEIGHTS),
    stageLabels,
  );

  return (
    <section
      aria-label={t("overview.statusBreakdown.title")}
      className="grid grid-cols-1 gap-4 xl:grid-cols-3"
    >
      <StageDonutCard
        title={t("overview.statusBreakdown.leads")}
        titleIcon={UserPlus}
        total={data.leadCount}
        centerLabel={t("overview.statusBreakdown.leadsCenter")}
        items={leadItems}
        mock
      />
      <StageDonutCard
        title={t("overview.statusBreakdown.opportunities")}
        titleIcon={Layers}
        total={optyTotal}
        centerLabel={t("overview.statusBreakdown.opportunitiesCenter")}
        items={optyItems}
      />
      <StageDonutCard
        title={t("overview.statusBreakdown.customers")}
        titleIcon={Building2}
        total={data.customerCount}
        centerLabel={t("overview.statusBreakdown.customersCenter")}
        items={customerItems}
        mock
      />
    </section>
  );
};
