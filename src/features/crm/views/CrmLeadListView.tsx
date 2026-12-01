"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRightLeft,
  Building2,
  Mail,
  Pencil,
  Phone,
  Plus,
  Trash2,
  UserPlus,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DataCardSkeleton,
  DataPagination,
  DetailSheet,
  EmptyState,
  ErrorState,
  FilterDrawer,
  FilterSelect,
  FilterToolbar,
  Page,
  StatusBadge,
  TruncatedText,
  toast,
  useConfirm,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import {
  CRM_LEAD_PRIORITIES,
  CRM_LEAD_SOURCES,
  CRM_LEAD_STATUSES,
  CRM_LEAD_STATUS_TONE,
  CRM_PRIORITY_TONE,
} from "../constants/crm.constants";
import { CrmKeyValueList, CrmKpiCard, formatCrmDate } from "../components/crm-ui";
import { LeadConvertDrawer } from "../components/LeadConvertDrawer";
import { LeadFormDrawer } from "../components/LeadFormDrawer";
import { PartnerSectionTabs } from "../components/PartnerSectionTabs";
import { crmKeys, crmQueries, useCrmLookups } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type { CrmLeadListItem } from "../types/crm.type";

const LIST_PARSERS = {
  q: parseAsString.withDefault(""),
  priority: parseAsStringLiteral(["", ...CRM_LEAD_PRIORITIES] as const).withDefault(""),
  status: parseAsStringLiteral(["", ...CRM_LEAD_STATUSES] as const).withDefault(""),
  source: parseAsStringLiteral(["", ...CRM_LEAD_SOURCES] as const).withDefault(""),
  industryId: parseAsInteger,
  ownerUserId: parseAsInteger,
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
};

