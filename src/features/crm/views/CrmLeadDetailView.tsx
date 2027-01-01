"use client";

import { formatUserDisplayName } from "@/shared/types/user-salutation";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  ArrowRightLeft,
  BriefcaseBusiness,
  Building2,
  Contact,
  UserRound,
  CalendarClock,
  Pencil,
  Tag,
  Trash2,
  UserPlus,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ErrorState,
  Page,
  SectionCard,
  StatusBadge,
  toast,
  useConfirm,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { CompanyContactList } from "@/features/partners";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import {
  CRM_NEED_TYPE_TONE,
  CRM_PRIORITY_TONE,
  CRM_STAGE_TONE,
  formatIndustryNames,
  normalizeCrmStage,
  normalizeLeadNeedType,
  resolveCustomerStatusTone,
} from "../constants/crm.constants";
import { CrmKeyValueList, CrmMissingRecord, formatCrmDate } from "../components/crm-ui";
import { LeadConvertDrawer } from "../components/LeadConvertDrawer";
import { LeadDatesDrawer } from "../components/LeadDatesDrawer";
import { LeadStatusBadge } from "../components/LeadStatusBadge";
import { LeadFormDrawer } from "../components/LeadFormDrawer";
import { LeadRenameDrawer } from "../components/LeadRenameDrawer";
import { CrmLeadDetailPageSkeleton } from "../components/skeletons/CrmLeadDetailSkeleton";
import { crmKeys, crmQueries } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";

export type CrmLeadDetailMode = "view" | "manage";

