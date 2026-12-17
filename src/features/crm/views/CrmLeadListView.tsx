"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpDown, Plus, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DataPagination,
  EmptyState,
  ErrorState,
  FilterDrawer,
  FilterPillSelect,
  FilterSelect,
  FilterToolbar,
  Page,
  SettingsSectionPage,
  StatusBadge,
  TruncatedText,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import {
  CRM_LEAD_NEED_TYPES,
  CRM_LEAD_PRIORITIES,
  CRM_LEAD_SOURCES,
  CRM_LEAD_STATUSES,
  CRM_LEAD_STATUS_TONE,
  CRM_PRIORITY_TONE,
  normalizeLeadNeedType,
  resolveCustomerStatusTone,
} from "../constants/crm.constants";
import { CrmKpiCard } from "../components/crm-ui";
import { LeadFormDrawer } from "../components/LeadFormDrawer";
import {
  CrmLeadCardsSkeleton,
  CrmLeadKpiSkeleton,
} from "../components/skeletons/CrmLeadListSkeleton";
import { crmQueries, useCrmLookups } from "../queries/crm.queries";

const LEAD_SORT_VALUES = [
  "createdAt:desc",
  "createdAt:asc",
  "updatedAt:desc",
  "expectedValue:desc",
] as const;

type LeadSortValue = (typeof LEAD_SORT_VALUES)[number];

const parseLeadSort = (
  value: LeadSortValue,
): { sortBy: "createdAt" | "updatedAt" | "expectedValue"; sortDir: "asc" | "desc" } => {
  const [sortBy, sortDir] = value.split(":") as [
    "createdAt" | "updatedAt" | "expectedValue",
    "asc" | "desc",
  ];
  return { sortBy, sortDir };
};

const LIST_PARSERS = {
  q: parseAsString.withDefault(""),
  priority: parseAsStringLiteral(["", ...CRM_LEAD_PRIORITIES] as const).withDefault(""),
  status: parseAsStringLiteral(["", ...CRM_LEAD_STATUSES] as const).withDefault(""),
  source: parseAsStringLiteral(["", ...CRM_LEAD_SOURCES] as const).withDefault(""),
  needDescription: parseAsStringLiteral(["", ...CRM_LEAD_NEED_TYPES] as const).withDefault(""),
  industryId: parseAsInteger,
  ownerUserId: parseAsInteger,
  sort: parseAsStringLiteral(LEAD_SORT_VALUES).withDefault("createdAt:desc"),
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
};

export type CrmLeadListMode = "view" | "manage";

