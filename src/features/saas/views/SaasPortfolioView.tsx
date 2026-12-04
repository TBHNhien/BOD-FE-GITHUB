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
import { productQueries, type ProductAnalyticsItem } from "@/features/products";
import { usePermissions } from "@/shared/auth/use-permissions";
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
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import { SaasDonutLegend, type SaasDonutLegendItem } from "../components/SaasDonutLegend";
import { SaasKpiCard } from "../components/SaasKpiCard";
import { SaasProductCard } from "../components/SaasProductCard";
import { SaasRevenueGrowthCard } from "../components/SaasRevenueGrowthCard";
import { saasQueries } from "../queries/saas.queries";
import type { SaasProductItem, SaasProductStatus } from "../saas.mock";

const BILLION = 1_000_000_000;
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

const MONTH_LABELS = Array.from({ length: 12 }, (_, index) => `T${index + 1}`);

const mapBeProductStatus = (raw: string): SaasProductStatus => {
  const upper = raw.toUpperCase();
  if (upper.includes("DEV") || upper.includes("DRAFT") || upper.includes("PLAN")) {
    return "developing";
  }
  if (upper.includes("DEPLOY") || upper.includes("BETA") || upper.includes("PILOT")) {
    return "deploying";
  }
  return "active";
};

/**
 * Sản phẩm BE: các trường BE có (tên, mô tả, nhóm, giá, doanh thu HĐ, tăng trưởng) lấy đúng số BE, kể cả rỗng/0.
 * `template` chỉ lấp các chỉ số BE chưa có API (khách hàng, MRR/ARR, roadmap…) — thẻ sản phẩm vẫn gắn mock.
 */
const mapBeAnalyticsItemToSaas = (
  item: ProductAnalyticsItem,
  template: SaasProductItem,
): SaasProductItem => {
  const revenueBillion = Math.round((item.contractRevenue / BILLION) * 100) / 100;
  return {
    ...template,
    id: String(item.id),
    code: item.code,
    name: item.name,
    description: item.description ?? "",
    group: item.industries[0]?.name ?? "—",
    status: mapBeProductStatus(item.status),
    pricingModel: item.pricingModel ?? "—",
    revenueBillion,
    revenueGrowthPercent: item.revenueGrowthPercent ?? 0,
    isRealProduct: true,
  };
};

/**
 * 3.1 SaaS Portfolio – Tổng quan danh mục sản phẩm SaaS:
 * - Bộ lọc Tháng – Năm thống nhất (bỏ so sánh năm)
 * - Nối dữ liệu thật từ `GET /api/products/analytics` khi tài khoản có quyền `Product.ReadAll`, fallback mẫu có `data-mock`
 * - Phân tách 3 Section rõ ràng: Tổng quan danh mục · Tăng trưởng & Phân nhóm KH · Danh sách sản phẩm.
 */
