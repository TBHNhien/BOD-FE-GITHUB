"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AppButton,
  Page,
  StatusBadge,
  TruncatedText,
  toast,
  type StatusTone,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd, formatDecimal } from "@/shared/utils/format.utils";
import type { CrmPipelineStage, CrmPriority } from "../crm-demo.data";
import { useCrmBundle } from "../hooks/useCrmBundle";
import { CRM_CARD_CLASS, CrmKeyValueList, CrmKpiCard, CrmPageSkeleton } from "../components/crm-ui";
import { PartnerSectionTabs } from "../components/PartnerSectionTabs";

const PRIORITY_TONE: Record<CrmPriority, StatusTone> = {
  high: "danger",
  medium: "warning",
};

const STAGE_TILE_CLASS: Record<CrmPipelineStage, string> = {
  discover: "bg-chart-4/12",
  evaluate: "bg-chart-5/12",
  propose: "bg-chart-2/15",
  negotiate: "bg-chart-1/12",
};

const STAGE_SEGMENT_CLASS: Record<CrmPipelineStage, string> = {
  discover: "bg-chart-4",
  evaluate: "bg-chart-5",
  propose: "bg-chart-2",
  negotiate: "bg-chart-1",
};

export const CrmFunnelView = () => {
  const t = useTranslations("crmDemo");
  const { data: bundle } = useCrmBundle();
  const [selectedLeadId, setSelectedLeadId] = useState<string>("");

  if (!bundle) return <CrmPageSkeleton />;

  const selectedLead = bundle.leads.find((lead) => lead.id === selectedLeadId) ?? bundle.leads[0];
  const totalStageValue = bundle.pipelineSummary.reduce((sum, item) => sum + item.valueBillion, 0);

  const funnelBars = [
    {
      key: "leads",
      href: PATHS.CRM.LEADS,
      label: t("flow.lead"),
      count: bundle.funnel.leads,
      widthClass: "w-full",
      barClass: "bg-success text-primary-foreground",
    },
    {
      key: "opportunities",
      href: PATHS.CRM.OPPORTUNITIES,
      label: t("flow.optyShort"),
      count: bundle.funnel.opportunities,
      widthClass: "w-[66%]",
      barClass: "bg-warning text-foreground",
    },
    {
      key: "customers",
      href: PATHS.CRM.CUSTOMERS,
      label: t("flow.customer"),
      count: bundle.funnel.customers,
      widthClass: "w-[46%]",
      barClass: "bg-primary text-primary-foreground",
    },
  ];

  return (
    <Page
      title={t("overview.title")}
      subtitle={t("overview.subtitle")}
      breadcrumb={[{ label: t("breadcrumbRoot") }, { label: t("subNav.overview") }]}
      actions={
        <>
          <AppButton variant="outline" onClick={() => toast.info(t("overview.filterPeriodToast"))}>
            {t("overview.periodLabel")}
          </AppButton>
          <AppButton variant="outline" onClick={() => toast.info(t("overview.filterSectorToast"))}>
            {t("overview.allSectors")}
          </AppButton>
          <AppButton
            variant="default"
            leftIcon={<Download className="size-4" />}
            onClick={() => toast.success(t("overview.exportToast"))}
          >
            {t("overview.exportReport")}
          </AppButton>
        </>
      }
    >
      <div className="space-y-6">
        <PartnerSectionTabs />

        {/* 5 KPI Cards đúng theo mockup 4.1 */}
        <section
          aria-label={t("overview.kpiLabel")}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          <CrmKpiCard
            label={t("overview.kpi.totalLeads")}
            value={String(bundle.funnel.leads)}
            meta={t("overview.kpi.leadToOpty", {
              rate: formatDecimal(bundle.funnel.leadToOpportunityRate),
            })}
            metaTone="success"
            href={PATHS.CRM.LEADS}
          />
          <CrmKpiCard
            label={t("overview.kpi.opportunities")}
            value={String(bundle.funnel.opportunities)}
            meta={t("overview.kpi.optyToCustomer", {
              rate: formatDecimal(bundle.funnel.opportunityToCustomerRate),
            })}
            metaTone="success"
            href={PATHS.CRM.OPPORTUNITIES}
          />
          <CrmKpiCard
            label={t("overview.kpi.customers")}
            value={String(bundle.funnel.customers)}
            meta={t("overview.kpi.newCustomers", { count: bundle.funnel.newCustomers })}
            metaTone="success"
            href={PATHS.CRM.CUSTOMERS}
          />
          <CrmKpiCard
            label={t("overview.kpi.pipelineValue")}
            value={formatBillionVnd(bundle.funnel.pipelineBillion)}
            meta={t("overview.kpi.avgProbability", { value: bundle.funnel.avgProbability })}
            href={PATHS.CRM.OPPORTUNITIES}
          />
          <CrmKpiCard
            label={t("overview.kpi.annualRevenue")}
            value={formatBillionVnd(bundle.funnel.customerRevenueBillion)}
            meta={t("overview.kpi.fromCustomers", { count: bundle.funnel.customers })}
            href={PATHS.CRM.CUSTOMERS}
          />
        </section>

        {/* Hàng 2: Phễu CRM tổng quan & Opportunity Pipeline theo giai đoạn */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <section data-mock className={cn(CRM_CARD_CLASS, "flex flex-col justify-between gap-5")}>
            <h2 className="text-foreground text-base leading-snug font-bold tracking-tight">
              {t("overview.funnel.title")}
            </h2>

            <div className="flex flex-col items-center gap-2.5">
              {funnelBars.map((bar) => (
                <Link
                  key={bar.key}
                  href={bar.href}
                  className={cn(
                    "focus-visible:ring-ring flex h-11 items-center justify-between rounded-xl px-4 transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none",
                    bar.widthClass,
                    bar.barClass,
                  )}
                >
                  <span className="text-sm font-semibold">{bar.label}</span>
                  <span className="text-sm font-bold tabular-nums">{bar.count}</span>
                </Link>
              ))}
            </div>

            <p className="text-muted-foreground text-xs">{t("overview.funnel.note")}</p>
          </section>

          <section data-mock className={cn(CRM_CARD_CLASS, "flex flex-col justify-between gap-5")}>
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-foreground text-base leading-snug font-bold tracking-tight">
                {t("overview.pipeline.title")}
              </h2>
              <Link
                href={PATHS.CRM.OPPORTUNITIES}
                className="text-primary inline-flex shrink-0 items-center gap-1 text-xs font-semibold hover:underline"
              >
                {t("overview.pipeline.open")}
                <ArrowRight aria-hidden className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {bundle.pipelineSummary.map((stage) => (
                <Link
                  key={stage.stage}
                  href={PATHS.CRM.OPPORTUNITIES}
                  className={cn(
                    "focus-visible:ring-ring space-y-1 rounded-xl p-3.5 transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none",
                    STAGE_TILE_CLASS[stage.stage],
                  )}
                >
                  <p className="text-muted-foreground text-xs font-medium">
                    {t(`stages.${stage.stage}`)}
                  </p>
                  <p className="text-foreground text-xl font-bold tabular-nums">{stage.count}</p>
                  <p className="text-muted-foreground text-xs font-medium tabular-nums">
                    {formatBillionVnd(stage.valueBillion)}
                  </p>
                </Link>
              ))}
            </div>

            <div className="space-y-2">
              <div className="bg-muted flex h-2.5 w-full overflow-hidden rounded-full">
                {bundle.pipelineSummary.map((stage) => {
                  const pct =
                    totalStageValue > 0 ? (stage.valueBillion / totalStageValue) * 100 : 0;
                  return (
                    <div
                      key={stage.stage}
                      className={cn("h-full", STAGE_SEGMENT_CLASS[stage.stage])}
                      style={{ width: `${pct}%` }}
                    />
                  );
                })}
              </div>
              <p className="text-muted-foreground text-xs">{t("overview.pipeline.note")}</p>
            </div>
          </section>
        </div>

        {/* Hàng 3: Lead ưu tiên & Chi tiết Lead đang chọn */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <section data-mock className={cn(CRM_CARD_CLASS, "space-y-4")}>
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-foreground text-base leading-snug font-bold tracking-tight">
                {t("overview.priorityLeads.title")}
              </h2>
              <Link
                href={PATHS.CRM.LEADS}
                className="text-success text-xs font-semibold hover:underline"
              >
                {t("overview.priorityLeads.viewAll")}
              </Link>
            </div>

            <ul className="divide-border divide-y">
              {bundle.leads.map((lead) => {
                const isSelected = lead.id === selectedLead?.id;
                return (
                  <li key={lead.id} className="py-2 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setSelectedLeadId(lead.id)}
                      className={cn(
                        "focus-visible:ring-ring flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none",
                        isSelected ? "bg-muted/70" : "hover:bg-muted/40",
                      )}
                    >
                      <div className="min-w-0 space-y-0.5">
                        <TruncatedText
                          text={lead.company}
                          lines={1}
                          className="text-foreground text-sm font-semibold"
                        />
                        <p className="text-muted-foreground text-xs">{lead.sector}</p>
                      </div>
                      <StatusBadge tone={PRIORITY_TONE[lead.priority]}>
                        {t(`leads.priority.${lead.priority}`)}
                      </StatusBadge>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {Boolean(selectedLead) && (
            <section
              data-mock
              className={cn(CRM_CARD_CLASS, "flex flex-col justify-between gap-4")}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-foreground text-base leading-snug font-bold tracking-tight">
                  {t("overview.leadPreview.title", { company: selectedLead.company })}
                </h2>
                <Link
                  href={PATHS.CRM.LEAD_DETAIL(selectedLead.id)}
                  className="text-primary inline-flex shrink-0 items-center gap-1 text-xs font-semibold hover:underline"
                >
                  {t("overview.leadPreview.openDetail")}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
              </div>

              <CrmKeyValueList
                rows={[
                  { label: t("fields.source"), value: selectedLead.source },
                  { label: t("fields.need"), value: selectedLead.need },
                  {
                    label: t("fields.recommendedProducts"),
                    value: selectedLead.recommendedProducts,
                  },
                  { label: t("fields.owner"), value: selectedLead.owner },
                ]}
              />
            </section>
          )}
        </div>

        {/* Hàng 4: Customer Portfolio */}
        <section data-mock className={cn(CRM_CARD_CLASS, "space-y-4 lg:max-w-[50%]")}>
          <h2 className="text-foreground text-base leading-snug font-bold tracking-tight">
            {t("overview.portfolio.title")}
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-muted/50 space-y-1 rounded-xl p-4">
              <p className="text-muted-foreground text-xs font-medium">
                {t("overview.portfolio.total")}
              </p>
              <p className="text-foreground text-2xl font-bold tabular-nums">
                {bundle.funnel.customers}
              </p>
            </div>
            <div className="bg-muted/50 space-y-1 rounded-xl p-4">
              <p className="text-muted-foreground text-xs font-medium">
                {t("overview.portfolio.new")}
              </p>
              <p className="text-success text-2xl font-bold tabular-nums">
                {t("customers.newValue", { count: bundle.funnel.newCustomers })}
              </p>
            </div>
          </div>

          <p className="text-muted-foreground text-xs leading-relaxed">
            {t("overview.portfolio.summary")}
          </p>

          <div>
            <Link
              href={PATHS.CRM.CUSTOMERS}
              className="text-success inline-flex items-center gap-1 text-sm font-semibold hover:underline"
            >
              {t("overview.portfolio.open")}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </section>
      </div>
    </Page>
  );
};
