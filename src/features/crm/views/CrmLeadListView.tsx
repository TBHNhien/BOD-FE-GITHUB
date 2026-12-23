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
  CRM_NEED_TYPE_TONE,
  CRM_PRIORITY_TONE,
  formatIndustryNames,
  normalizeLeadNeedType,
  resolveCustomerStatusTone,
} from "../constants/crm.constants";
import { LeadStatusBadge } from "../components/LeadStatusBadge";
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
  "convertedAt:desc",
  "updatedAt:desc",
  "expectedValue:desc",
] as const;

type LeadSortValue = (typeof LEAD_SORT_VALUES)[number];

const parseLeadSort = (
  value: LeadSortValue,
): {
  sortBy: "createdAt" | "convertedAt" | "updatedAt" | "expectedValue";
  sortDir: "asc" | "desc";
} => {
  const [sortBy, sortDir] = value.split(":") as [
    "createdAt" | "convertedAt" | "updatedAt" | "expectedValue",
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
              { value: "convertedAt:desc", label: t("leads.sort.convertedNewest") },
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
            {items.map((lead) => {
              const normalizedNeed = normalizeLeadNeedType(lead.needDescription);
              const needLabel = normalizedNeed
                ? t(`enums.leadNeed.${normalizedNeed}`)
                : lead.needDescriptionLabel || null;
              const contactChannelLabel = lead.phone
                ? t("leads.fields.phone")
                : lead.email
                  ? t("leads.fields.email")
                  : t("leads.fields.phone");
              const contactChannelValue = lead.phone || lead.email || "—";

              return (
                <button
                  key={lead.id}
                  type="button"
                  disabled={!can("CrmLead.Read")}
                  onClick={() => router.push(detailHref(lead.id))}
                  className="border-border bg-card hover:border-primary/40 hover:bg-muted/30 focus-visible:ring-ring @container flex w-full cursor-pointer flex-col justify-between gap-3.5 rounded-2xl border p-5 text-left shadow-2xs transition-colors outline-none focus-visible:ring-2"
                >
                  {/* Thẻ hẹp: nhãn xuống dưới tên để tên Lead không bị cắt cụt. */}
                  <div className="flex flex-col gap-2 @min-[28rem]:flex-row @min-[28rem]:items-start @min-[28rem]:justify-between @min-[28rem]:gap-3">
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <TruncatedText
                        text={lead.name || lead.companyName}
                        lines={2}
                        className="text-foreground text-base leading-snug font-bold tracking-tight"
                      />
                      {Boolean(lead.name) && lead.name !== lead.companyName && (
                        <TruncatedText
                          text={lead.companyName}
                          lines={2}
                          className="text-muted-foreground text-xs font-medium"
                        />
                      )}
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                      {/* Khách hàng Nháp được tạo kèm mọi Lead mới, badge này không mang thông tin nên ẩn. */}
                      {Boolean(lead.partnerStatus) && lead.partnerStatus !== "DRAFT" && (
                        <StatusBadge
                          tone={resolveCustomerStatusTone(lead.partnerStatus!)}
                          className="whitespace-nowrap"
                        >
                          {lead.partnerStatus === "ACTIVE" || lead.partnerStatus === "INACTIVE"
                            ? t(`customers.statusOptions.${lead.partnerStatus}`)
                            : lead.partnerStatus}
                        </StatusBadge>
                      )}
                      <LeadStatusBadge
                        status={lead.status}
                        convertedOpportunityStage={lead.convertedOpportunityStage}
                        className="whitespace-nowrap"
                      />
                    </div>
                  </div>

                  <div className="border-border/70 space-y-3 border-t pt-3">
                    <div className="space-y-1.5">
                      <p className="text-muted-foreground text-[11px] font-semibold tracking-wide">
                        {t("leads.infoSection")}
                      </p>
                      <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs @min-[24rem]:grid-cols-3">
                        <div className="min-w-0 space-y-0.5">
                          <dt className="text-muted-foreground whitespace-nowrap">
                            {t("leads.fields.contactName")}
                          </dt>
                          <dd className="text-foreground font-semibold">
                            <TruncatedText text={lead.contactName || "—"} lines={1} />
                          </dd>
                        </div>
                        <div className="min-w-0 space-y-0.5">
                          <dt className="text-muted-foreground whitespace-nowrap">
                            {contactChannelLabel}
                          </dt>
                          <dd className="text-foreground font-semibold tabular-nums">
                            <TruncatedText text={contactChannelValue} lines={1} />
                          </dd>
                        </div>
                        <div className="col-span-2 min-w-0 space-y-0.5 @min-[24rem]:col-span-1">
                          <dt className="text-muted-foreground whitespace-nowrap">
                            {t("leads.fields.owner")}
                          </dt>
                          <dd className="text-foreground font-semibold">
                            <TruncatedText text={lead.ownerName || "—"} lines={1} />
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="border-border/60 space-y-1.5 border-t border-dashed pt-2.5">
                      <p className="text-muted-foreground text-[11px] font-semibold tracking-wide">
                        {t("leads.classificationSection")}
                      </p>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <div className="flex shrink-0 items-center gap-1.5">
                          {needLabel && (
                            <StatusBadge
                              tone={normalizedNeed ? CRM_NEED_TYPE_TONE[normalizedNeed] : "neutral"}
                              className="whitespace-nowrap"
                            >
                              {needLabel}
                            </StatusBadge>
                          )}
                          <StatusBadge
                            tone={CRM_PRIORITY_TONE[lead.priority]}
                            className="whitespace-nowrap"
                          >
                            {t(`enums.priority.${lead.priority}`)}
                          </StatusBadge>
                        </div>
                        <div className="text-muted-foreground flex min-w-0 items-center gap-1.5 truncate">
                          <span className="text-foreground shrink-0 font-medium whitespace-nowrap">
                            {t(`enums.leadSource.${lead.source}`)}
                          </span>
                          {Boolean(formatIndustryNames(lead)) && (
                            <>
                              <span aria-hidden>·</span>
                              <TruncatedText
                                text={formatIndustryNames(lead)}
                                lines={1}
                                className="min-w-0"
                              />
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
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
