"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  BarChart3,
  Building2,
  CalendarClock,
  CircleDollarSign,
  Cloud,
  Layers,
  PieChart,
  TrendingUp,
  UserPlus,
  Users,
  UserX,
  Wallet,
} from "lucide-react";
import { parseAsString, parseAsStringLiteral, useQueryState } from "nuqs";
import { useTranslations } from "next-intl";
import {
  clampMonth,
  DashboardPeriodFilter,
  getBusinessTodayParts,
  MONTH_YEAR_PERIOD_VALUES,
  useDashboardSearchParams,
} from "@/features/dashboard";
import {
  AppSearchInput,
  DataCardSkeleton,
  DonutChart,
  EmptyState,
  ErrorState,
  FilterPillSelect,
  OverviewGroup,
  Page,
  SectionCard,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatDecimal, formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import { SaasDonutLegend, type SaasDonutLegendItem } from "../components/SaasDonutLegend";
import { SaasKpiCard } from "../components/SaasKpiCard";
import { mapSaasProductStatus, SaasProductCard } from "../components/SaasProductCard";
import { SaasRevenueGrowthCard } from "../components/SaasRevenueGrowthCard";
import { saasQueries } from "../queries/saas.queries";

const BILLION = 1_000_000_000;
const UNGROUPED_KEY = "__ungrouped__";
const STATUS_FILTERS = ["all", "active", "deploying", "developing"] as const;
type StatusFilter = (typeof STATUS_FILTERS)[number];

const CUSTOMER_TIERS = ["all", "key", "growing"] as const;
type CustomerTier = (typeof CUSTOMER_TIERS)[number];

const isStatusFilter = (value: string): value is StatusFilter =>
  (STATUS_FILTERS as readonly string[]).includes(value);

const isCustomerTier = (value: string): value is CustomerTier =>
  (CUSTOMER_TIERS as readonly string[]).includes(value);

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--primary)",
  "var(--success)",
  "var(--warning)",
] as const;

const normalizeSearch = (raw: string): string =>
  raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();

const buildDonutSegments = (
  entries: readonly { label: string; value: number; sharePercent: number }[],
  otherLabel: string,
): SaasDonutLegendItem[] => {
  const positive = [...entries].filter((e) => e.value > 0).sort((a, b) => b.value - a.value);
  if (positive.length === 0) return [];

  const sliced =
    positive.length > 8
      ? [
          ...positive.slice(0, 8),
          {
            label: otherLabel,
            value: positive.slice(8).reduce((s, e) => s + e.value, 0),
            sharePercent:
              Math.round(positive.slice(8).reduce((s, e) => s + e.sharePercent, 0) * 10) / 10,
          },
        ]
      : positive;

  return sliced.map((item, index) => ({
    label: item.label,
    value: item.value,
    color: CHART_COLORS[index % CHART_COLORS.length],
    displayValue: `${formatDecimal(item.sharePercent)}%`,
  }));
};

/**
 * 3.1 SaaS Portfolio – Tổng quan danh mục sản phẩm SaaS (`GET /api/v1/saas/portfolio`):
 * - Bộ lọc Tháng – Năm thống nhất (`periodType=Month|Year`)
 * - 3 Section: Tổng quan danh mục · Tăng trưởng & Phân nhóm KH · Danh sách sản phẩm (lọc client-side).
 */
