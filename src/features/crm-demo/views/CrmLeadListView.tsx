"use client";

import { useState } from "react";
import { Filter, Plus } from "lucide-react";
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
import { formatDecimal } from "@/shared/utils/format.utils";
import type { CrmPriority } from "../crm-demo.data";
import { useCrmBundle } from "../hooks/useCrmBundle";
import {
  CRM_ITEM_CLASS,
  CRM_ITEM_INTERACTIVE,
  CrmKpiCard,
  CrmPageSkeleton,
  CrmPreviewSheet,
} from "../components/crm-ui";
import { PartnerSectionTabs } from "../components/PartnerSectionTabs";

const PRIORITY_TONE: Record<CrmPriority, StatusTone> = {
  high: "danger",
  medium: "warning",
};

export const CrmLeadListView = () => {
  const t = useTranslations("crmDemo");
  const { data: bundle } = useCrmBundle();
  const [selectedSector, setSelectedSector] = useState<string>("all");
  const [previewLeadId, setPreviewLeadId] = useState<string | null>(null);

  if (!bundle) return <CrmPageSkeleton />;

  const { funnel, leads } = bundle;
  const sectors = Array.from(new Set(leads.map((lead) => lead.sector)));
  const visibleLeads =
    selectedSector === "all" ? leads : leads.filter((lead) => lead.sector === selectedSector);
  const previewLead = leads.find((lead) => lead.id === previewLeadId) ?? null;

  const cycleSectorFilter = () => {
    const options = ["all", ...sectors];
    const nextIndex = (options.indexOf(selectedSector) + 1) % options.length;
    setSelectedSector(options[nextIndex] ?? "all");
  };

  return (
    <Page
      title={t("leads.title")}
      subtitle={t("leads.subtitle")}
      breadcrumb={[
        { label: t("breadcrumbRoot"), href: PATHS.CRM.ROOT },
        { label: t("subNav.leads") },
      ]}
      actions={
        <>
          <AppButton
            variant="outline"
            leftIcon={<Filter className="size-4" />}
            onClick={cycleSectorFilter}
          >
            {selectedSector === "all" ? t("leads.filterBySector") : selectedSector}
          </AppButton>
          <AppButton
            variant="default"
            leftIcon={<Plus className="size-4" />}
            onClick={() => toast.info(t("leads.createToast"))}
          >
            {t("leads.createAction")}
          </AppButton>
        </>
      }
    >
      <div className="space-y-6">
        <PartnerSectionTabs />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <CrmKpiCard label={t("overview.kpi.totalLeads")} value={String(funnel.leads)} />
          <CrmKpiCard
            label={t("leads.kpi.highPriority")}
            value={String(funnel.highPriorityLeads)}
          />
          <CrmKpiCard
            label={t("leads.kpi.convertedToOpty")}
            value={`${formatDecimal(funnel.leadToOpportunityRate)}%`}
          />
        </div>

        <section aria-label={t("leads.title")} className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {visibleLeads.map((lead) => (
            <button
              key={lead.id}
              type="button"
              data-mock
              onClick={() => setPreviewLeadId(lead.id)}
              className={cn(CRM_ITEM_CLASS, CRM_ITEM_INTERACTIVE, "space-y-4")}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <TruncatedText
                    text={lead.company}
                    lines={1}
                    className="text-foreground text-base font-semibold"
                  />
                  <p className="text-muted-foreground text-xs">{lead.sector}</p>
                </div>
                <StatusBadge tone={PRIORITY_TONE[lead.priority]}>
                  {t(`leads.priority.${lead.priority}`)}
                </StatusBadge>
              </div>

              <dl className="grid grid-cols-3 gap-3 text-xs">
                <div className="space-y-0.5">
                  <dt className="text-muted-foreground">{t("fields.need")}</dt>
                  <dd className="text-foreground font-medium">{lead.need}</dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-muted-foreground">{t("fields.source")}</dt>
                  <dd className="text-foreground font-medium">{lead.source}</dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-muted-foreground">{t("fields.owner")}</dt>
                  <dd className="text-foreground font-medium">{lead.owner}</dd>
                </div>
              </dl>
            </button>
          ))}
        </section>
      </div>

      {previewLead !== null && (
        <CrmPreviewSheet
          title={previewLead.company}
          description={previewLead.sector}
          detailHref={PATHS.CRM.LEAD_DETAIL(previewLead.id)}
          rows={[
            { label: t("fields.need"), value: previewLead.need },
            { label: t("fields.source"), value: previewLead.source },
            { label: t("fields.owner"), value: previewLead.owner },
            { label: t("fields.recommendedProducts"), value: previewLead.recommendedProducts },
          ]}
          onClose={() => setPreviewLeadId(null)}
        />
      )}
    </Page>
  );
};
