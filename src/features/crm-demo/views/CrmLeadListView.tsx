"use client";

import { useState } from "react";
import Link from "next/link";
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
import { formatDecimal } from "@/shared/utils/format.utils";
import { CRM_FUNNEL, CRM_LEADS, type CrmPriority } from "../crm-demo.data";
import { CRM_LINK_CARD_CLASS, CrmKpiCard, CrmSubNav } from "../components/crm-ui";

const PRIORITY_TONE: Record<CrmPriority, StatusTone> = {
  high: "danger",
  medium: "warning",
};

export const CrmLeadListView = () => {
  const t = useTranslations("crmDemo");
  const [selectedSector, setSelectedSector] = useState<string>("all");

  const sectors = Array.from(new Set(CRM_LEADS.map((lead) => lead.sector)));
  const visibleLeads =
    selectedSector === "all"
      ? CRM_LEADS
      : CRM_LEADS.filter((lead) => lead.sector === selectedSector);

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
        <CrmSubNav active="leads" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <CrmKpiCard label={t("overview.kpi.totalLeads")} value={String(CRM_FUNNEL.leads)} />
          <CrmKpiCard
            label={t("leads.kpi.highPriority")}
            value={String(CRM_FUNNEL.highPriorityLeads)}
          />
          <CrmKpiCard
            label={t("leads.kpi.convertedToOpty")}
            value={`${formatDecimal(CRM_FUNNEL.leadToOpportunityRate)}%`}
          />
        </div>

        <section aria-label={t("leads.title")} className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {visibleLeads.map((lead) => (
            <Link
              key={lead.id}
              href={PATHS.CRM.LEAD_DETAIL(lead.id)}
              className={`${CRM_LINK_CARD_CLASS} space-y-4`}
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
            </Link>
          ))}
        </section>
      </div>
    </Page>
  );
};
