"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, Page, TruncatedText, toast } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import type { CrmPipelineStage } from "../crm-demo.data";
import { useCrmBundle } from "../hooks/useCrmBundle";
import { CrmKpiCard, CrmPageSkeleton } from "../components/crm-ui";
import { PartnerSectionTabs } from "../components/PartnerSectionTabs";

const COLUMN_TOP_BORDER: Record<CrmPipelineStage, string> = {
  discover: "border-t-chart-4",
  evaluate: "border-t-chart-5",
  propose: "border-t-chart-2",
  negotiate: "border-t-chart-1",
};

export const CrmPipelineView = () => {
  const t = useTranslations("crmDemo");
  const { data: bundle } = useCrmBundle();

  if (!bundle) return <CrmPageSkeleton />;

  return (
    <Page
      title={t("pipeline.title")}
      subtitle={t("pipeline.subtitle")}
      breadcrumb={[
        { label: t("breadcrumbRoot"), href: PATHS.CRM.ROOT },
        { label: t("subNav.opportunities") },
      ]}
      actions={
        <>
          <AppButton variant="outline" onClick={() => toast.info(t("overview.filterPeriodToast"))}>
            {t("overview.periodLabel")}
          </AppButton>
          <AppButton
            variant="default"
            leftIcon={<Plus className="size-4" />}
            onClick={() => toast.info(t("pipeline.createToast"))}
          >
            {t("pipeline.createAction")}
          </AppButton>
        </>
      }
    >
      <div className="space-y-6">
        <PartnerSectionTabs />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <CrmKpiCard
            label={t("pipeline.kpi.totalOpportunities")}
            value={String(bundle.funnel.opportunities)}
          />
          <CrmKpiCard
            label={t("overview.kpi.pipelineValue")}
            value={formatBillionVnd(bundle.funnel.pipelineBillion)}
          />
          <CrmKpiCard
            label={t("pipeline.kpi.avgProbability")}
            value={t("opportunity.probability", { value: bundle.funnel.avgProbability })}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {bundle.pipelineSummary.map((column) => {
            const items = bundle.opportunities.filter(
              (item) => item.pipelineStage === column.stage,
            );
            return (
              <section
                key={column.stage}
                className={cn(
                  "border-border bg-card space-y-4 rounded-2xl border border-t-4 p-5 shadow-2xs",
                  COLUMN_TOP_BORDER[column.stage],
                )}
              >
                <header className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-foreground text-sm font-bold tracking-tight">
                      {t(`stages.${column.stage}`)}
                    </h2>
                    <span className="text-muted-foreground text-xs tabular-nums">
                      {t("pipeline.dealsCount", { count: column.count })}
                    </span>
                  </div>
                  <p className="text-foreground text-2xl font-bold tabular-nums">
                    {formatBillionVnd(column.valueBillion)}
                  </p>
                </header>

                <div className="space-y-2.5">
                  {items.map((item) => (
                    <Link
                      key={item.id}
                      href={PATHS.CRM.OPPORTUNITY_DETAIL(item.id)}
                      className="bg-muted/45 hover:bg-muted/75 focus-visible:ring-ring block space-y-1 rounded-xl p-3.5 transition-colors focus-visible:ring-2 focus-visible:outline-none"
                    >
                      <TruncatedText
                        text={item.company}
                        lines={1}
                        className="text-foreground text-sm font-semibold"
                      />
                      <p className="text-muted-foreground text-xs tabular-nums">
                        {formatBillionVnd(item.valueBillion)} ·{" "}
                        {t("pipeline.probabilityLabel", { value: item.probability })}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </Page>
  );
};
