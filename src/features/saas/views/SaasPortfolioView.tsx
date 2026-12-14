"use client";

import {
  CHART_OTHER_COLOR,
  CHART_PALETTE,
  PNL_SEMANTIC_COLORS,
} from "@/shared/config/chart-palette";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  BarChart3,
  Building2,
  ChartColumnIncreasing,
  Cloud,
  Coins,
  Layers,
  Percent,
  PieChart,
  Users,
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
import { LegendDonutCard, type LegendRow } from "@/features/project-base";
import {
  AppSearchInput,
  ComboChart,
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
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import { SaasCustomerStatusPanel } from "../components/SaasCustomerStatusPanel";
import { mapSaasProductStatus, SaasProductCard } from "../components/SaasProductCard";
import { SaasPortfolioSkeleton } from "../components/skeletons/SaasPortfolioSkeleton";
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

const normalizeSearch = (raw: string): string =>
  raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();

const buildDonutRows = (
  entries: readonly { label: string; value: number; sharePercent: number }[],
  otherLabel: string,
  formatVal: (value: number) => string,
): LegendRow[] => {
  const positive = [...entries].filter((e) => e.value > 0).sort((a, b) => b.value - a.value);
  if (positive.length === 0) return [];

  const TOP_LIMIT = 18;
  const hasRest = positive.length > TOP_LIMIT;
  const top = positive.slice(0, TOP_LIMIT);
  const rest = positive.slice(TOP_LIMIT);

  return [
    ...top.map((item, index) => ({
      label: item.label,
      value: item.value,
      color: CHART_PALETTE[index % CHART_PALETTE.length],
      text: `${formatVal(item.value)} (${formatDecimal(item.sharePercent)}%)`,
    })),
    ...(hasRest
      ? [
          {
            label: otherLabel,
            value: rest.reduce((s, e) => s + e.value, 0),
            color: CHART_OTHER_COLOR,
            text: `${formatVal(rest.reduce((s, e) => s + e.value, 0))} (${formatDecimal(
              rest.reduce((s, e) => s + e.sharePercent, 0),
            )}%)`,
          },
        ]
      : []),
  ];
};

/**
 * 3.1 SaaS Portfolio — đồng bộ cấu trúc 3 tầng với Dự Án & CĐS (chốt họp BOD 10/12/2026):
 * 1. Tổng Quan: 3 biểu đồ Donut ngang hàng (Cơ Cấu Doanh Thu SaaS · Cơ Cấu Khách Hàng · Tình Trạng Khách Hàng SaaS)
 * 2. Hiệu Quả Tài Chính (P&L): P&L gộp chung các system SaaS
 * 3. Danh Sách Sản Phẩm SaaS: lưới 3 cột với icon riêng cho từng sản phẩm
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

  const revenueRows = useMemo(
    () =>
      buildDonutRows(
        allProducts.map((p) => ({
          label: p.name,
          value: p.revenue ?? 0,
          sharePercent: p.revenueSharePercent ?? 0,
        })),
        t("other"),
        (v) => formatVndCurrency(v),
      ),
    [allProducts, t],
  );

  const customerRows = useMemo(
    () =>
      buildDonutRows(
        allProducts.map((p) => ({
          label: p.name,
          value: p.customers ?? 0,
          sharePercent: p.customerSharePercent ?? 0,
        })),
        t("other"),
        (v) => formatNumber(v),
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
  const hasMonthlyRevenue = monthlyRevenueBillion.some((v) => v !== null && v > 0);
  const emptyMonthlySeries = useMemo(
    () => monthlyLabels.map(() => null as number | null),
    [monthlyLabels],
  );

  const summary = data?.summary;
  const customerStatus = data?.customerStatus;

  const pnlRows = [
    {
      icon: ChartColumnIncreasing,
      label: t("pnl.revenue"),
      value: formatVndCurrency(summary?.totalRevenue ?? 0),
    },
    {
      icon: Wallet,
      label: t("pnl.mrr"),
      value: formatVndCurrency(summary?.mrr ?? 0),
    },
    {
      icon: BarChart3,
      label: t("pnl.arr"),
      value: formatVndCurrency(summary?.arr ?? 0),
    },
    {
      icon: Coins,
      label: t("pnl.cost"),
      value: "—",
    },
    {
      icon: Percent,
      label: t("pnl.grossProfit"),
      value: "—",
    },
  ];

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
      {portfolioQuery.isLoading && <SaasPortfolioSkeleton />}

      {!portfolioQuery.isLoading && Boolean(portfolioQuery.error) && (
        <ErrorState error={portfolioQuery.error} onRetry={() => void portfolioQuery.refetch()} />
      )}

      {!portfolioQuery.isLoading && !portfolioQuery.error && Boolean(data) && (
        <div
          className={cn(
            "space-y-7 transition-opacity duration-200",
            portfolioQuery.isPlaceholderData && "opacity-65",
          )}
        >
          {/* Tầng 1: Tổng Quan — 3 biểu đồ Donut ngang hàng */}
          <OverviewGroup title={t("sections.overview")} icon={Cloud} tier="primary">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              <LegendDonutCard
                title={t("chart.productMixTitle")}
                titleIcon={PieChart}
                ariaLabel={t("chart.productMixTitle")}
                rows={revenueRows}
                center={
                  <>
                    <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                      {formatVndCurrency(summary?.totalRevenue ?? 0)}
                    </span>
                    <span className="text-muted-foreground text-xs">{t("chart.revenueLabel")}</span>
                  </>
                }
              />

              <LegendDonutCard
                title={t("chart.customerMixTitle")}
                titleIcon={Users}
                ariaLabel={t("chart.customerMixTitle")}
                rows={customerRows}
                center={
                  <>
                    <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                      {formatNumber(summary?.totalCustomers ?? 0)}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {t("chart.customerLabel")}
                    </span>
                  </>
                }
              />

              <SaasCustomerStatusPanel
                className="md:col-span-2 xl:col-span-1"
                status={customerStatus}
              />
            </div>
          </OverviewGroup>

          {/* Tầng 2: Hiệu Quả Tài Chính (P&L) gộp chung toàn bộ các system SaaS */}
          <OverviewGroup title={t("sections.pnl")} icon={Coins} tier="primary">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <SectionCard
                className="lg:col-span-5 xl:col-span-4"
                title={t("pnl.summaryTitle")}
                titleIcon={Coins}
              >
                <div className="space-y-2.5">
                  {pnlRows.map((row) => (
                    <div
                      key={row.label}
                      className="bg-muted/60 flex items-center gap-3 rounded-xl px-3 py-2.5"
                    >
                      <row.icon aria-hidden className="text-primary size-4 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-muted-foreground text-xs leading-snug">{row.label}</p>
                        <p className="text-foreground text-base font-bold tabular-nums">
                          {row.value}
                        </p>
                      </div>
                    </div>
                  ))}
                  <p className="text-muted-foreground pt-1 text-xs">{t("pnl.noCostSource")}</p>
                </div>
              </SectionCard>

              <SectionCard
                className="lg:col-span-7 xl:col-span-8"
                title={t("pnl.chartTitle")}
                titleIcon={ChartColumnIncreasing}
              >
                {!hasMonthlyRevenue ? (
                  <p className="text-muted-foreground py-10 text-center text-sm">
                    {t("pnl.noData")}
                  </p>
                ) : (
                  <ComboChart
                    xAxis="month"
                    yAxis="billionVnd"
                    ariaLabel={t("pnl.chartTitle")}
                    labels={monthlyLabels}
                    height={224}
                    bars={[
                      {
                        label: t("pnl.revenue"),
                        color: PNL_SEMANTIC_COLORS.revenue,
                        values: monthlyRevenueBillion,
                      },
                      {
                        label: t("pnl.cost"),
                        color: PNL_SEMANTIC_COLORS.cost,
                        values: emptyMonthlySeries,
                      },
                    ]}
                    lines={[
                      {
                        label: t("pnl.profit"),
                        color: PNL_SEMANTIC_COLORS.profit,
                        values: emptyMonthlySeries,
                      },
                    ]}
                  />
                )}
                <div className="mt-2 overflow-x-auto">
                  <p className="text-muted-foreground mx-auto flex w-fit flex-nowrap justify-center gap-x-5 text-[11px] whitespace-nowrap">
                    {(
                      [
                        ["revenue", PNL_SEMANTIC_COLORS.revenue],
                        ["cost", PNL_SEMANTIC_COLORS.cost],
                        ["profit", PNL_SEMANTIC_COLORS.profit],
                      ] as const
                    ).map(([key, color]) => (
                      <span key={key} className="inline-flex shrink-0 items-center gap-1.5">
                        <span className="size-2.5 rounded-xs" style={{ backgroundColor: color }} />
                        {t(`pnl.${key}`)}
                      </span>
                    ))}
                  </p>
                </div>
              </SectionCard>
            </div>
          </OverviewGroup>

          {/* Tầng 3: Danh Sách Sản Phẩm SaaS */}
          <OverviewGroup title={t("sections.productList")} icon={Layers} tier="primary">
            <div className="space-y-4">
              <div className="border-border bg-card flex flex-wrap items-start justify-between gap-x-4 gap-y-2.5 rounded-2xl border p-3">
                {/* Cột trái: tab + search cùng chiều ngang (w-fit theo TabsList). */}
                <div className="flex w-fit max-w-full flex-col gap-2.5">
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
                  <AppSearchInput
                    value={q}
                    placeholder={t("searchPlaceholder")}
                    onDebouncedValueChange={(value) => void setQ(value || null)}
                    className="w-full min-w-0 sm:w-full"
                  />
                </div>

                <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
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
              </div>

              {filteredProducts.length === 0 ? (
                <EmptyState title={t("empty.title")} description={t("empty.description")} />
              ) : (
                <div
                  aria-label={t("list.label")}
                  className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
                >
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