export const CrmLeadListView = () => {
  const t = useTranslations("crm");
  const tCommon = useTranslations("common");
  const router = useRouter();
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const [params, setParams] = useQueryStates(LIST_PARSERS, {
    history: "replace",
    clearOnDefault: true,
  });

  const [filterOpen, setFilterOpen] = useState(false);
  const [draft, setDraft] = useState({
    priority: params.priority,
    status: params.status,
    source: params.source,
    industryId: params.industryId ? String(params.industryId) : "",
    ownerUserId: params.ownerUserId ? String(params.ownerUserId) : "",
  });

  const [previewLead, setPreviewLead] = useState<CrmLeadListItem | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<CrmLeadListItem | null>(null);
  const [convertingLead, setConvertingLead] = useState<CrmLeadListItem | null>(null);

  const { industries, owners } = useCrmLookups({
    industries: filterOpen || Boolean(params.industryId),
    owners: filterOpen || Boolean(params.ownerUserId),
  });

  const leadsQuery = useQuery(
    crmQueries.leads({
      q: params.q.trim() || undefined,
      priority: params.priority || undefined,
      status: params.status || undefined,
      source: params.source || undefined,
      industryId: params.industryId ?? undefined,
      ownerUserId: params.ownerUserId ?? undefined,
      page: params.page,
      pageSize: params.pageSize,
      sortBy: "updatedAt",
      sortDir: "desc",
    }),
  );

  const funnelSummaryQuery = useQuery({
    ...crmQueries.funnel({}),
    enabled: can("CrmAnalytics.FunnelRead"),
  });

  const items = leadsQuery.data?.items ?? [];
  const total = leadsQuery.data?.total ?? 0;

  const activeFilterCount =
    (params.priority ? 1 : 0) +
    (params.status ? 1 : 0) +
    (params.source ? 1 : 0) +
    (params.industryId ? 1 : 0) +
    (params.ownerUserId ? 1 : 0);

  const openFilterDrawer = () => {
    setDraft({
      priority: params.priority,
      status: params.status,
      source: params.source,
      industryId: params.industryId ? String(params.industryId) : "",
      ownerUserId: params.ownerUserId ? String(params.ownerUserId) : "",
    });
    setFilterOpen(true);
  };

  const applyFilter = () => {
    void setParams({
      priority: draft.priority || null,
      status: draft.status || null,
      source: draft.source || null,
      industryId: draft.industryId ? Number(draft.industryId) : null,
      ownerUserId: draft.ownerUserId ? Number(draft.ownerUserId) : null,
      page: 1,
    });
    setFilterOpen(false);
  };

  const resetFilter = () => {
    setDraft({ priority: "", status: "", source: "", industryId: "", ownerUserId: "" });
    void setParams({
      priority: null,
      status: null,
      source: null,
      industryId: null,
      ownerUserId: null,
      page: 1,
    });
    setFilterOpen(false);
  };

  const handleDelete = (lead: CrmLeadListItem) => {
    confirmDestructive({
      title: t("leads.deleteTitle"),
      description: t("leads.deleteDescription", { name: lead.companyName }),
      confirmText: tCommon("delete"),
      onConfirm: async () => {
        const res = await crmService.deleteLead(lead.id);
        if (res.result) {
          toast.success(t("leads.deleteSuccess"));
          setPreviewLead(null);
          void queryClient.invalidateQueries({ queryKey: crmKeys.leadsRoot() });
          void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
        } else {
          toast.error(res.message || tCommon("errorDescription"));
        }
      },
    });
  };

  const isPreviewConverted = previewLead?.status === "CONVERTED";

  return (
    <Page
      title={t("leads.title")}
      subtitle={t("leads.subtitle")}
      titleIcon={UserPlus}
      breadcrumb={[
        ...(can("CrmAnalytics.FunnelRead")
          ? [{ label: t("breadcrumbRoot"), href: PATHS.CRM.ROOT }]
          : []),
        { label: t("subNav.leads") },
      ]}
      actions={
        <Can policy="CrmLead.Create">
          <AppButton
            variant="default"
            onClick={() => {
              setEditingLead(null);
              setFormOpen(true);
            }}
          >
            <Plus className="size-4" aria-hidden />
            {t("leads.createButton")}
          </AppButton>
        </Can>
      }
    >
      <div className="space-y-6">
        <PartnerSectionTabs />

        {Boolean(funnelSummaryQuery.data) && (
          <section
            aria-label={t("leads.kpiAria")}
            className="grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            <CrmKpiCard
              label={t("overview.kpi.leads")}
              value={formatNumber(funnelSummaryQuery.data!.leadCount)}
            />
            <CrmKpiCard
              label={t("leads.kpi.converted")}
              value={formatNumber(funnelSummaryQuery.data!.convertedLeadCount)}
              metaTone="success"
            />
            <CrmKpiCard
              label={t("leads.kpi.conversionRate")}
              value={`${formatDecimal(funnelSummaryQuery.data!.leadToOpportunityRate)}%`}
              metaTone="success"
            />
          </section>
        )}

        <FilterToolbar
          searchValue={params.q}
          onSearchChange={(q) => void setParams({ q: q || null, page: 1 })}
          searchPlaceholder={t("leads.searchPlaceholder")}
          activeFilterCount={activeFilterCount}
          onOpenFilter={openFilterDrawer}
        />

        {leadsQuery.isLoading && <DataCardSkeleton count={6} columns={2} />}

        {Boolean(leadsQuery.error) && (
          <ErrorState error={leadsQuery.error} onRetry={() => void leadsQuery.refetch()} />
        )}

        {!leadsQuery.isLoading && !leadsQuery.error && items.length === 0 && (
          <EmptyState title={t("leads.emptyTitle")} description={t("leads.emptyDescription")} />
        )}

        {!leadsQuery.isLoading && !leadsQuery.error && items.length > 0 && (
          <div className="space-y-5">
            <section
              aria-label={t("leads.title")}
              className="grid grid-cols-1 gap-4 lg:grid-cols-2"
            >
              {items.map((lead) => (
                <button
                  key={lead.id}
                  type="button"
                  onClick={() => setPreviewLead(lead)}
                  className="border-border bg-card hover:border-primary/40 hover:bg-muted/30 focus-visible:ring-ring w-full cursor-pointer space-y-3 rounded-2xl border p-5 text-left shadow-2xs transition-colors outline-none focus-visible:ring-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-muted-foreground font-mono text-xs font-medium">
                        {lead.code}
                      </p>
                      <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
                        {lead.companyName}
                      </h3>
                      {Boolean(lead.needDescription) && (
                        <TruncatedText
                          text={lead.needDescription!}
                          lines={2}
                          className="text-muted-foreground text-xs leading-relaxed"
                        />
                      )}
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <StatusBadge tone={CRM_LEAD_STATUS_TONE[lead.status]}>
                        {t(`enums.leadStatus.${lead.status}`)}
                      </StatusBadge>
                      <StatusBadge tone={CRM_PRIORITY_TONE[lead.priority]}>
                        {t(`enums.priority.${lead.priority}`)}
                      </StatusBadge>
                    </div>
                  </div>

                  <dl className="border-border/70 grid grid-cols-2 gap-3 border-t pt-3 text-xs sm:grid-cols-3">
                    <div className="min-w-0 space-y-0.5">
                      <dt className="text-muted-foreground">{t("leads.fields.source")}</dt>
                      <dd className="text-foreground font-semibold">
                        {t(`enums.leadSource.${lead.source}`)}
                      </dd>
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <dt className="text-muted-foreground">{t("leads.fields.owner")}</dt>
                      <dd className="text-foreground font-semibold">
                        <TruncatedText text={lead.ownerName || "—"} lines={1} />
                      </dd>
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <dt className="text-muted-foreground">{t("leads.fields.industry")}</dt>
                      <dd className="text-foreground font-semibold">
                        <TruncatedText text={lead.industryName || "—"} lines={1} />
                      </dd>
                    </div>
                  </dl>
                </button>
              ))}
            </section>

            <DataPagination
              page={params.page}
              pageSize={params.pageSize}
              total={total}
              onPageChange={(page) => void setParams({ page })}
              onPageSizeChange={(pageSize) => void setParams({ pageSize, page: 1 })}
            />
          </div>
        )}
      </div>

      <DetailSheet
        open={Boolean(previewLead)}
        onOpenChange={(open) => {
          if (!open) setPreviewLead(null);
        }}
        title={previewLead?.companyName ?? ""}
        description={
          previewLead
            ? `${previewLead.code} · ${t(`enums.leadStatus.${previewLead.status}`)}`
            : undefined
        }
        footer={
          previewLead ? (
            <div className="flex w-full flex-col gap-2.5">
              {!isPreviewConverted && (
                <div className="flex items-center justify-between gap-2.5">
                  <Can policy="CrmLead.Delete">
                    <AppButton
                      variant="ghost"
                      size="icon"
                      aria-label={tCommon("delete")}
                      title={tCommon("delete")}
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => handleDelete(previewLead)}
                    >
                      <Trash2 className="size-4" aria-hidden />
                    </AppButton>
                  </Can>
                  <Can policy="CrmLead.Update">
                    <AppButton
                      variant="outline"
                      onClick={() => {
                        setEditingLead(previewLead);
                        setPreviewLead(null);
                        setFormOpen(true);
                      }}
                    >
                      <Pencil className="size-4" aria-hidden />
                      {tCommon("edit")}
                    </AppButton>
                  </Can>
                </div>
              )}
              <div className="flex items-center gap-2.5">
                {!isPreviewConverted && (
                  <Can policy="CrmLead.Convert">
                    <AppButton
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        setConvertingLead(previewLead);
                        setPreviewLead(null);
                      }}
                    >
                      <ArrowRightLeft className="size-4" aria-hidden />
                      {t("leads.convertButton")}
                    </AppButton>
                  </Can>
                )}
                <Can policy="CrmLead.Read">
                  <AppButton
                    variant="default"
                    className="flex-1"
                    onClick={() => router.push(PATHS.CRM.LEAD_DETAIL(previewLead.id))}
                  >
                    {t("common.openDetail")}
                  </AppButton>
                </Can>
              </div>
            </div>
          ) : undefined
        }
      >
        {previewLead && (
          <div className="space-y-4">
            <CrmKeyValueList
              rows={[
                {
                  label: t("leads.fields.status"),
                  value: (
                    <StatusBadge tone={CRM_LEAD_STATUS_TONE[previewLead.status]}>
                      {t(`enums.leadStatus.${previewLead.status}`)}
                    </StatusBadge>
                  ),
                },
                {
                  label: t("leads.fields.priority"),
                  value: (
                    <StatusBadge tone={CRM_PRIORITY_TONE[previewLead.priority]}>
                      {t(`enums.priority.${previewLead.priority}`)}
                    </StatusBadge>
                  ),
                },
                {
                  label: t("leads.fields.source"),
                  value: t(`enums.leadSource.${previewLead.source}`),
                },
                { label: t("leads.fields.contactName"), value: previewLead.contactName || "—" },
                {
                  label: t("leads.fields.email"),
                  value: previewLead.email ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="text-muted-foreground size-3.5" aria-hidden />
                      {previewLead.email}
                    </span>
                  ) : (
                    "—"
                  ),
                },
                {
                  label: t("leads.fields.phone"),
                  value: previewLead.phone ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="text-muted-foreground size-3.5" aria-hidden />
                      {previewLead.phone}
                    </span>
                  ) : (
                    "—"
                  ),
                },
                {
                  label: t("leads.fields.industry"),
                  value: previewLead.industryName ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="text-muted-foreground size-3.5" aria-hidden />
                      {previewLead.industryName}
                    </span>
                  ) : (
                    "—"
                  ),
                },
                { label: t("leads.fields.owner"), value: previewLead.ownerName || "—" },
                { label: t("leads.fields.updatedAt"), value: formatCrmDate(previewLead.updatedAt) },
              ]}
            />
            {Boolean(previewLead.needDescription) && (
              <div className="border-border/70 space-y-1 border-t pt-3">
                <p className="text-muted-foreground text-xs font-medium">
                  {t("leads.fields.needDescription")}
                </p>
                <p className="text-foreground text-sm leading-relaxed">
                  {previewLead.needDescription}
                </p>
              </div>
            )}
          </div>
        )}
      </DetailSheet>

      <FilterDrawer
        open={filterOpen}
        onOpenChange={setFilterOpen}
        title={t("leads.filterTitle")}
        hasActiveDraft={Boolean(
          draft.status || draft.source || draft.priority || draft.ownerUserId || draft.industryId,
        )}
        onApply={applyFilter}
        onClear={resetFilter}
      >
        <div className="space-y-5">
          <FilterSelect
            label={t("leads.fields.status")}
            value={draft.status}
            onChange={(val) => setDraft((prev) => ({ ...prev, status: val as typeof prev.status }))}
            allLabel={t("common.all")}
            options={CRM_LEAD_STATUSES.map((value) => ({
              value,
              label: t(`enums.leadStatus.${value}`),
            }))}
          />
          <FilterSelect
            label={t("leads.fields.priority")}
            value={draft.priority}
            onChange={(val) =>
              setDraft((prev) => ({ ...prev, priority: val as typeof prev.priority }))
            }
            allLabel={t("common.all")}
            options={CRM_LEAD_PRIORITIES.map((value) => ({
              value,
              label: t(`enums.priority.${value}`),
            }))}
          />
          <FilterSelect
            label={t("leads.fields.source")}
            value={draft.source}
            onChange={(val) => setDraft((prev) => ({ ...prev, source: val as typeof prev.source }))}
            allLabel={t("common.all")}
            options={CRM_LEAD_SOURCES.map((value) => ({
              value,
              label: t(`enums.leadSource.${value}`),
            }))}
          />
          {industries.length > 0 && (
            <FilterSelect
              label={t("leads.fields.industry")}
              value={draft.industryId}
              onChange={(val) => setDraft((prev) => ({ ...prev, industryId: val }))}
              allLabel={t("common.all")}
              options={industries.map((item) => ({ value: String(item.id), label: item.label }))}
            />
          )}
          {owners.length > 0 && (
            <FilterSelect
              label={t("leads.fields.owner")}
              value={draft.ownerUserId}
              onChange={(val) => setDraft((prev) => ({ ...prev, ownerUserId: val }))}
              allLabel={t("common.all")}
              options={owners.map((item) => ({ value: String(item.id), label: item.label }))}
            />
          )}
        </div>
      </FilterDrawer>

      <LeadFormDrawer open={formOpen} onOpenChange={setFormOpen} lead={editingLead} />
      <LeadConvertDrawer
        open={Boolean(convertingLead)}
        onOpenChange={(open) => {
          if (!open) setConvertingLead(null);
        }}
        lead={convertingLead}
      />
    </Page>
  );
};