export const SaasPortfolioView = () => {
  const router = useRouter();
  const t = useTranslations("saas");
  const { can } = usePermissions();
  const canReadAll = can("Product.ReadAll");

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

  const analyticsQuery = useQuery({
    ...productQueries.analytics({
      periodType: periodParams.period === "month" ? "Month" : "Year",
      year: periodParams.year,
      ...(periodParams.period === "month" ? { month: activeMonth } : {}),
    }),
    enabled: canReadAll,
  });

  const mockQuery = useQuery(saasQueries.mock());
  const data = mockQuery.data;

  const periodScale = periodParams.period === "month" ? 1 / 12 : 1;

  // BE đã trả danh sách (kể cả rỗng) → chỉ dùng sản phẩm BE; chỉ khi không có quyền/không gọi được mới dùng mẫu.
  const beLoaded = canReadAll && analyticsQuery.isSuccess;

  const allProducts: readonly SaasProductItem[] = useMemo(() => {
    const mockProducts = data?.products ?? [];
    if (!beLoaded) return mockProducts;
    const beItems = analyticsQuery.data?.products ?? [];
    if (beItems.length === 0 || mockProducts.length === 0) return [];

    const mapped = beItems.map((beItem, idx) =>
      mapBeAnalyticsItemToSaas(beItem, mockProducts[idx % mockProducts.length]),
    );
    const totalRev = mapped.reduce((s, p) => s + p.revenueBillion, 0);
    const totalCust = mapped.reduce((s, p) => s + p.customers, 0);
    return mapped.map((p) => ({
      ...p,
      revenueSharePercent: totalRev > 0 ? Math.round((p.revenueBillion / totalRev) * 100) : 0,
      customerSharePercent: totalCust > 0 ? Math.round((p.customers / totalCust) * 100) : 0,
    }));
  }, [beLoaded, data?.products, analyticsQuery.data?.products]);

  const hasRealProducts = beLoaded;

  const handleStatusChange = (value: string) => {
    if (isStatusFilter(value)) void setStatus(value);
  };

  const handleTierChange = (value: string) => {
    if (isCustomerTier(value)) void setTier(value);
  };

  const groupOptions = [
    { value: "all", label: t("allGroups") },
    ...Array.from(new Set(allProducts.map((item) => item.group))).map((item) => ({
      value: item,
      label: item,
    })),
  ];

  const normalizedQuery = q.trim().toLowerCase();
  const filteredProducts = allProducts.filter((item) => {
    if (status !== "all" && item.status !== status) return false;
    if (group !== "all" && item.group !== group) return false;
    if (tier === "key" && item.customers < 20) return false;
    if (tier === "growing" && item.customers >= 20) return false;
    if (
      normalizedQuery &&
      !item.name.toLowerCase().includes(normalizedQuery) &&
      !item.description.toLowerCase().includes(normalizedQuery) &&
      !item.code.toLowerCase().includes(normalizedQuery)
    ) {
      return false;
    }
    return true;
  });

  const revenueSegments: SaasDonutLegendItem[] = allProducts
    .filter((item) => item.revenueSharePercent > 0)
    .slice(0, 8)
    .map((item, index) => ({
      label: item.name,
      value: item.revenueSharePercent,
      color: CHART_COLORS[index % CHART_COLORS.length],
      displayValue: `${formatNumber(item.revenueSharePercent)}%`,
    }));

  const customerSegments: SaasDonutLegendItem[] = allProducts.slice(0, 8).map((item, index) => ({
    label: item.name,
    value: item.customerSharePercent,
    color: CHART_COLORS[index % CHART_COLORS.length],
    displayValue: `${formatNumber(item.customerSharePercent)}%`,
  }));

  const totalProductsCount = hasRealProducts
    ? (analyticsQuery.data?.summary.totalProducts ?? 0)
    : (data?.summary.totalProducts ?? 0);

  const rawTotalRevBillion = hasRealProducts
    ? allProducts.reduce((s, p) => s + p.revenueBillion, 0)
    : (data?.summary.totalRevenueBillion ?? 0);

  const totalRevenue = Math.round(rawTotalRevBillion * periodScale * 100) / 100;
  const totalCustomers = hasRealProducts
    ? allProducts.reduce((s, p) => s + p.customers, 0)
    : (data?.summary.totalCustomers ?? 0);
  const totalMrr = Math.round(((rawTotalRevBillion * 1000) / 12) * 10) / 10;
  const totalArr = Math.round(rawTotalRevBillion * 100) / 100;

  const isLoading = mockQuery.isLoading || (canReadAll && analyticsQuery.isLoading);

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
      {isLoading && <DataCardSkeleton count={6} columns={2} />}

      {!isLoading && Boolean(mockQuery.error) && (
        <ErrorState error={mockQuery.error} onRetry={() => void mockQuery.refetch()} />
      )}

      {!isLoading && !mockQuery.error && Boolean(data) && (
        <div className="space-y-7">
          {/* Section 1: Tổng quan danh mục SaaS */}
          <OverviewGroup title={t("sections.overview")} icon={Cloud} tier="primary">
            <div className="space-y-5">
              <div
                aria-label={t("kpi.label")}
                className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5"
              >
                <SaasKpiCard
                  mock={!hasRealProducts}
                  label={t("kpi.products")}
                  value={formatNumber(totalProductsCount)}
                  icon={<Layers aria-hidden />}
                  iconTone="primary"
                />
                <SaasKpiCard
                  mock
                  label={t("kpi.customers")}
                  value={formatNumber(totalCustomers)}
                  icon={<Users aria-hidden />}
                  iconTone="info"
                />
                <SaasKpiCard
                  mock={!hasRealProducts}
                  label={t("kpi.revenue")}
                  value={t("kpi.billionValue", { value: formatDecimal(totalRevenue) })}
                  icon={<CircleDollarSign aria-hidden />}
                  iconTone="success"
                />
                <SaasKpiCard
                  mock
                  label={t("kpi.mrr")}
                  value={t("kpi.millionValue", { value: formatDecimal(totalMrr) })}
                  icon={<Wallet aria-hidden />}
                  iconTone="primary"
                />
                <div className="col-span-2 md:col-span-1">
                  <SaasKpiCard
                    mock
                    label={t("kpi.arr")}
                    value={t("kpi.billionValue", { value: formatDecimal(totalArr) })}
                    icon={<BarChart3 aria-hidden />}
                    iconTone="warning"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <SectionCard
                  title={t("chart.productMixTitle")}
                  titleIcon={PieChart}
                  mock={!hasRealProducts}
                  stretch
                >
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
                                {t("kpi.billionValue", { value: formatDecimal(totalRevenue) })}
                              </span>
                              <span className="text-muted-foreground text-xs">
                                {t("chart.revenueLabel")}
                              </span>
                            </>
                          }
                        />
                      </div>
                      <div className="min-w-0">
                        <SaasDonutLegend segments={revenueSegments} />
                      </div>
                    </div>
                  </div>
                </SectionCard>

                <SectionCard title={t("chart.customerMixTitle")} titleIcon={Users} mock stretch>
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
                                {formatNumber(totalCustomers)}
                              </span>
                              <span className="text-muted-foreground text-xs">
                                {t("chart.customerLabel")}
                              </span>
                            </>
                          }
                        />
                      </div>
                      <div className="min-w-0">
                        <SaasDonutLegend segments={customerSegments} />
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
                labels={MONTH_LABELS}
                revenueValues={data!.monthlyRevenueBillion}
                growthValues={data!.monthlyGrowthPercent}
                className="xl:col-span-7"
              />

              <SectionCard
                title={t("customerStatus.title")}
                titleIcon={Users}
                mock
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
                      {formatNumber(data!.customerStatus.active)}
                    </dd>
                  </div>

                  <div className="bg-muted/50 flex flex-col justify-between rounded-xl p-3.5">
                    <dt className="text-muted-foreground inline-flex items-center gap-2 text-xs font-medium">
                      <UserPlus className="text-primary size-4 shrink-0" aria-hidden />
                      {t("customerStatus.new")}
                    </dt>
                    <dd className="text-success mt-3 text-2xl leading-tight font-bold tabular-nums">
                      +{formatNumber(data!.customerStatus.newCustomers)}
                    </dd>
                  </div>

                  <div className="bg-muted/50 flex flex-col justify-between rounded-xl p-3.5">
                    <dt className="text-muted-foreground inline-flex items-center gap-2 text-xs font-medium">
                      <CalendarClock className="text-warning size-4 shrink-0" aria-hidden />
                      {t("customerStatus.renewal")}
                    </dt>
                    <dd className="text-foreground mt-3 text-2xl leading-tight font-bold tabular-nums">
                      {formatNumber(data!.customerStatus.renewalDue)}
                    </dd>
                  </div>

                  <div className="bg-muted/50 flex flex-col justify-between rounded-xl p-3.5">
                    <dt className="text-muted-foreground inline-flex items-center gap-2 text-xs font-medium">
                      <UserX className="text-destructive size-4 shrink-0" aria-hidden />
                      {t("customerStatus.churned")}
                    </dt>
                    <dd className="text-foreground mt-3 text-2xl leading-tight font-bold tabular-nums">
                      {formatNumber(data!.customerStatus.churned)}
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
                      scaleFactor={periodScale}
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