export const CrmLeadDetailView = ({
  id,
  mode = "view",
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
  const canManage = mode === "manage";
  const listHref = canManage ? PATHS.LEADS.ROOT : PATHS.CRM.LEADS;
  const opportunityHref = canManage ? PATHS.OPPORTUNITIES.DETAIL : PATHS.CRM.OPPORTUNITY_DETAIL;

  const [editOpen, setEditOpen] = useState(false);
  const [convertOpen, setConvertOpen] = useState(false);
  const [datesOpen, setDatesOpen] = useState(false);

  const detailQuery = useQuery(crmQueries.leadDetail(id));
  const lead = detailQuery.data;

  const canReadList = can("CrmLead.ReadAll");
  const leadDisplayName = lead ? lead.name || lead.companyName : id;
  const breadcrumb = [
    ...(canReadList ? [{ label: t("leads.title"), href: listHref }] : []),
    {
      label: leadDisplayName,
    },
  ];

  if (detailQuery.isLoading) {
    return <CrmLeadDetailPageSkeleton manage={canManage} />;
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
  // BE `PATCH /dates` nhận CrmLead.Update HOẶC CrmLead.Convert; Lead đã CONVERTED chỉ cho sửa tên nên ẩn.
  const canEditDates =
    canManage && !isConverted && (can("CrmLead.Update") || can("CrmLead.Convert"));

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

  const normalizedNeed = normalizeLeadNeedType(lead.needDescription);
  const needLabel = normalizedNeed
    ? t(`enums.leadNeed.${normalizedNeed}`)
    : lead.needDescriptionLabel || null;

  return (
    <Page
      title={lead.name || lead.companyName}
      titleIcon={UserPlus}
      breadcrumb={breadcrumb}
      actions={
        canManage &&
        (can("CrmLead.Update") ||
          (!isConverted && can("CrmLead.Delete")) ||
          (canConvert && can("CrmLead.Convert")) ||
          canEditDates) ? (
          <div className="flex flex-wrap items-center gap-2">
            {canEditDates && (
              <AppButton variant="outline" onClick={() => setDatesOpen(true)}>
                <CalendarClock className="size-4" aria-hidden />
                {t("leads.editDatesButton")}
              </AppButton>
            )}
            {canManage && !isConverted && (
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
                  {isConverted ? t("leads.renameButton") : tCommon("edit")}
                </AppButton>
              </Can>
            )}
            {canManage && !isConverted && canConvert && (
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
                onClick={() => router.push(opportunityHref(lead.opportunities[0].id))}
              >
                {t("leads.openConvertedOpportunity")}
                <ArrowRight className="size-3.5" aria-hidden />
              </AppButton>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <SectionCard title={t("leads.companyInfoSection")} titleIcon={Building2}>
            <CrmKeyValueList
              rows={[
                { label: t("leads.fields.name"), value: lead.name || "—" },
                { label: t("leads.fields.companyName"), value: lead.companyName || "—" },
                {
                  label: t("leads.fields.owner"),
                  value:
                    formatUserDisplayName({
                      fullName: lead.ownerName,
                      salutation: lead.ownerSalutation,
                    }) || "—",
                },
                {
                  label: t("leads.fields.partner"),
                  value:
                    lead.partnerId && lead.partnerName ? (
                      <span className="inline-flex flex-wrap items-center justify-end gap-2">
                        {canManage && can("CrmCustomer.Read") ? (
                          <Link
                            href={PATHS.CRM.CUSTOMER_DETAIL(lead.partnerId)}
                            className="text-primary hover:underline"
                          >
                            {lead.partnerName}
                          </Link>
                        ) : canManage && can("Partner.Read") ? (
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
                          <StatusBadge
                            tone={resolveCustomerStatusTone(lead.partnerStatus!)}
                            className="whitespace-nowrap"
                          >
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
              ]}
            />
          </SectionCard>

          <SectionCard title={t("leads.classificationSection")} titleIcon={Tag}>
            <CrmKeyValueList
              rows={[
                {
                  label: t("leads.fields.status"),
                  value: (
                    <LeadStatusBadge
                      status={lead.status}
                      convertedOpportunityStage={lead.convertedOpportunityStage}
                      className="whitespace-nowrap"
                    />
                  ),
                },
                {
                  label: t("leads.fields.needDescription"),
                  value: needLabel ? (
                    <StatusBadge
                      tone={normalizedNeed ? CRM_NEED_TYPE_TONE[normalizedNeed] : "neutral"}
                      className="whitespace-nowrap"
                    >
                      {needLabel}
                    </StatusBadge>
                  ) : (
                    "—"
                  ),
                },
                {
                  label: t("leads.fields.priority"),
                  value: (
                    <StatusBadge
                      tone={CRM_PRIORITY_TONE[lead.priority]}
                      className="whitespace-nowrap"
                    >
                      {t(`enums.priority.${lead.priority}`)}
                    </StatusBadge>
                  ),
                },
                {
                  label: t("leads.fields.source"),
                  value: t(`enums.leadSource.${lead.source}`),
                },
                { label: t("leads.fields.industry"), value: formatIndustryNames(lead) || "—" },
                { label: t("leads.fields.createdAt"), value: formatCrmDate(lead.createdAt) },
                ...(isConverted
                  ? [
                      {
                        label: t("leads.fields.convertedAt"),
                        value: formatCrmDate(lead.convertedAt),
                      },
                    ]
                  : []),
                { label: t("leads.fields.updatedAt"), value: formatCrmDate(lead.updatedAt) },
                ...(lead.notes ? [{ label: t("leads.fields.notes"), value: lead.notes }] : []),
              ]}
            />
          </SectionCard>
        </div>

        <SectionCard title={t("leads.representativeSection")} titleIcon={UserRound}>
          <CrmKeyValueList
            rows={[
              {
                label: t("customers.fields.representativeName"),
                value: lead.representativeName || "—",
              },
            ]}
          />
        </SectionCard>

        <section className="space-y-4" aria-label={t("leads.companyContactsSection")}>
          <h2 className="text-foreground flex items-center gap-2 text-sm font-semibold">
            <Contact aria-hidden className="text-primary size-4" />
            {t("leads.companyContactsSection")}
          </h2>
          <CompanyContactList contacts={lead.contacts ?? []} />
        </section>

        <SectionCard title={t("leads.linkedOpportunities")} titleIcon={BriefcaseBusiness}>
          {lead.opportunities.length === 0 ? (
            <p className="text-muted-foreground text-sm">{t("leads.noOpportunities")}</p>
          ) : (
            <ul className="divide-border divide-y">
              {lead.opportunities.map((opty) => {
                const stage = normalizeCrmStage(opty.stage);
                return (
                  <li
                    key={opty.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0 space-y-0.5">
                      {can("CrmOpportunity.Read") ? (
                        <Link
                          href={opportunityHref(opty.id)}
                          className="text-foreground hover:text-primary inline-flex items-center gap-1.5 text-sm font-semibold"
                        >
                          <span>{opty.name}</span>
                          <ArrowRight className="size-3.5" aria-hidden />
                        </Link>
                      ) : (
                        <p className="text-foreground text-sm font-semibold">{opty.name}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-foreground text-sm font-bold tabular-nums">
                        {formatVndCurrency(opty.expectedValue)}
                      </span>
                      <StatusBadge tone={CRM_STAGE_TONE[stage]} className="whitespace-nowrap">
                        {t(`enums.stage.${stage}`)}
                      </StatusBadge>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </SectionCard>
      </div>

      {canManage && isConverted && (
        <LeadRenameDrawer open={editOpen} onOpenChange={setEditOpen} lead={lead} />
      )}
      {canManage && !isConverted && (
        <LeadFormDrawer
          open={editOpen}
          onOpenChange={setEditOpen}
          lead={lead}
          onSaved={() => void detailQuery.refetch()}
        />
      )}
      {canManage && (
        <LeadConvertDrawer open={convertOpen} onOpenChange={setConvertOpen} lead={lead} />
      )}
      {canEditDates && <LeadDatesDrawer open={datesOpen} onOpenChange={setDatesOpen} lead={lead} />}
    </Page>
  );
};
