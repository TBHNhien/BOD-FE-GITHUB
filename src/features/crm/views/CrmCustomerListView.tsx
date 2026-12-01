"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Building2, Calendar, FolderKanban, Layers, TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  DataCardSkeleton,
  DataPagination,
  EmptyState,
  ErrorState,
  FilterDrawer,
  FilterPillSelect,
  FilterSelect,
  FilterToolbar,
  Page,
  StatusBadge,
  TruncatedText,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import { resolveCustomerStatusTone } from "../constants/crm.constants";
import { CrmKpiCard, CrmPreviewSheet, formatCrmDate } from "../components/crm-ui";
import { PartnerSectionTabs } from "../components/PartnerSectionTabs";
import { crmQueries, useCrmLookups } from "../queries/crm.queries";
import type { CrmCustomerListItem } from "../types/crm.type";

const CURRENT_YEAR = new Date().getFullYear();
const YEAR_OPTIONS = [CURRENT_YEAR, CURRENT_YEAR - 1, CURRENT_YEAR - 2];

const PORTFOLIO_PARSERS = {
  q: parseAsString.withDefault(""),
  year: parseAsInteger.withDefault(CURRENT_YEAR),
  industryId: parseAsInteger,
  ownerUserId: parseAsInteger,
  status: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
};

