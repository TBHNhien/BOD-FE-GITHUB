"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  ArrowRightLeft,
  BriefcaseBusiness,
  Building2,
  FileText,
  Pencil,
  Trash2,
  UserPlus,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DetailFormSkeleton,
  ErrorState,
  Page,
  SectionCard,
  StatusBadge,
  toast,
  useConfirm,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import {
  CRM_LEAD_STATUS_TONE,
  CRM_PRIORITY_TONE,
  CRM_STAGE_TONE,
  normalizeLeadNeedType,
  resolveCustomerStatusTone,
} from "../constants/crm.constants";
import { CrmKeyValueList, CrmMissingRecord, formatCrmDate } from "../components/crm-ui";
import { LeadConvertDrawer } from "../components/LeadConvertDrawer";
import { LeadConvertToCustomerDrawer } from "../components/LeadConvertToCustomerDrawer";
import { LeadFormDrawer } from "../components/LeadFormDrawer";
import { crmKeys, crmQueries } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";

/** @deprecated mode ignored — CRUD lives under /crm/leads. */
export type CrmLeadDetailMode = "view" | "manage";

export const CrmLeadDetailView = ({
  id,
  mode: _mode = "view",
}: {
  id: string;
  mode?: CrmLeadDetailMode;
}) => {
  const t = useTranslations("crm");
  const tCommon = useTranslations("common");
  const router = useRouter();
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const canManage = true;
  const listHref = PATHS.CRM.LEADS;

  const [editOpen, setEditOpen] = useState(false);
  const [convertOpen, setConvertOpen] = useState(false);
  const [convertToCustomerOpen, setConvertToCustomerOpen] = useState(false);

  const detailQuery = useQuery(crmQueries.leadDetail(id));
  const lead = detailQuery.data;

  const canReadList = can("CrmLead.ReadAll");
  const leadDisplayName = lead ? lead.name || lead.companyName : id;
  const breadcrumb = [
    ...(canReadList ? [{ label: t("leads.title"), href: listHref }] : []),
    { label: lead ? `${lead.code} — ${leadDisplayName}` : id },
  ];

  if (detailQuery.isLoading) {
    return (
      <Page title={t("leads.detailTitle")} titleIcon={UserPlus} breadcrumb={breadcrumb}>
        <DetailFormSkeleton />
      </Page>
    );
  }

  if (detailQuery.error) {
    return (
      <Page title={t("leads.detailTitle")} titleIcon={UserPlus} breadcrumb={breadcrumb}>
        <ErrorState error={detailQuery.error} onRetry={() => void detailQuery.refetch()} />
      </Page>
    );
  }

  if (!lead) {
    return (
      <Page title={t("leads.detailTitle")} titleIcon={UserPlus} breadcrumb={breadcrumb}>
        <CrmMissingRecord
          backHref={canReadList ? listHref : undefined}
          backLabel={canReadList ? t("leads.backToList") : undefined}
        />
      </Page>
    );
  }

  const isConverted = lead.status === "CONVERTED";
  const canConvert = lead.status !== "CONVERTED" && lead.status !== "DISQUALIFIED";

  const handleDelete = () => {
    confirmDestructive({
      title: t("leads.deleteTitle"),
      description: t("leads.deleteDescription", { name: lead.companyName }),
      confirmText: tCommon("delete"),
      onConfirm: async () => {
        const res = await crmService.deleteLead(lead.id);
        if (res.result) {
          toast.success(t("leads.deleteSuccess"));
          void queryClient.invalidateQueries({ queryKey: crmKeys.leadsRoot() });
          void queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() });
          void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
          void queryClient.invalidateQueries({ queryKey: crmKeys.statusBreakdownRoot() });
          if (canReadList) router.push(listHref);
        } else {
          toast.error(res.message || tCommon("errorDescription"));
        }
      },
    });
  };

  return (
    <Page
      title={lead.name || lead.companyName}
      subtitle={lead.name ? `${lead.code} · ${lead.companyName}` : lead.code}
      titleIcon={UserPlus}
      breadcrumb={breadcrumb}
      actions={
        !isConverted ? (
          <div className="flex flex-wrap items-center gap-2">
            {canManage && (
              <Can policy="CrmLead.Delete">
                <AppButton variant="outline" onClick={handleDelete}>
                  <Trash2 className="size-4" aria-hidden />
                  {tCommon("delete")}
                </AppButton>
              </Can>
            )}
            {canManage && (
              <Can policy="CrmLead.Update">
                <AppButton variant="outline" onClick={() => setEditOpen(true)}>
                  <Pencil className="size-4" aria-hidden />
                  {tCommon("edit")}
                </AppButton>
              </Can>
            )}
            {canConvert && (
              <Can policy="CrmLead.Convert">
                <AppButton variant="outline" onClick={() => setConvertToCustomerOpen(true)}>
                  <Building2 className="size-4" aria-hidden />
                  {t("leads.convertToCustomerButton")}
                </AppButton>
              </Can>
            )}
            {canConvert && (
              <Can policy="CrmLead.Convert">
                <AppButton variant="default" onClick={() => setConvertOpen(true)}>
                  <ArrowRightLeft className="size-4" aria-hidden />
                  {t("leads.convertButton")}
                </AppButton>
              </Can>
            )}
          </div>
        ) : undefined
      }
    >
      <div className="space-y-6">
        {isConverted && (
          <div className="border-success/50 bg-success-soft/45 text-foreground flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-5 py-3.5 text-sm">
            <span>{t("leads.convertedLockedNotice")}</span>
            {lead.opportunities.length > 0 && can("CrmOpportunity.Read") && (
              <AppButton
                size="sm"
                variant="outline"
                onClick={() => router.push(PATHS.CRM.OPPORTUNITY_DETAIL(lead.opportunities[0].id))}
              >
                {t("leads.openConvertedOpportunity")}
                <ArrowRight className="size-3.5" aria-hidden />
              </AppButton>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <SectionCard title={t("leads.infoSection")} titleIcon={UserPlus}>
            <CrmKeyValueList
              rows={[
                { label: t("leads.fields.code"), value: lead.code },
                { label: t("leads.fields.name"), value: lead.name || "—" },
                { label: t("leads.fields.companyName"), value: lead.companyName || "—" },
                {
                  label: t("leads.fields.status"),
                  value: (
                    <StatusBadge tone={CRM_LEAD_STATUS_TONE[lead.status]}>
                      {t(`enums.leadStatus.${lead.status}`)}
                    </StatusBadge>
                  ),
                },
                {
                  label: t("leads.fields.priority"),
                  value: (
                    <StatusBadge tone={CRM_PRIORITY_TONE[lead.priority]}>
                      {t(`enums.priority.${lead.priority}`)}
                    </StatusBadge>
                  ),
                },
                {
                  label: t("leads.fields.source"),
                  value: t(`enums.leadSource.${lead.source}`),
                },
                { label: t("leads.fields.contactName"), value: lead.contactName || "—" },
                { label: t("leads.fields.email"), value: lead.email || "—" },
                { label: t("leads.fields.phone"), value: lead.phone || "—" },
                { label: t("leads.fields.industry"), value: lead.industryName || "—" },
                { label: t("leads.fields.owner"), value: lead.ownerName || "—" },
                {
                  label: t("leads.fields.partner"),
                  value:
                    lead.partnerId && lead.partnerName ? (
                      <span className="inline-flex flex-wrap items-center gap-2">
                        {can("CrmCustomer.Read") ? (
                          <Link
                            href={PATHS.CRM.CUSTOMER_DETAIL(lead.partnerId)}
                            className="text-primary hover:underline"
                          >
                            {lead.partnerName}
                          </Link>
                        ) : can("Partner.Read") ? (
                          <Link
                            href={PATHS.CRM.PARTNER_DETAIL(lead.partnerId)}
                            className="text-primary hover:underline"
                          >
                            {lead.partnerName}
                          </Link>
                        ) : (
                          lead.partnerName
                        )}
                        {Boolean(lead.partnerStatus) && (
                          <StatusBadge tone={resolveCustomerStatusTone(lead.partnerStatus!)}>
                            {lead.partnerStatus === "ACTIVE" ||
                            lead.partnerStatus === "DRAFT" ||
                            lead.partnerStatus === "INACTIVE"
                              ? t(`customers.statusOptions.${lead.partnerStatus}`)
                              : lead.partnerStatus}
                          </StatusBadge>
                        )}
                      </span>
                    ) : (
                      "—"
                    ),
                },
                { label: t("leads.fields.createdAt"), value: formatCrmDate(lead.createdAt) },
                { label: t("leads.fields.updatedAt"), value: formatCrmDate(lead.updatedAt) },
              ]}
            />
          </SectionCard>

          <SectionCard title={t("leads.needAndNotes")} titleIcon={FileText}>
            <div className="space-y-4 text-sm">
              <div className="space-y-1">
                <p className="text-muted-foreground text-xs font-medium">
                  {t("leads.fields.needDescription")}
                </p>
                <p className="text-foreground leading-relaxed">
                  {(() => {
                    const normalizedNeed = normalizeLeadNeedType(lead.needDescription);
                    return (
                      lead.needDescriptionLabel ||
                      (normalizedNeed ? t(`enums.leadNeed.${normalizedNeed}`) : null) ||
                      "—"
                    );
                  })()}
                </p>
              </div>
              <div className="border-border/70 space-y-1 border-t pt-4">
                <p className="text-muted-foreground text-xs font-medium">
                  {t("leads.fields.notes")}
                </p>
                <p className="text-foreground leading-relaxed">{lead.notes || "—"}</p>
              </div>
            </div>
          </SectionCard>
        </div>

        <SectionCard title={t("leads.linkedOpportunities")} titleIcon={BriefcaseBusiness}>
          {lead.opportunities.length === 0 ? (
            <p className="text-muted-foreground text-sm">{t("leads.noOpportunities")}</p>
          ) : (
            <ul className="divide-border divide-y">
              {lead.opportunities.map((opty) => (
                <li
                  key={opty.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 space-y-0.5">
                    {can("CrmOpportunity.Read") ? (
                      <Link
                        href={PATHS.CRM.OPPORTUNITY_DETAIL(opty.id)}
                        className="text-foreground hover:text-primary inline-flex items-center gap-1.5 text-sm font-semibold"
                      >
                        <span>{opty.name}</span>
                        <ArrowRight className="size-3.5" aria-hidden />
                      </Link>
                    ) : (
                      <p className="text-foreground text-sm font-semibold">{opty.name}</p>
                    )}
                    <p className="text-muted-foreground font-mono text-xs">{opty.code}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-foreground text-sm font-bold tabular-nums">
                      {formatVndCurrency(opty.expectedValue)}
                    </span>
                    <StatusBadge tone={CRM_STAGE_TONE[opty.stage]}>
                      {opty.stageLabel || t(`enums.stage.${opty.stage}`)}
                    </StatusBadge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>
      </div>

      {canManage && (
        <LeadFormDrawer
          open={editOpen}
          onOpenChange={setEditOpen}
          lead={lead}
          onSaved={() => void detailQuery.refetch()}
        />
      )}
      <LeadConvertDrawer open={convertOpen} onOpenChange={setConvertOpen} lead={lead} />
      <LeadConvertToCustomerDrawer
        open={convertToCustomerOpen}
        onOpenChange={setConvertToCustomerOpen}
        lead={lead}
      />
    </Page>
  );
};
