"use client";

import { formatDonutShare } from "@/shared/utils/donut.utils";

import { useState } from "react";
import { Building2, Layers, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { isForbiddenError } from "@/shared/api/errors";
import {
  AnimatedNumber,
  AppButton,
  DonutChart,
  DonutLegend,
  SectionCard,
} from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import { resolveStatusBreakdownColor } from "../constants/crm.constants";
import type { CrmStatusBreakdownData, CrmStatusCountItem } from "../types/crm.type";
import { CrmDonutSkeleton } from "./skeletons/CrmFunnelSkeleton";

interface CrmStatusBreakdownSectionProps {
  opportunities?: CrmStatusBreakdownData["opportunities"];
  leads?: CrmStatusBreakdownData["leads"];
  customers?: CrmStatusBreakdownData["customers"];
  breakdownLoading?: boolean;
  breakdownError?: unknown;
  onRetryBreakdown?: () => void;
}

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
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const hasData = total > 0;
  const forbidden = isForbiddenError(error);

  return (
    <SectionCard title={title} titleIcon={TitleIcon} className="h-full">
      {loading ? (
        <CrmDonutSkeleton />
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
        <p className="text-muted-foreground py-6 text-center text-xs">
          {t("overview.statusBreakdown.empty")}
        </p>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <div className="mx-auto w-40 shrink-0">
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent
              ariaLabel={title}
              hoveredLabel={hoveredLabel}
              onHoverChange={setHoveredLabel}
              segments={items
                .filter((item) => item.count > 0)
                .map((item) => ({
                  label: item.label,
                  value: item.count,
                  color: colorFor(item.status),
                  tooltipValue: formatNumber(item.count),
                }))}
              center={
                <>
                  <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                    <AnimatedNumber value={total} format={(n) => formatNumber(Math.round(n))} />
                  </span>
                  <span className="text-muted-foreground text-xs">{centerLabel}</span>
                </>
              }
            />
          </div>
          <div className="border-border w-full border-t pt-3">
            <DonutLegend
              columns={2}
              hoveredLabel={hoveredLabel}
              onHoverChange={setHoveredLabel}
              items={items.map((item) => ({
                key: item.status,
                label: item.label,
                color: colorFor(item.status),
                value: formatNumber(item.count),
                share: formatDonutShare(item.percentage),
              }))}
            />
          </div>
        </div>
      )}
    </SectionCard>
  );
};

export const CrmStatusBreakdownSection = ({
  opportunities,
  leads,
  customers,
  breakdownLoading = false,
  breakdownError,
  onRetryBreakdown,
}: CrmStatusBreakdownSectionProps) => {
  const t = useTranslations("crm");
  const leadLabels = new Map([
    ["NEW", t("overview.statusBreakdown.leadStatuses.NEW")],
    ["CONTACTED", t("overview.statusBreakdown.leadStatuses.CONTACTED")],
    ["QUALIFIED", t("overview.statusBreakdown.leadStatuses.QUALIFIED")],
    ["DISQUALIFIED", t("overview.statusBreakdown.leadStatuses.DISQUALIFIED")],
    ["CONVERTED", t("overview.statusBreakdown.leadStatuses.CONVERTED")],
  ]);
  const opportunityLabels = new Map([
    ["DISCOVERY", t("overview.statusBreakdown.opportunityStages.DISCOVERY")],
    ["PROPOSAL", t("overview.statusBreakdown.opportunityStages.PROPOSAL")],
    ["QUOTATION", t("overview.statusBreakdown.opportunityStages.QUOTATION")],
    ["NEGOTIATION", t("overview.statusBreakdown.opportunityStages.NEGOTIATION")],
    ["CLOSED_WON", t("overview.statusBreakdown.opportunityStages.CLOSED_WON")],
    ["CLOSED_LOST", t("overview.statusBreakdown.opportunityStages.CLOSED_LOST")],
  ]);
  const customerLabels = new Map([
    ["ACTIVE", t("customers.statusOptions.ACTIVE")],
    ["INACTIVE", t("customers.statusOptions.INACTIVE")],
    ["DRAFT", t("customers.statusOptions.DRAFT")],
  ]);

  const leadItems = (leads?.items ?? []).map((item) => ({
    ...item,
    label: leadLabels.get(item.status.trim().toUpperCase()) ?? item.label,
  }));
  const opportunityItems = (opportunities?.items ?? []).map((item) => ({
    ...item,
    label: opportunityLabels.get(item.status.trim().toUpperCase()) ?? item.label,
  }));
  const customerItems = (customers?.items ?? []).map((item) => ({
    ...item,
    label: customerLabels.get(item.status.trim().toUpperCase()) ?? item.label,
  }));

  return (
    <section
      aria-label={t("overview.statusBreakdown.title")}
      className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
    >
      <StageDonutCard
        title={t("overview.statusBreakdown.leads")}
        titleIcon={UserPlus}
        total={leads?.total ?? 0}
        centerLabel={t("overview.statusBreakdown.leadsCenter")}
        items={leadItems}
        colorFor={(status) => resolveStatusBreakdownColor("leads", status)}
        loading={breakdownLoading}
        error={breakdownError}
        onRetry={onRetryBreakdown}
      />
      <StageDonutCard
        title={t("overview.statusBreakdown.opportunities")}
        titleIcon={Layers}
        total={opportunities?.total ?? 0}
        centerLabel={t("overview.statusBreakdown.opportunitiesCenter")}
        items={opportunityItems}
        colorFor={(status) => resolveStatusBreakdownColor("opportunities", status)}
        loading={breakdownLoading}
        error={breakdownError}
        onRetry={onRetryBreakdown}
      />
      <StageDonutCard
        title={t("overview.statusBreakdown.customers")}
        titleIcon={Building2}
        total={customers?.total ?? 0}
        centerLabel={t("overview.statusBreakdown.customersCenter")}
        items={customerItems}
        colorFor={(status) => resolveStatusBreakdownColor("customers", status)}
        loading={breakdownLoading}
        error={breakdownError}
        onRetry={onRetryBreakdown}
      />
    </section>
  );
};