export const SaasPortfolioView = () => {
  const router = useRouter();
  const t = useTranslations("saas");

  const {
    params: periodParams,
    setParams: setPeriodParams,
    setPeriod,
    goToCurrent,
    stepPeriod,
    canStepNext,
  } = useDashboardSearchParams({
    allowedPeriods: MONTH_YEAR_PERIOD_VALUES,
    defaultPeriod: "year",
  });

  const [status, setStatus] = useQueryState(
    "status",
    parseAsStringLiteral(STATUS_FILTERS)
      .withDefault("all")
      .withOptions({ history: "replace", clearOnDefault: true }),
  );
  const [group, setGroup] = useQueryState(
    "group",
    parseAsString.withDefault("all").withOptions({ history: "replace", clearOnDefault: true }),
  );
  const [tier, setTier] = useQueryState(
    "tier",
    parseAsStringLiteral(CUSTOMER_TIERS)
      .withDefault("all")
      .withOptions({ history: "replace", clearOnDefault: true }),
  );
  const [q, setQ] = useQueryState(
    "q",
    parseAsString.withDefault("").withOptions({ history: "replace", clearOnDefault: true }),
  );

  const activeMonth = clampMonth(periodParams.month ?? getBusinessTodayParts().month);

  const portfolioQuery = useQuery(
    saasQueries.portfolio({
      periodType: periodParams.period === "month" ? "Month" : "Year",
      year: periodParams.year,
      ...(periodParams.period === "month" ? { month: activeMonth } : {}),
    }),
  );

  const data = portfolioQuery.data;
  const allProducts = useMemo(() => data?.products ?? [], [data?.products]);

  const handleStatusChange = (value: string) => {
    if (isStatusFilter(value)) void setStatus(value);
  };

  const handleTierChange = (value: string) => {
    if (isCustomerTier(value)) void setTier(value);
  };

  const groupOptions = useMemo(() => {
    const namedGroups = Array.from(
      new Set(allProducts.map((item) => item.group).filter((g): g is string => Boolean(g))),
    ).sort((a, b) => a.localeCompare(b, "vi"));
    const hasUngrouped = allProducts.some((item) => !item.group);

    return [
      { value: "all", label: t("allGroups") },
      ...namedGroups.map((item) => ({ value: item, label: item })),
      ...(hasUngrouped ? [{ value: UNGROUPED_KEY, label: t("ungrouped") }] : []),
    ];
  }, [allProducts, t]);

  const normalizedQuery = normalizeSearch(q.trim());
  const filteredProducts = useMemo(
    () =>
      allProducts.filter((item) => {
        if (status !== "all" && mapSaasProductStatus(item.status) !== status) return false;
        if (group !== "all") {
          if (group === UNGROUPED_KEY ? Boolean(item.group) : item.group !== group) return false;
        }
        const custCount = item.customers ?? 0;
        if (tier === "key" && custCount < 20) return false;
        if (tier === "growing" && custCount >= 20) return false;
        if (normalizedQuery) {
          const hay = normalizeSearch(`${item.name} ${item.code} ${item.description ?? ""}`);
          if (!hay.includes(normalizedQuery)) return false;
        }
        return true;
      }),
    [allProducts, group, normalizedQuery, status, tier],
  );

  const revenueSegments = useMemo(
    () =>
      buildDonutSegments(
        allProducts.map((p) => ({
          label: p.name,
          value: p.revenue ?? 0,
          sharePercent: p.revenueSharePercent ?? 0,
        })),
        t("other"),
      ),
    [allProducts, t],
  );

  const customerSegments = useMemo(
    () =>
      buildDonutSegments(
        allProducts.map((p) => ({
          label: p.name,
          value: p.customers ?? 0,
          sharePercent: p.customerSharePercent ?? 0,
        })),
        t("other"),
      ),
    [allProducts, t],
  );

  const monthlyLabels = useMemo(
    () =>
      (data?.monthlyTrend ?? []).length > 0
        ? data!.monthlyTrend.map((point) => `T${point.month}`)
        : Array.from({ length: 12 }, (_, idx) => `T${idx + 1}`),
    [data],
  );

  const monthlyRevenueBillion = useMemo(
    () =>
      (data?.monthlyTrend ?? []).map((point) =>
        point.revenue !== null ? Math.round((point.revenue / BILLION) * 1000) / 1000 : null,
      ),
    [data],
  );

  const monthlyGrowthPercent = useMemo(
    () => (data?.monthlyTrend ?? []).map((point) => point.growthPercent),
    [data],
  );

  const summary = data?.summary;
  const customerStatus = data?.customerStatus;

  return (
    <Page
      title={t("title")}
      titleIcon={Cloud}
      actions={
        <DashboardPeriodFilter
          variant="pill"
          hideLabel
          modes={MONTH_YEAR_PERIOD_VALUES}
          params={periodParams}
          canStepNext={canStepNext}
          onPeriodChange={setPeriod}
          onStep={stepPeriod}
          onSelectMonth={(year, month) => void setPeriodParams({ year, month })}
          onSelectQuarter={(year, quarter) => void setPeriodParams({ year, quarter })}
          onSelectYear={(year) => void setPeriodParams({ year })}
          onGoCurrent={goToCurrent}
        />
      }
    >
      {portfolioQuery.isLoading && <DataCardSkeleton count={6} columns={2} />}

      {!portfolioQuery.isLoading && Boolean(portfolioQuery.error) && (
        <ErrorState error={portfolioQuery.error} onRetry={() => void portfolioQuery.refetch()} />
      )}

      {!portfolioQuery.isLoading && !portfolioQuery.error && Boolean(data) && (
        <div className="space-y-7">
          {/* Section 1: Tổng quan danh mục SaaS */}
          <OverviewGroup title={t("sections.overview")} icon={Cloud} tier="primary">
            <div className="space-y-5">
              <div
                aria-label={t("kpi.label")}
                className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5"
              >
                <SaasKpiCard
                  label={t("kpi.products")}
                  value={formatNumber(summary?.totalProducts ?? 0)}
                  icon={<Layers aria-hidden />}
                  iconTone="primary"
                />
                <SaasKpiCard
                  label={t("kpi.customers")}
                  value={formatNumber(summary?.totalCustomers ?? 0)}
                  icon={<Users aria-hidden />}
                  iconTone="info"
                />
                <SaasKpiCard
                  label={t("kpi.revenue")}
                  value={formatVndCurrency(summary?.totalRevenue ?? 0)}
                  icon={<CircleDollarSign aria-hidden />}
                  iconTone="success"
                />
                <SaasKpiCard
                  label={t("kpi.mrr")}
                  value={formatVndCurrency(summary?.mrr ?? 0)}
                  icon={<Wallet aria-hidden />}
                  iconTone="primary"
                />
                <div className="col-span-2 md:col-span-1">
                  <SaasKpiCard
                    label={t("kpi.arr")}
                    value={formatVndCurrency(summary?.arr ?? 0)}
                    icon={<BarChart3 aria-hidden />}
                    iconTone="warning"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <SectionCard title={t("chart.productMixTitle")} titleIcon={PieChart} stretch>
                  <div className="@container my-auto">
                    <div className="flex flex-col items-center justify-center gap-4 @min-[23rem]:flex-row @min-[23rem]:gap-6">
                      <div className="w-36 shrink-0 @min-[23rem]:w-2/5 @min-[23rem]:max-w-44 @min-[23rem]:min-w-28 @min-[23rem]:shrink">
                        <DonutChart
                          fluid
                          segments={revenueSegments}
                          size={170}
                          thickness={32}
                          showPercent
                          ariaLabel={t("chart.productMixTitle")}
                          center={
                            <>
                              <span className="text-foreground text-base font-extrabold tracking-tight tabular-nums">
                                {formatVndCurrency(summary?.totalRevenue ?? 0)}
                              </span>
                              <span className="text-muted-foreground text-xs">
                                {t("chart.revenueLabel")}
                              </span>
                            </>
                          }
                        />
                      </div>
                      <div className="min-w-0">
                        {revenueSegments.length > 0 ? (
                          <SaasDonutLegend segments={revenueSegments} />
                        ) : (
                          <p className="text-muted-foreground text-xs">{t("noData")}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </SectionCard>

                <SectionCard title={t("chart.customerMixTitle")} titleIcon={Users} stretch>
                  <div className="@container my-auto">
                    <div className="flex flex-col items-center justify-center gap-4 @min-[23rem]:flex-row @min-[23rem]:gap-6">
                      <div className="w-36 shrink-0 @min-[23rem]:w-2/5 @min-[23rem]:max-w-44 @min-[23rem]:min-w-28 @min-[23rem]:shrink">
                        <DonutChart
                          fluid
                          segments={customerSegments}
                          size={170}
                          thickness={32}
                          showPercent
                          ariaLabel={t("chart.customerMixTitle")}
                          center={
                            <>
                              <span className="text-foreground text-base font-extrabold tracking-tight tabular-nums">
                                {formatNumber(summary?.totalCustomers ?? 0)}
                              </span>
                              <span className="text-muted-foreground text-xs">
                                {t("chart.customerLabel")}
                              </span>
                            </>
                          }
                        />
                      </div>
                      <div className="min-w-0">
                        {customerSegments.length > 0 ? (
                          <SaasDonutLegend segments={customerSegments} />
                        ) : (
                          <p className="text-muted-foreground text-xs">{t("noData")}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </SectionCard>
              </div>
            </div>
          </OverviewGroup>

          {/* Section 2: Tăng trưởng doanh thu & Phân nhóm khách hàng */}
          <OverviewGroup title={t("sections.growthAndCustomers")} icon={TrendingUp} tier="primary">
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
              <SaasRevenueGrowthCard
                labels={monthlyLabels}
                revenueValues={monthlyRevenueBillion}
                growthValues={monthlyGrowthPercent}
                className="xl:col-span-7"
              />

              <SectionCard
                title={t("customerStatus.title")}
                titleIcon={Users}
                stretch
                className="xl:col-span-5"
              >
                <dl className="my-auto grid grid-cols-2 gap-3">
                  <div className="bg-muted/50 flex flex-col justify-between rounded-xl p-3.5">
                    <dt className="text-muted-foreground inline-flex items-center gap-2 text-xs font-medium">
                      <Users className="text-success size-4 shrink-0" aria-hidden />
                      {t("customerStatus.active")}
                    </dt>
                    <dd className="text-foreground mt-3 text-2xl leading-tight font-bold tabular-nums">
                      {formatNumber(customerStatus?.active ?? 0)}
                    </dd>
                  </div>

                  <div className="bg-muted/50 flex flex-col justify-between rounded-xl p-3.5">
                    <dt className="text-muted-foreground inline-flex items-center gap-2 text-xs font-medium">
                      <UserPlus className="text-primary size-4 shrink-0" aria-hidden />
                      {t("customerStatus.new")}
                    </dt>
                    <dd className="text-success mt-3 text-2xl leading-tight font-bold tabular-nums">
                      +{formatNumber(customerStatus?.newCustomers ?? 0)}
                    </dd>
                  </div>

                  <div className="bg-muted/50 flex flex-col justify-between rounded-xl p-3.5">
                    <dt className="text-muted-foreground inline-flex items-center gap-2 text-xs font-medium">
                      <CalendarClock className="text-warning size-4 shrink-0" aria-hidden />
                      {t("customerStatus.renewal")}
                    </dt>
                    <dd className="text-foreground mt-3 text-2xl leading-tight font-bold tabular-nums">
                      {formatNumber(customerStatus?.renewalDue ?? 0)}
                    </dd>
                  </div>

                  <div className="bg-muted/50 flex flex-col justify-between rounded-xl p-3.5">
                    <dt className="text-muted-foreground inline-flex items-center gap-2 text-xs font-medium">
                      <UserX className="text-destructive size-4 shrink-0" aria-hidden />
                      {t("customerStatus.churned")}
                    </dt>
                    <dd className="text-foreground mt-3 text-2xl leading-tight font-bold tabular-nums">
                      {formatNumber(customerStatus?.churned ?? 0)}
                    </dd>
                  </div>
                </dl>
              </SectionCard>
            </div>
          </OverviewGroup>

          {/* Section 3: Danh sách sản phẩm SaaS */}
          <OverviewGroup title={t("sections.productList")} icon={Layers} tier="primary">
            <div className="space-y-4">
              <div className="border-border bg-card flex flex-wrap items-center gap-x-4 gap-y-2.5 rounded-2xl border p-3">
                <div className="max-w-full overflow-x-auto">
                  <Tabs value={status} onValueChange={handleStatusChange}>
                    <TabsList className="w-max">
                      {STATUS_FILTERS.map((value) => (
                        <TabsTrigger key={value} value={value} className="px-3 whitespace-nowrap">
                          {t(`status.${value}`)}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <FilterPillSelect
                    compact
                    icon={Building2}
                    label={t("groupFilter")}
                    value={group}
                    onChange={(value) => void setGroup(value === "all" ? null : value)}
                    options={groupOptions}
                  />
                  <FilterPillSelect
                    compact
                    icon={Users}
                    label={t("tierFilter")}
                    value={tier}
                    onChange={handleTierChange}
                    options={CUSTOMER_TIERS.map((value) => ({
                      value,
                      label: t(`tier.${value}`),
                    }))}
                  />
                </div>

                <AppSearchInput
                  value={q}
                  placeholder={t("searchPlaceholder")}
                  onDebouncedValueChange={(value) => void setQ(value || null)}
                  className="w-full sm:ml-auto sm:w-64"
                />
              </div>

              {filteredProducts.length === 0 ? (
                <EmptyState title={t("empty.title")} description={t("empty.description")} />
              ) : (
                <div aria-label={t("list.label")} className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  {filteredProducts.map((product) => (
                    <SaasProductCard
                      key={product.id}
                      product={product}
                      onOpen={(item) => {
                        router.push(PATHS.SAAS.DETAIL(item.id));
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </OverviewGroup>
        </div>
      )}
    </Page>
  );
};
