"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Filter,
  Handshake,
  Layers,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DataCardSkeleton,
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
import { formatDecimal, formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import { CRM_OPEN_STAGES, CRM_PRIORITY_TONE } from "../constants/crm.constants";
import { CrmKeyValueList, CrmKpiCard } from "../components/crm-ui";
import { crmQueries, useCrmLookups } from "../queries/crm.queries";
import type { CrmOpenPipelineStage } from "../types/crm.type";

const FILTER_PARSERS = {
  fromDate: parseAsString.withDefault(""),
  toDate: parseAsString.withDefault(""),
  ownerUserId: parseAsInteger,
  industryId: parseAsInteger,
};

const FUNNEL_MIN_WIDTH_PCT = 40;

const STAGE_TILE_CLASS: Record<CrmOpenPipelineStage, string> = {
  DISCOVERY: "border border-chart-4/50 bg-chart-4/12",
  EVALUATION: "border border-chart-5/50 bg-chart-5/12",
  PROPOSAL: "border border-chart-2/50 bg-chart-2/15",
  NEGOTIATION: "border border-chart-1/50 bg-chart-1/12",
};

const STAGE_SEGMENT_CLASS: Record<CrmOpenPipelineStage, string> = {
  DISCOVERY: "bg-chart-4",
  EVALUATION: "bg-chart-5",
  PROPOSAL: "bg-chart-2",
  NEGOTIATION: "bg-chart-1",
};

const MaybeLink = ({
  href,
  className,
  style,
  children,
}: {
  href?: string;
  className: string;
  style?: CSSProperties;
  children: ReactNode;
}) =>
  href ? (
    <Link
      href={href}
      style={style}
      className={cn(
        className,
        "focus-visible:ring-ring hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none",
      )}
    >
      {children}
    </Link>
  ) : (
    <div style={style} className={className}>
      {children}
    </div>
  );

export const CrmFunnelView = () => {
  const t = useTranslations("crm");
  const { can } = usePermissions();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedLeadId, setSelectedLeadId] = useState<number | null>(null);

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
  const data = funnelQuery.data;

  const priorityLeadsQuery = useQuery({
    ...crmQueries.leads({
      priority: "HIGH",
      page: 1,
      pageSize: 20,
      sortBy: "updatedAt",
      sortDir: "desc",
    }),
    enabled: can("CrmLead.ReadAll"),
  });
  const priorityLeads = (priorityLeadsQuery.data?.items ?? []).slice(0, 5);
  const selectedLead = priorityLeads.find((lead) => lead.id === selectedLeadId) ?? priorityLeads[0];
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
  const canReadCustomers = can("CrmCustomer.ReadAll");

  const leadCount = data?.leadCount ?? 0;
  const opportunityCount = data?.opportunityCount ?? 0;
  const customerCount = data?.customerCount ?? 0;

  const funnelBase = Math.max(leadCount, 1);
  const toFunnelWidth = (count: number) =>
    Math.min(Math.max((count / funnelBase) * 100, FUNNEL_MIN_WIDTH_PCT), 100);

  const funnelTiers = [
    {
      key: "leads",
      label: t("overview.funnel.leads"),
      count: leadCount,
      widthPct: toFunnelWidth(leadCount),
      href: canReadLeads ? PATHS.CRM.LEADS : undefined,
      barClass: "bg-success text-primary-foreground",
    },
    {
      key: "opportunities",
      label: t("overview.funnel.opportunities"),
      count: opportunityCount,
      widthPct: toFunnelWidth(opportunityCount),
      href: canReadOpportunities ? PATHS.CRM.OPPORTUNITIES : undefined,
      barClass: "bg-warning text-foreground",
    },
    {
      key: "customers",
      label: t("overview.funnel.customers"),
      count: customerCount,
      widthPct: toFunnelWidth(customerCount),
      href: canReadCustomers ? PATHS.CRM.CUSTOMERS : undefined,
      barClass: "bg-primary text-primary-foreground",
    },
  ];

  const stageRows = CRM_OPEN_STAGES.map((stage) => {
    const item = data?.stageBreakdowns.find((breakdown) => breakdown.stage === stage);
    return {
      stage,
      label: item?.stageLabel || t(`enums.stage.${stage}`),
      count: item?.count ?? 0,
      totalValue: item?.totalValue ?? 0,
    };
  });
  const stageTotalValue = stageRows.reduce((sum, row) => sum + row.totalValue, 0);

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
      <div className="space-y-6">
        {funnelQuery.isLoading && <DataCardSkeleton count={4} columns={2} />}

        {Boolean(funnelQuery.error) && (
          <ErrorState error={funnelQuery.error} onRetry={() => void funnelQuery.refetch()} />
        )}

        {!funnelQuery.isLoading && !funnelQuery.error && Boolean(data) && (
          <div className="space-y-6">
            <section
              aria-label={t("overview.kpiAria")}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
            >
              <CrmKpiCard
                icon={Users}
                iconTone="info"
                label={t("overview.kpi.leads")}
                value={formatNumber(leadCount)}
                meta={t("overview.kpi.leadToOpty", {
                  rate: formatDecimal(data!.leadToOpportunityRate),
                })}
                metaTone="success"
                href={canReadLeads ? PATHS.CRM.LEADS : undefined}
              />
              <CrmKpiCard
                icon={Handshake}
                iconTone="warning"
                label={t("overview.kpi.opportunities")}
                value={formatNumber(opportunityCount)}
                meta={t("overview.kpi.optyToCustomer", {
                  rate: formatDecimal(data!.opportunityToCustomerRate),
                })}
                metaTone="success"
                href={canReadOpportunities ? PATHS.CRM.OPPORTUNITIES : undefined}
              />
              <CrmKpiCard
                icon={Building2}
                iconTone="success"
                label={t("overview.kpi.customers")}
                value={formatNumber(customerCount)}
                meta={t("overview.kpi.newCustomers", {
                  count: formatNumber(data!.newCustomerCount),
                })}
                metaTone="success"
                href={canReadCustomers ? PATHS.CRM.CUSTOMERS : undefined}
              />
              <CrmKpiCard
                icon={Layers}
                iconTone="info"
                label={t("overview.kpi.pipelineValue")}
                value={formatVndCurrency(data!.totalPipelineValue)}
                meta={t("overview.kpi.weightedPipeline", {
                  value: formatVndCurrency(data!.weightedPipelineValue),
                })}
                href={canReadOpportunities ? PATHS.CRM.OPPORTUNITIES : undefined}
              />
              <CrmKpiCard
                icon={TrendingUp}
                iconTone="success"
                label={t("overview.kpi.wonValue")}
                value={formatVndCurrency(data!.wonValue)}
                meta={t("overview.kpi.wonCount", {
                  won: formatNumber(data!.wonOpportunityCount),
                  lost: formatNumber(data!.lostOpportunityCount),
                })}
                href={canReadOpportunities ? PATHS.CRM.OPPORTUNITIES : undefined}
              />
            </section>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <SectionCard
                title={t("overview.funnel.title")}
                titleIcon={TrendingUp}
                className="h-full"
              >
                <div className="space-y-5">
                  <div className="space-y-2">
                    {funnelTiers.map((tier) => (
                      <div key={tier.key} className="space-y-2">
                        <div className="flex justify-center">
                          <MaybeLink
                            href={tier.href}
                            style={{ width: `${tier.widthPct}%` }}
                            className={cn(
                              "flex h-11 items-center justify-between gap-2 rounded-xl px-4 whitespace-nowrap transition-opacity",
                              tier.count > 0
                                ? tier.barClass
                                : "border-border text-muted-foreground bg-muted/40 border border-dashed",
                            )}
                          >
                            <span className="text-sm font-semibold">{tier.label}</span>
                            <span className="text-sm font-bold tabular-nums">
                              {formatNumber(tier.count)}
                            </span>
                          </MaybeLink>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-border/70 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs">
                    <span className="text-muted-foreground">{t("overview.funnel.note")}</span>
                    <span className="text-foreground font-semibold tabular-nums">
                      {t("overview.kpi.leadToOpty", {
                        rate: formatDecimal(data!.leadToOpportunityRate),
                      })}{" "}
                      ·{" "}
                      {t("overview.kpi.optyToCustomer", {
                        rate: formatDecimal(data!.opportunityToCustomerRate),
                      })}
                    </span>
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title={t("overview.pipeline.title")}
                titleIcon={Layers}
                className="h-full"
                viewAllHref={canReadOpportunities ? PATHS.CRM.OPPORTUNITIES : undefined}
                viewAllLabel={t("overview.pipeline.open")}
              >
                <div className="@container space-y-5">
                  <div className="grid grid-cols-2 gap-3 @min-[28rem]:grid-cols-4">
                    {stageRows.map((row) => (
                      <MaybeLink
                        key={row.stage}
                        href={canReadOpportunities ? PATHS.CRM.OPPORTUNITIES : undefined}
                        className={cn("space-y-1 rounded-xl p-3.5", STAGE_TILE_CLASS[row.stage])}
                      >
                        <p className="text-muted-foreground text-xs font-medium">{row.label}</p>
                        <p className="text-foreground text-xl font-bold tabular-nums">
                          {formatNumber(row.count)}
                        </p>
                        <p className="text-muted-foreground text-xs font-medium tabular-nums">
                          {formatVndCurrency(row.totalValue)}
                        </p>
                      </MaybeLink>
                    ))}
                  </div>

                  <div className="space-y-2">
                    {stageTotalValue > 0 ? (
                      <div className="bg-muted flex h-2.5 w-full overflow-hidden rounded-full">
                        {stageRows.map((row) => {
                          const pct = (row.totalValue / stageTotalValue) * 100;
                          return (
                            <div
                              key={row.stage}
                              className={cn("h-full", STAGE_SEGMENT_CLASS[row.stage])}
                              style={{ width: `${pct}%` }}
                            />
                          );
                        })}
                      </div>
                    ) : (
                      <div className="bg-muted/60 h-2.5 w-full rounded-full" />
                    )}
                    <ul className="grid grid-cols-2 gap-x-2.5 gap-y-2 text-xs @min-[28rem]:grid-cols-4">
                      {stageRows.map((row) => {
                        const pct =
                          stageTotalValue > 0
                            ? Math.round((row.totalValue / stageTotalValue) * 100)
                            : 0;
                        return (
                          <li
                            key={row.stage}
                            className="flex min-w-0 items-center justify-between gap-1"
                          >
                            <span className="inline-flex min-w-0 items-center gap-1.5">
                              <span
                                aria-hidden
                                className={cn(
                                  "size-2.5 shrink-0 rounded-xs",
                                  STAGE_SEGMENT_CLASS[row.stage],
                                )}
                              />
                              <TruncatedText text={row.label} lines={1} />
                            </span>
                            <span className="text-foreground shrink-0 font-semibold tabular-nums">
                              {pct}%
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                    <p className="text-muted-foreground text-xs">{t("overview.pipeline.note")}</p>
                  </div>
                </div>
              </SectionCard>
            </div>

            {canReadLeads && (
              <SectionCard
                title={t("overview.priorityLeads.title")}
                titleIcon={Users}
                viewAllHref={PATHS.CRM.LEADS}
                viewAllLabel={t("overview.priorityLeads.viewAll")}
              >
                {priorityLeadsQuery.isLoading && <DataCardSkeleton count={3} columns={2} />}

                {!priorityLeadsQuery.isLoading && priorityLeads.length === 0 && (
                  <p className="text-muted-foreground py-6 text-center text-sm">
                    {t("overview.priorityLeads.empty")}
                  </p>
                )}

                {priorityLeads.length > 0 && Boolean(selectedLead) && (
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                    <ul className="divide-border divide-y self-start">
                      {priorityLeads.map((lead, index) => {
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
                              <div className="flex min-w-0 items-center gap-3">
                                <span
                                  aria-hidden
                                  className="text-muted-foreground w-4 shrink-0 text-center text-sm font-bold tabular-nums"
                                >
                                  {index + 1}
                                </span>
                                <div className="min-w-0 space-y-0.5">
                                  <TruncatedText
                                    text={lead.companyName}
                                    lines={1}
                                    className="text-foreground text-sm font-semibold"
                                  />
                                  <p className="text-muted-foreground text-xs">
                                    {lead.industryName || "—"}
                                  </p>
                                </div>
                              </div>
                              <StatusBadge tone={CRM_PRIORITY_TONE[lead.priority]}>
                                {t(`enums.priority.${lead.priority}`)}
                              </StatusBadge>
                            </button>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="border-border space-y-4 border-t pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 space-y-0.5">
                          <TruncatedText
                            text={selectedLead!.companyName}
                            lines={2}
                            className="text-foreground text-sm font-semibold"
                          />
                          <p className="text-muted-foreground text-xs">
                            {selectedLead!.industryName || "—"}
                          </p>
                        </div>
                        <StatusBadge tone={CRM_PRIORITY_TONE[selectedLead!.priority]}>
                          {t(`enums.priority.${selectedLead!.priority}`)}
                        </StatusBadge>
                      </div>

                      <CrmKeyValueList
                        rows={[
                          {
                            label: t("leads.fields.source"),
                            value: t(`enums.leadSource.${selectedLead!.source}`),
                          },
                          {
                            label: t("leads.fields.needDescription"),
                            value: selectedLead!.needDescription || "—",
                          },
                          {
                            label: t("leads.fields.industry"),
                            value: selectedLead!.industryName || "—",
                          },
                          {
                            label: t("leads.fields.owner"),
                            value: selectedLead!.ownerName || "—",
                          },
                        ]}
                      />

                      {can("CrmLead.Read") && (
                        <div className="flex justify-end">
                          <AppButton
                            variant="outline"
                            size="sm"
                            onClick={() => router.push(PATHS.CRM.LEAD_DETAIL(selectedLead!.id))}
                          >
                            {t("common.openDetail")}
                          </AppButton>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </SectionCard>
            )}

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <SectionCard title={t("overview.portfolio.title")} titleIcon={Building2}>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <CrmKpiCard
                      icon={Users}
                      iconTone="info"
                      label={t("overview.portfolio.total")}
                      value={formatNumber(customerCount)}
                    />
                    <CrmKpiCard
                      icon={UserPlus}
                      iconTone="success"
                      label={t("overview.portfolio.new")}
                      value={t("overview.portfolio.newValue", {
                        count: formatNumber(data!.newCustomerCount),
                      })}
                      valueTone="success"
                    />
                  </div>

                  {canReadCustomers && (
                    <div>
                      <Link
                        href={PATHS.CRM.CUSTOMERS}
                        className="text-success inline-flex items-center gap-1 text-sm font-semibold hover:underline"
                      >
                        {t("overview.portfolio.open")}
                        <ArrowRight aria-hidden className="size-4" />
                      </Link>
                    </div>
                  )}
                </div>
              </SectionCard>

              <SectionCard title={t("overview.conversion.title")} titleIcon={TrendingUp}>
                <CrmKeyValueList
                  rows={[
                    {
                      label: t("overview.conversion.convertedLeads"),
                      value: formatNumber(data!.convertedLeadCount),
                    },
                    {
                      label: t("overview.conversion.openPipeline"),
                      value: formatNumber(data!.openPipelineCount),
                    },
                    {
                      label: t("overview.conversion.weightedValue"),
                      value: formatVndCurrency(data!.weightedPipelineValue),
                    },
                    {
                      label: t("overview.conversion.wonLost"),
                      value: t("overview.kpi.wonCount", {
                        won: formatNumber(data!.wonOpportunityCount),
                        lost: formatNumber(data!.lostOpportunityCount),
                      }),
                    },
                  ]}
                />
              </SectionCard>
            </div>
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