export const CrmCustomerListView = () => {
  const t = useTranslations("crm");
  const { can } = usePermissions();

  const [params, setParams] = useQueryStates(PORTFOLIO_PARSERS, {
    history: "replace",
    clearOnDefault: true,
  });

  const [filterOpen, setFilterOpen] = useState(false);
  const [draft, setDraft] = useState({
    industryId: params.industryId ? String(params.industryId) : "",
    ownerUserId: params.ownerUserId ? String(params.ownerUserId) : "",
    status: params.status,
  });

  const [previewCustomer, setPreviewCustomer] = useState<CrmCustomerListItem | null>(null);

  const { industries, owners } = useCrmLookups({
    industries: filterOpen || Boolean(params.industryId),
    owners: filterOpen || Boolean(params.ownerUserId),
  });

  const portfolioQuery = useQuery(
    crmQueries.customerPortfolio({
      q: params.q.trim() || undefined,
      year: params.year,
      industryId: params.industryId ?? undefined,
      ownerUserId: params.ownerUserId ?? undefined,
      status: params.status || undefined,
      page: params.page,
      pageSize: params.pageSize,
    }),
  );

  const data = portfolioQuery.data;
  const items = data?.customers.items ?? [];
  const total = data?.customers.total ?? 0;

  const activeFilterCount =
    (params.industryId ? 1 : 0) + (params.ownerUserId ? 1 : 0) + (params.status ? 1 : 0);

  const openFilterDrawer = () => {
    setDraft({
      industryId: params.industryId ? String(params.industryId) : "",
      ownerUserId: params.ownerUserId ? String(params.ownerUserId) : "",
      status: params.status,
    });
    setFilterOpen(true);
  };

  const applyFilter = () => {
    void setParams({
      industryId: draft.industryId ? Number(draft.industryId) : null,
      ownerUserId: draft.ownerUserId ? Number(draft.ownerUserId) : null,
      status: draft.status || null,
      page: 1,
    });
    setFilterOpen(false);
  };

  const resetFilter = () => {
    setDraft({ industryId: "", ownerUserId: "", status: "" });
    void setParams({ industryId: null, ownerUserId: null, status: null, page: 1 });
    setFilterOpen(false);
  };

  return (
    <Page
      title={t("customers.title")}
      subtitle={t("customers.subtitle")}
      titleIcon={Building2}
      breadcrumb={[
        ...(can("CrmAnalytics.FunnelRead")
          ? [{ label: t("breadcrumbRoot"), href: PATHS.CRM.ROOT }]
          : []),
        { label: t("subNav.customers") },
      ]}
      actions={
        <FilterPillSelect
          compact
          icon={Calendar}
          label={t("customers.yearLabel")}
          value={String(params.year)}
          onChange={(val) => void setParams({ year: Number(val) || CURRENT_YEAR, page: 1 })}
          options={YEAR_OPTIONS.map((y) => ({
            value: String(y),
            label: t("customers.yearOption", { year: y }),
          }))}
        />
      }
    >
      <div className="space-y-6">
        <PartnerSectionTabs />

        <FilterToolbar
          searchValue={params.q}
          onSearchChange={(q) => void setParams({ q: q || null, page: 1 })}
          searchPlaceholder={t("customers.searchPlaceholder")}
          activeFilterCount={activeFilterCount}
          onOpenFilter={openFilterDrawer}
        />

        {portfolioQuery.isLoading && <DataCardSkeleton count={6} columns={2} />}

        {Boolean(portfolioQuery.error) && (
          <ErrorState error={portfolioQuery.error} onRetry={() => void portfolioQuery.refetch()} />
        )}

        {!portfolioQuery.isLoading && !portfolioQuery.error && Boolean(data) && (
          <div className="space-y-6">
            <section
              aria-label={t("customers.kpiAria")}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
              <CrmKpiCard
                label={t("customers.kpi.total")}
                value={formatNumber(data!.totalCustomers)}
              />
              <CrmKpiCard
                label={t("customers.kpi.newInPeriod")}
                value={`+${formatNumber(data!.newCustomersInPeriod)}`}
                metaTone="success"
              />
              <CrmKpiCard
                label={t("customers.kpi.annualRevenue", { year: data!.year })}
                value={formatVndCurrency(data!.annualRevenue)}
              />
              <CrmKpiCard
                label={t("customers.kpi.openCrossSell")}
                value={formatNumber(data!.openCrossSellCount)}
              />
            </section>

            {items.length === 0 ? (
              <EmptyState
                title={t("customers.emptyTitle")}
                description={t("customers.emptyDescription")}
              />
            ) : (
              <div className="space-y-5">
                <section
                  aria-label={t("customers.title")}
                  className="grid grid-cols-1 gap-4 lg:grid-cols-2"
                >
                  {items.map((customer) => (
                    <button
                      key={customer.id}
                      type="button"
                      onClick={() => setPreviewCustomer(customer)}
                      className="border-border bg-card hover:border-primary/40 hover:bg-muted/30 focus-visible:ring-ring w-full cursor-pointer space-y-3 rounded-2xl border p-5 text-left shadow-2xs transition-colors outline-none focus-visible:ring-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-0.5">
                          <p className="text-muted-foreground font-mono text-xs font-medium">
                            {customer.code}
                          </p>
                          <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
                            {customer.name}
                          </h3>
                          <TruncatedText
                            text={
                              [customer.industryName, customer.ownerName]
                                .filter(Boolean)
                                .join(" · ") || "—"
                            }
                            lines={1}
                            className="text-muted-foreground text-xs"
                          />
                        </div>
                        <StatusBadge tone={resolveCustomerStatusTone(customer.status)}>
                          {customer.status === "ACTIVE" || customer.status === "INACTIVE"
                            ? t(`customers.statusOptions.${customer.status}`)
                            : customer.status}
                        </StatusBadge>
                      </div>

                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-muted-foreground text-xs font-medium">
                          {t("customers.fields.totalRevenue")}
                        </span>
                        <span className="text-foreground text-2xl font-extrabold tracking-tight tabular-nums">
                          {formatVndCurrency(customer.totalRevenue)}
                        </span>
                      </div>

                      <dl className="border-border/70 grid grid-cols-3 gap-3 border-t pt-3 text-xs">
                        <div className="space-y-0.5">
                          <dt className="text-muted-foreground inline-flex items-center gap-1">
                            <FolderKanban className="text-primary size-3.5" aria-hidden />
                            {t("customers.fields.projects")}
                          </dt>
                          <dd className="text-foreground text-sm font-semibold tabular-nums">
                            {formatNumber(customer.projectCount)}
                          </dd>
                        </div>
                        <div className="space-y-0.5">
                          <dt className="text-muted-foreground inline-flex items-center gap-1">
                            <Layers className="text-success size-3.5" aria-hidden />
                            {t("customers.fields.saas")}
                          </dt>
                          <dd className="text-foreground text-sm font-semibold tabular-nums">
                            {formatNumber(customer.saasProductCount)}
                          </dd>
                        </div>
                        <div className="space-y-0.5">
                          <dt className="text-muted-foreground inline-flex items-center gap-1">
                            <TrendingUp className="text-warning size-3.5" aria-hidden />
                            {t("customers.fields.openOpportunities")}
                          </dt>
                          <dd className="text-foreground text-sm font-semibold tabular-nums">
                            {formatNumber(customer.openOpportunityCount)}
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
        )}
      </div>

      {previewCustomer && (
        <CrmPreviewSheet
          title={previewCustomer.name}
          description={previewCustomer.code}
          detailHref={PATHS.CRM.CUSTOMER_DETAIL(previewCustomer.id)}
          detailPolicy="CrmCustomer.Read"
          onClose={() => setPreviewCustomer(null)}
          rows={[
            { label: t("customers.fields.taxCode"), value: previewCustomer.taxCode || "—" },
            { label: t("leads.fields.contactName"), value: previewCustomer.contactName || "—" },
            { label: t("leads.fields.email"), value: previewCustomer.email || "—" },
            { label: t("leads.fields.phone"), value: previewCustomer.phone || "—" },
            { label: t("leads.fields.industry"), value: previewCustomer.industryName || "—" },
            { label: t("leads.fields.owner"), value: previewCustomer.ownerName || "—" },
            {
              label: t("customers.fields.onboardedDate"),
              value: formatCrmDate(previewCustomer.onboardedDate),
            },
            {
              label: t("customers.fields.totalRevenue"),
              value: formatVndCurrency(previewCustomer.totalRevenue),
            },
          ]}
        />
      )}

      <FilterDrawer
        open={filterOpen}
        onOpenChange={setFilterOpen}
        title={t("customers.filterTitle")}
        hasActiveDraft={Boolean(draft.status || draft.industryId || draft.ownerUserId)}
        onApply={applyFilter}
        onClear={resetFilter}
      >
        <div className="space-y-5">
          <FilterSelect
            label={t("customers.fields.status")}
            value={draft.status}
            onChange={(val) => setDraft((prev) => ({ ...prev, status: val }))}
            allLabel={t("common.all")}
            options={[
              { value: "ACTIVE", label: t("customers.statusOptions.ACTIVE") },
              { value: "INACTIVE", label: t("customers.statusOptions.INACTIVE") },
            ]}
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
    </Page>
  );
};
