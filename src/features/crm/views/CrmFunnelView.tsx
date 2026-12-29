"use client";

import { useState } from "react";
import { useQueries, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Filter, Handshake, Info, Layers, TrendingUp, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  AppTooltip,
  DateInput,
  ErrorState,
  FilterDrawer,
  FilterSelect,
  Page,
  SectionCard,
  StatusBadge,
  TruncatedText,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { CRM_PRIORITY_TONE, formatIndustryNames } from "../constants/crm.constants";
import { CrmConversionFunnel } from "../components/CrmConversionFunnel";
import { CrmFunnelTrendChart } from "../components/CrmFunnelTrendChart";
import { CrmStatusBreakdownSection } from "../components/CrmStatusBreakdownSection";
import {
  CrmFunnelSkeleton,
  CrmPriorityLeadsSkeleton,
  CrmTrendChartSkeleton,
} from "../components/skeletons/CrmFunnelSkeleton";
import { crmQueries, useCrmLookups } from "../queries/crm.queries";
import { formatMonthShort } from "@/shared/utils/active-locale";

/** 12 tháng của năm hiện tại: mỗi tháng một khoảng `fromDate`–`toDate` (YYYY-MM-DD) để gọi API phễu. */
const buildMonthRanges = (year: number) =>
  Array.from({ length: 12 }, (_, index) => {
    const month = String(index + 1).padStart(2, "0");
    const lastDay = new Date(year, index + 1, 0).getDate();
    return {
      month: index + 1,
      label: formatMonthShort(index + 1),
      fromDate: `${year}-${month}-01`,
      toDate: `${year}-${month}-${String(lastDay).padStart(2, "0")}`,
    };
  });

const FILTER_PARSERS = {
  fromDate: parseAsString.withDefault(""),
  toDate: parseAsString.withDefault(""),
  ownerUserId: parseAsInteger,
  industryId: parseAsInteger,
};

const PRIORITY_LEADS_LIMIT = 5;

export const CrmFunnelView = () => {
  const t = useTranslations("crm");
  const { can } = usePermissions();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [filters, setFilters] = useQueryStates(FILTER_PARSERS, {
    history: "replace",
    clearOnDefault: true,
  });

  const [draft, setDraft] = useState({
    fromDate: filters.fromDate,
    toDate: filters.toDate,
    ownerUserId: filters.ownerUserId ? String(filters.ownerUserId) : "",
    industryId: filters.industryId ? String(filters.industryId) : "",
  });

  const { industries, owners } = useCrmLookups({
    industries: drawerOpen || Boolean(filters.industryId),
    owners: drawerOpen || Boolean(filters.ownerUserId),
  });

  const queryParams = {
    fromDate: filters.fromDate || undefined,
    toDate: filters.toDate || undefined,
    ownerUserId: filters.ownerUserId ?? undefined,
    industryId: filters.industryId ?? undefined,
  };

  const funnelQuery = useQuery(crmQueries.funnel(queryParams));
  const breakdownQuery = useQuery(crmQueries.statusBreakdown(queryParams));
  const data = funnelQuery.data;

  const priorityLeadsQuery = useQuery({
    ...crmQueries.priorityTopLeads(PRIORITY_LEADS_LIMIT),
    enabled: can("CrmLead.ReadAll"),
  });
  const priorityLeads = priorityLeadsQuery.data?.items ?? [];
  const activeFilterCount =
    (filters.fromDate ? 1 : 0) +
    (filters.toDate ? 1 : 0) +
    (filters.ownerUserId ? 1 : 0) +
    (filters.industryId ? 1 : 0);

  const openDrawer = () => {
    setDraft({
      fromDate: filters.fromDate,
      toDate: filters.toDate,
      ownerUserId: filters.ownerUserId ? String(filters.ownerUserId) : "",
      industryId: filters.industryId ? String(filters.industryId) : "",
    });
    setDrawerOpen(true);
  };

  const applyDraft = () => {
    void setFilters({
      fromDate: draft.fromDate || null,
      toDate: draft.toDate || null,
      ownerUserId: draft.ownerUserId ? Number(draft.ownerUserId) : null,
      industryId: draft.industryId ? Number(draft.industryId) : null,
    });
    setDrawerOpen(false);
  };

  const resetFilters = () => {
    setDraft({ fromDate: "", toDate: "", ownerUserId: "", industryId: "" });
    void setFilters({ fromDate: null, toDate: null, ownerUserId: null, industryId: null });
    setDrawerOpen(false);
  };

  const canReadLeads = can("CrmLead.ReadAll");
  const canReadOpportunities = can("CrmOpportunity.ReadAll");

  const leadCount = data?.leadCount ?? 0;
  const opportunityCount = data?.opportunityCount ?? 0;

  const wonCount = data?.wonOpportunityCount ?? 0;

  // BE chưa có API xu hướng theo tháng → gọi API phễu 12 lần (mỗi tháng một khoảng ngày), giữ bộ lọc người phụ trách / lĩnh vực.
  const monthRanges = buildMonthRanges(new Date().getFullYear());
  const trendQueries = useQueries({
    queries: monthRanges.map((range) =>
      crmQueries.funnel({
        fromDate: range.fromDate,
        toDate: range.toDate,
        ownerUserId: queryParams.ownerUserId,
        industryId: queryParams.industryId,
      }),
    ),
  });
  const trendLoading = trendQueries.some((query) => query.isLoading);
  const trendError = trendQueries.find((query) => query.error)?.error;
  const trendMonths = monthRanges.map((range, index) => ({
    month: range.month,
    label: range.label,
    counts: {
      lead: trendQueries[index]?.data?.leadCount ?? 0,
      opportunity: trendQueries[index]?.data?.opportunityCount ?? 0,
      won: trendQueries[index]?.data?.wonOpportunityCount ?? 0,
    },
  }));
  const shareOfLead = (count: number) => (leadCount > 0 ? (count / leadCount) * 100 : null);

  return (
    <Page
      title={t("overview.title")}
      subtitle={t("overview.subtitle")}
      titleIcon={Handshake}
      actions={
        <AppButton variant="outline" onClick={openDrawer}>
          <Filter className="size-4" aria-hidden />
          {activeFilterCount > 0
            ? t("common.filterWithCount", { count: activeFilterCount })
            : t("common.filter")}
        </AppButton>
      }
    >
      <div className="min-w-0 space-y-6">
        {funnelQuery.isLoading && <CrmFunnelSkeleton />}

        {Boolean(funnelQuery.error) && (
          <ErrorState error={funnelQuery.error} onRetry={() => void funnelQuery.refetch()} />
        )}

        {!funnelQuery.isLoading && !funnelQuery.error && Boolean(data) && (
          <div
            className={cn(
              "space-y-6 transition-opacity duration-200",
              (funnelQuery.isPlaceholderData || trendQueries.some((q) => q.isPlaceholderData)) &&
                "opacity-65",
            )}
          >
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
              <SectionCard
                title={t("overview.funnel.title")}
                titleIcon={TrendingUp}
                stretch
                className="xl:col-span-5"
                headerRight={
                  <AppTooltip content={t("overview.funnel.note")} side="left">
                    <button
                      type="button"
                      aria-label={t("overview.funnel.note")}
                      className="text-muted-foreground hover:text-foreground focus-visible:ring-ring inline-flex size-7 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:outline-none"
                    >
                      <Info className="size-4" aria-hidden />
                    </button>
                  </AppTooltip>
                }
              >
                <CrmConversionFunnel
                  leadCount={leadCount}
                  opportunityCount={opportunityCount}
                  wonCount={data!.wonOpportunityCount}
                  leadToOpportunityRate={data!.leadToOpportunityRate}
                  opportunityToWonRate={data!.opportunityToCustomerRate}
                  leadsHref={canReadLeads ? PATHS.CRM.LEADS : undefined}
                  opportunitiesHref={canReadOpportunities ? PATHS.CRM.OPPORTUNITIES : undefined}
                  wonHref={canReadOpportunities ? PATHS.CRM.CLOSED_WON : undefined}
                />
              </SectionCard>

              <SectionCard
                title={t("overview.trend.title")}
                titleIcon={Layers}
                stretch
                className="xl:col-span-7"
              >
                {trendLoading && <CrmTrendChartSkeleton />}
                {!trendLoading && Boolean(trendError) && (
                  <ErrorState
                    error={trendError}
                    onRetry={() => trendQueries.forEach((query) => void query.refetch())}
                  />
                )}
                {!trendLoading && !trendError && (
                  <CrmFunnelTrendChart
                    ariaLabel={t("overview.trend.title")}
                    months={trendMonths}
                    series={[
                      {
                        key: "lead",
                        label: t("overview.funnel.leads"),
                        count: leadCount,
                        percent: shareOfLead(leadCount),
                        color: "var(--chart-2)",
                      },
                      {
                        key: "opportunity",
                        label: t("overview.funnel.opportunities"),
                        count: opportunityCount,
                        percent: shareOfLead(opportunityCount),
                        color: "var(--brand)",
                      },
                      {
                        key: "won",
                        label: t("overview.funnel.won"),
                        count: wonCount,
                        percent: shareOfLead(wonCount),
                        color: "var(--chart-1)",
                      },
                    ]}
                  />
                )}
              </SectionCard>
            </div>

            {Boolean(data) && (
              <CrmStatusBreakdownSection
                opportunities={breakdownQuery.data?.opportunities}
                leads={breakdownQuery.data?.leads}
                customers={breakdownQuery.data?.customers}
                breakdownLoading={breakdownQuery.isLoading}
                breakdownError={breakdownQuery.error}
                onRetryBreakdown={() => void breakdownQuery.refetch()}
              />
            )}

            {canReadLeads && (
              <SectionCard
                title={t("overview.priorityLeads.title")}
                titleIcon={Users}
                viewAllHref={PATHS.CRM.LEADS}
                viewAllLabel={t("overview.priorityLeads.viewAll")}
              >
                {priorityLeadsQuery.isLoading && <CrmPriorityLeadsSkeleton />}

                {!priorityLeadsQuery.isLoading && priorityLeads.length === 0 && (
                  <p className="text-muted-foreground py-6 text-center text-sm">
                    {t("overview.priorityLeads.empty")}
                  </p>
                )}

                {priorityLeads.length > 0 && (
                  <ul className="divide-border min-w-0 divide-y">
                    {priorityLeads.map((lead, index) => (
                      <li
                        key={lead.id}
                        className="min-w-0 overflow-hidden py-2 first:pt-0 last:pb-0"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (can("CrmLead.Read")) {
                              router.push(PATHS.CRM.LEAD_DETAIL(lead.id));
                            }
                          }}
                          className="focus-visible:ring-ring hover:bg-muted/40 flex w-full min-w-0 items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none"
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-3">
                            <span
                              aria-hidden
                              className="text-muted-foreground w-4 shrink-0 text-center text-sm font-bold tabular-nums"
                            >
                              {index + 1}
                            </span>
                            <div className="min-w-0 flex-1 space-y-0.5">
                              <TruncatedText
                                text={lead.name || lead.companyName}
                                lines={1}
                                className="text-foreground text-sm font-semibold"
                              />
                              <p className="text-muted-foreground truncate text-xs">
                                {[lead.name ? lead.companyName : null, formatIndustryNames(lead)]
                                  .filter(Boolean)
                                  .join(" · ") || "—"}
                              </p>
                            </div>
                          </div>
                          <StatusBadge tone={CRM_PRIORITY_TONE[lead.priority]} className="shrink-0">
                            {t(`enums.priority.${lead.priority}`)}
                          </StatusBadge>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </SectionCard>
            )}
          </div>
        )}
      </div>

      <FilterDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title={t("overview.filterTitle")}
        hasActiveDraft={Boolean(
          draft.fromDate || draft.toDate || draft.ownerUserId || draft.industryId,
        )}
        onApply={applyDraft}
        onClear={resetFilters}
      >
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-3">
            <div className="space-y-2">
              <label htmlFor="crm-funnel-from" className="text-foreground text-sm font-medium">
                {t("overview.filters.fromDate")}
              </label>
              <DateInput
                id="crm-funnel-from"
                value={draft.fromDate}
                onChange={(val) => setDraft((prev) => ({ ...prev, fromDate: val }))}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="crm-funnel-to" className="text-foreground text-sm font-medium">
                {t("overview.filters.toDate")}
              </label>
              <DateInput
                id="crm-funnel-to"
                value={draft.toDate}
                minDate={draft.fromDate || undefined}
                onChange={(val) => setDraft((prev) => ({ ...prev, toDate: val }))}
              />
            </div>
          </div>

          {owners.length > 0 && (
            <FilterSelect
              label={t("leads.fields.owner")}
              value={draft.ownerUserId}
              onChange={(val) => setDraft((prev) => ({ ...prev, ownerUserId: val }))}
              allLabel={t("common.all")}
              options={owners.map((item) => ({ value: String(item.id), label: item.label }))}
            />
          )}

          {industries.length > 0 && (
            <FilterSelect
              label={t("leads.fields.industry")}
              value={draft.industryId}
              onChange={(val) => setDraft((prev) => ({ ...prev, industryId: val }))}
              allLabel={t("common.all")}
              options={industries.map((item) => ({ value: String(item.id), label: item.label }))}
            />
          )}
        </div>
      </FilterDrawer>
    </Page>
  );
};