export const CrmLeadListView = ({ mode = "view" }: { mode?: CrmLeadListMode }) => {
  const canManage = mode === "manage";
  const ListPage = canManage ? SettingsSectionPage : Page;
  const t = useTranslations("crm");
  const router = useRouter();
  const { can } = usePermissions();
  const detailHref = (id: string | number) =>
    canManage ? PATHS.LEADS.DETAIL(id) : PATHS.CRM.LEAD_DETAIL(id);

  const [params, setParams] = useQueryStates(LIST_PARSERS, {
    history: "replace",
    clearOnDefault: true,
  });

  const [filterOpen, setFilterOpen] = useState(false);
  const [draft, setDraft] = useState({
    priority: params.priority,
    status: params.status,
    source: params.source,
    needDescription: params.needDescription,
    industryId: params.industryId ? String(params.industryId) : "",
    ownerUserId: params.ownerUserId ? String(params.ownerUserId) : "",
  });

  const [formOpen, setFormOpen] = useState(false);

  const { industries, owners } = useCrmLookups({
    industries: filterOpen || Boolean(params.industryId),
    owners: filterOpen || Boolean(params.ownerUserId),
  });

  const { sortBy, sortDir } = parseLeadSort(params.sort);

  const leadsQuery = useQuery(
    crmQueries.leads({
      q: params.q.trim() || undefined,
      priority: params.priority || undefined,
      status: params.status || undefined,
      source: params.source || undefined,
      needDescription: params.needDescription || undefined,
      industryId: params.industryId ?? undefined,
      ownerUserId: params.ownerUserId ?? undefined,
      page: params.page,
      pageSize: params.pageSize,
      sortBy,
      sortDir,
    }),
  );

  const funnelSummaryQuery = useQuery({
    ...crmQueries.funnel({}),
    enabled: canManage && can("CrmAnalytics.FunnelRead"),
  });

  const items = leadsQuery.data?.items ?? [];
  const total = leadsQuery.data?.total ?? 0;

  const activeFilterCount =
    (params.priority ? 1 : 0) +
    (params.status ? 1 : 0) +
    (params.source ? 1 : 0) +
    (params.needDescription ? 1 : 0) +
    (params.industryId ? 1 : 0) +
    (params.ownerUserId ? 1 : 0);

  const openFilterDrawer = () => {
    setDraft({
      priority: params.priority,
      status: params.status,
      source: params.source,
      needDescription: params.needDescription,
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
      needDescription: draft.needDescription || null,
      industryId: draft.industryId ? Number(draft.industryId) : null,
      ownerUserId: draft.ownerUserId ? Number(draft.ownerUserId) : null,
      page: 1,
    });
    setFilterOpen(false);
  };

  const resetFilter = () => {
    setDraft({
      priority: "",
      status: "",
      source: "",
      needDescription: "",
      industryId: "",
      ownerUserId: "",
    });
    void setParams({
      priority: null,
      status: null,
      source: null,
      needDescription: null,
      industryId: null,
      ownerUserId: null,
      page: 1,
    });
    setFilterOpen(false);
  };

  const createAction = (
    <Can policy="CrmLead.Create">
      <AppButton
        variant="default"
        leftIcon={<Plus className="size-4" />}
        onClick={() => setFormOpen(true)}
      >
        {t("leads.createButton")}
      </AppButton>
    </Can>
  );

  const content = (
    <div className="space-y-6">
      {canManage && funnelSummaryQuery.isLoading && <CrmLeadKpiSkeleton />}

      {canManage && Boolean(funnelSummaryQuery.data) && (
        <section aria-label={t("leads.kpiAria")} className="grid grid-cols-1 gap-4 md:grid-cols-3">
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
        actions={
          <FilterPillSelect
            compact
            icon={ArrowUpDown}
            label={t("leads.sort.label")}
            value={params.sort}
            onChange={(next) => void setParams({ sort: next as LeadSortValue, page: 1 })}
            options={[
              { value: "createdAt:desc", label: t("leads.sort.createdNewest") },
              { value: "createdAt:asc", label: t("leads.sort.createdOldest") },
              { value: "updatedAt:desc", label: t("leads.sort.updatedNewest") },
              { value: "expectedValue:desc", label: t("leads.sort.valueHighest") },
            ]}
          />
        }
      />

      {leadsQuery.isLoading && <CrmLeadCardsSkeleton />}

      {Boolean(leadsQuery.error) && (
        <ErrorState error={leadsQuery.error} onRetry={() => void leadsQuery.refetch()} />
      )}

      {!leadsQuery.isLoading && !leadsQuery.error && items.length === 0 && (
        <EmptyState title={t("leads.emptyTitle")} description={t("leads.emptyDescription")} />
      )}

      {!leadsQuery.isLoading && !leadsQuery.error && items.length > 0 && (
        <div className="space-y-5">
          <section aria-label={t("leads.title")} className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {items.map((lead) => (
              <button
                key={lead.id}
                type="button"
                disabled={!can("CrmLead.Read")}
                onClick={() => router.push(detailHref(lead.id))}
                className="border-border bg-card hover:border-primary/40 hover:bg-muted/30 focus-visible:ring-ring @container w-full cursor-pointer space-y-3 rounded-2xl border p-5 text-left shadow-2xs transition-colors outline-none focus-visible:ring-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-muted-foreground font-mono text-xs font-medium">
                        {lead.code}
                      </p>
                      {Boolean(lead.partnerStatus) && (
                        <StatusBadge tone={resolveCustomerStatusTone(lead.partnerStatus!)}>
                          {lead.partnerStatus === "ACTIVE" ||
                          lead.partnerStatus === "DRAFT" ||
                          lead.partnerStatus === "INACTIVE"
                            ? t(`customers.statusOptions.${lead.partnerStatus}`)
                            : lead.partnerStatus}
                        </StatusBadge>
                      )}
                    </div>
                    <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
                      {lead.name || lead.companyName}
                    </h3>
                    {Boolean(lead.name) && lead.name !== lead.companyName && (
                      <p className="text-muted-foreground text-xs font-medium">
                        {lead.companyName}
                      </p>
                    )}
                    {(() => {
                      const normalizedNeed = normalizeLeadNeedType(lead.needDescription);
                      const needLabel =
                        lead.needDescriptionLabel ||
                        (normalizedNeed ? t(`enums.leadNeed.${normalizedNeed}`) : null);
                      return needLabel ? (
                        <p className="text-muted-foreground text-xs">
                          {t("leads.fields.needDescription")}:{" "}
                          <span className="text-foreground font-medium">{needLabel}</span>
                        </p>
                      ) : null;
                    })()}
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

                <dl className="border-border/70 grid grid-cols-2 gap-3 border-t pt-3 text-xs @min-[24rem]:grid-cols-3">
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
  );

  return (
    <>
      <ListPage
        title={t("leads.title")}
        titleIcon={UserPlus}
        actions={canManage ? createAction : undefined}
      >
        <div className="space-y-5">{content}</div>
      </ListPage>

      <FilterDrawer
        open={filterOpen}
        onOpenChange={setFilterOpen}
        title={t("leads.filterTitle")}
        hasActiveDraft={Boolean(
          draft.status ||
          draft.source ||
          draft.priority ||
          draft.needDescription ||
          draft.ownerUserId ||
          draft.industryId,
        )}
        onApply={applyFilter}
        onClear={resetFilter}
      >
        <div className="space-y-5">
          <FilterSelect
            label={t("leads.fields.needDescription")}
            value={draft.needDescription}
            onChange={(val) =>
              setDraft((prev) => ({
                ...prev,
                needDescription: val as typeof prev.needDescription,
              }))
            }
            allLabel={t("common.all")}
            options={CRM_LEAD_NEED_TYPES.map((value) => ({
              value,
              label: t(`enums.leadNeed.${value}`),
            }))}
          />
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

      {canManage && <LeadFormDrawer open={formOpen} onOpenChange={setFormOpen} lead={null} />}
    </>
  );
};
