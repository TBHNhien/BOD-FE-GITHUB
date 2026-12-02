"use client";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  BarChart3,
  Building2,
  Calendar,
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
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppSearchInput,
  DataCardSkeleton,
  DonutChart,
  EmptyState,
  ErrorState,
  FilterPillSelect,
  Page,
  SectionCard,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import { SaasDonutLegend } from "../components/SaasDonutLegend";
import type { SaasDonutLegendItem } from "../components/SaasDonutLegend";
import { SaasKpiCard } from "../components/SaasKpiCard";
import { SaasProductCard } from "../components/SaasProductCard";
import { SaasRevenueGrowthCard } from "../components/SaasRevenueGrowthCard";
import { saasQueries } from "../queries/saas.queries";

const STATUS_FILTERS = ["all", "active", "deploying", "developing"] as const;
type StatusFilter = (typeof STATUS_FILTERS)[number];

const YEAR_OPTIONS = ["2026", "2025"] as const;
type YearOption = (typeof YEAR_OPTIONS)[number];

const CUSTOMER_TIERS = ["all", "key", "growing"] as const;
type CustomerTier = (typeof CUSTOMER_TIERS)[number];

const isStatusFilter = (value: string): value is StatusFilter =>
  (STATUS_FILTERS as readonly string[]).includes(value);

const isYearOption = (value: string): value is YearOption =>
  (YEAR_OPTIONS as readonly string[]).includes(value);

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

export const SaasPortfolioView = () => {
  const router = useRouter();
  const t = useTranslations("saas");
  const { can } = usePermissions();
  const canReadDetail = can("Product.Read");

  const [year, setYear] = useQueryState(
    "year",
    parseAsStringLiteral(YEAR_OPTIONS)
      .withDefault("2026")
      .withOptions({ history: "replace", clearOnDefault: true }),
  );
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

  const mockQuery = useQuery(saasQueries.mock());
  const data = mockQuery.data;

  const scaleFactor = year === "2025" ? 0.81 : 1;
  const compareYearLabel = year === "2026" ? "2025" : "2024";

  const handleStatusChange = (value: string) => {
    if (isStatusFilter(value)) void setStatus(value);
  };

  const handleYearChange = (value: string) => {
    if (isYearOption(value)) void setYear(value);
  };

  const handleTierChange = (value: string) => {
    if (isCustomerTier(value)) void setTier(value);
  };

  const allProducts = data?.products ?? [];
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
    if (tier === "key" && item.customers < 50) return false;
    if (tier === "growing" && item.customers >= 50) return false;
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

  const revenueSegments: SaasDonutLegendItem[] = allProducts.map((item, index) => ({
    label: item.name,
    value: item.revenueSharePercent,
    color: CHART_COLORS[index % CHART_COLORS.length],
    displayValue: `${t("kpi.billionValue", { value: formatNumber(Math.round(item.revenueBillion * scaleFactor)) })} (${formatNumber(item.revenueSharePercent)}%)`,
  }));

  const customerSegments: SaasDonutLegendItem[] = allProducts.map((item, index) => ({
    label: item.name,
    value: item.customerSharePercent,
    color: CHART_COLORS[index % CHART_COLORS.length],
    displayValue: `${formatNumber(Math.round(item.customers * scaleFactor))} (${formatNumber(item.customerSharePercent)}%)`,
  }));

  const totalRevenue = Math.round((data?.summary.totalRevenueBillion ?? 0) * scaleFactor);
  const totalCustomers = Math.round((data?.summary.totalCustomers ?? 0) * scaleFactor);
  const totalMrr = Math.round((data?.summary.mrrMillion ?? 0) * scaleFactor);
  const totalArr = Math.round((data?.summary.arrBillion ?? 0) * scaleFactor);
  const scaledMonthlyRevenue = (data?.monthlyRevenueBillion ?? []).map((v) =>
    Math.round(v * scaleFactor),
  );

  return (
    <Page
      title={t("title")}
      titleIcon={Cloud}
      actions={
        <div className="flex flex-wrap items-center gap-2.5">
          <FilterPillSelect
            compact
            icon={Calendar}
            label={t("periodLabel")}
            value={year}
            onChange={handleYearChange}
            options={YEAR_OPTIONS.map((y) => ({ value: y, label: t("periodYear", { year: y }) }))}
          />
          <FilterPillSelect
            compact
            label={t("compareLabel")}
            value={compareYearLabel}
            options={[
              { value: compareYearLabel, label: t("periodYear", { year: compareYearLabel }) },
            ]}
          />
        </div>
      }
    >
      <div className="space-y-7">
        <div className="border-border bg-card flex flex-wrap items-center gap-x-4 gap-y-2.5 rounded-2xl border p-3">
          <div className="flex items-center gap-2.5">
            <span className="text-muted-foreground text-xs font-semibold">{t("statusLabel")}</span>
            <Tabs value={status} onValueChange={handleStatusChange}>
              <TabsList>
                {STATUS_FILTERS.map((value) => (
                  <TabsTrigger key={value} value={value} className="px-3">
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

        {mockQuery.isLoading && <DataCardSkeleton count={6} columns={2} />}

        {!mockQuery.isLoading && Boolean(mockQuery.error) && (
          <ErrorState error={mockQuery.error} onRetry={() => void mockQuery.refetch()} />
        )}

        {!mockQuery.isLoading && !mockQuery.error && Boolean(data) && (
          <div className="space-y-7">
            <section
              aria-label={t("kpi.label")}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-6"
            >
              <SaasKpiCard
                label={t("kpi.products")}
                value={formatNumber(data!.summary.totalProducts)}
                icon={<Layers aria-hidden />}
                iconTone="primary"
              />
              <SaasKpiCard
                label={t("kpi.customers")}
                value={formatNumber(totalCustomers)}
                icon={<Users aria-hidden />}
                iconTone="info"
                delta={formatSignedPercent(data!.summary.customerGrowthPercent)}
                deltaValue={data!.summary.customerGrowthPercent}
              />
              <SaasKpiCard
                label={t("kpi.revenue")}
                value={t("kpi.billionValue", { value: formatNumber(totalRevenue) })}
                icon={<CircleDollarSign aria-hidden />}
                iconTone="success"
                delta={formatSignedPercent(data!.summary.revenueGrowthPercent)}
                deltaValue={data!.summary.revenueGrowthPercent}
              />
              <SaasKpiCard
                label={t("kpi.mrr")}
                value={t("kpi.millionValue", { value: formatNumber(totalMrr) })}
                icon={<Wallet aria-hidden />}
                iconTone="primary"
                delta={formatSignedPercent(data!.summary.mrrGrowthPercent)}
                deltaValue={data!.summary.mrrGrowthPercent}
              />
              <SaasKpiCard
                label={t("kpi.arr")}
                value={t("kpi.billionValue", { value: formatNumber(totalArr) })}
                icon={<BarChart3 aria-hidden />}
                iconTone="warning"
                delta={formatSignedPercent(data!.summary.arrGrowthPercent)}
                deltaValue={data!.summary.arrGrowthPercent}
              />
              <SaasKpiCard
                label={t("kpi.growth")}
                value={formatSignedPercent(data!.summary.revenueGrowthPercent)}
                icon={<TrendingUp aria-hidden />}
                iconTone="success"
                deltaValue={data!.summary.revenueGrowthPercent}
                featured
              />
            </section>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
              <SaasRevenueGrowthCard
                labels={MONTH_LABELS}
                revenueValues={scaledMonthlyRevenue}
                growthValues={data!.monthlyGrowthPercent}
                className="lg:col-span-2 xl:col-span-1"
              />

              <SectionCard title={t("chart.productMixTitle")} titleIcon={PieChart} mock stretch>
                <div className="my-auto flex items-center justify-center gap-4">
                  <div className="w-3/5 max-w-60 min-w-28 shrink">
                    <DonutChart
                      fluid
                      segments={revenueSegments}
                      size={240}
                      thickness={44}
                      showPercent
                      ariaLabel={t("chart.productMixTitle")}
                      center={
                        <>
                          <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                            {t("kpi.billionValue", { value: formatNumber(totalRevenue) })}
                          </span>
                          <span className="text-muted-foreground text-xs">
                            {t("chart.revenueLabel")}
                          </span>
                        </>
                      }
                    />
                  </div>
                  <SaasDonutLegend segments={revenueSegments} labelsOnly />
                </div>
              </SectionCard>

              <SectionCard title={t("chart.customerMixTitle")} titleIcon={Users} mock stretch>
                <div className="my-auto flex items-center justify-center gap-4">
                  <div className="w-3/5 max-w-60 min-w-28 shrink">
                    <DonutChart
                      fluid
                      segments={customerSegments}
                      size={240}
                      thickness={44}
                      showPercent
                      ariaLabel={t("chart.customerMixTitle")}
                      center={
                        <>
                          <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                            {formatNumber(totalCustomers)}
                          </span>
                          <span className="text-muted-foreground text-xs">
                            {t("chart.customerLabel")}
                          </span>
                        </>
                      }
                    />
                  </div>
                  <SaasDonutLegend segments={customerSegments} labelsOnly />
                </div>
              </SectionCard>
            </div>

            {filteredProducts.length === 0 ? (
              <EmptyState title={t("empty.title")} description={t("empty.description")} />
            ) : (
              <section
                aria-label={t("list.label")}
                className="grid grid-cols-1 gap-4 lg:grid-cols-2"
              >
                {filteredProducts.map((product) => (
                  <SaasProductCard
                    key={product.id}
                    product={product}
                    scaleFactor={scaleFactor}
                    onOpen={(item) => {
                      if (canReadDetail) router.push(PATHS.SAAS.DETAIL(item.id));
                    }}
                  />
                ))}
              </section>
            )}

            <SectionCard
              title={t("customerStatus.title")}
              titleIcon={Users}
              headerTint="success"
              mock
            >
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="border-success/50 from-success/12 via-success/4 flex items-start gap-3.5 rounded-2xl border bg-linear-to-t to-transparent px-5 py-4">
                  <span className="text-success flex size-10 shrink-0 items-center justify-center">
                    <Users className="size-8" aria-hidden />
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <dt className="text-foreground text-xs font-medium">
                      {t("customerStatus.active")}
                    </dt>
                    <dd className="text-foreground text-2xl leading-tight font-extrabold tabular-nums">
                      {formatNumber(Math.round(data!.customerStatus.active * scaleFactor))}
                    </dd>
                  </div>
                </div>
                <div className="border-chart-4/50 from-chart-4/12 via-chart-4/4 flex items-start gap-3.5 rounded-2xl border bg-linear-to-t to-transparent px-5 py-4">
                  <span className="text-chart-4 flex size-10 shrink-0 items-center justify-center">
                    <UserPlus className="size-8" aria-hidden />
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <dt className="text-foreground text-xs font-medium">
                      {t("customerStatus.new")}
                    </dt>
                    <dd className="text-chart-4 text-2xl leading-tight font-extrabold tabular-nums">
                      +{formatNumber(Math.round(data!.customerStatus.newCustomers * scaleFactor))}
                    </dd>
                  </div>
                </div>
                <div className="border-warning/50 from-warning/12 via-warning/4 flex items-start gap-3.5 rounded-2xl border bg-linear-to-t to-transparent px-5 py-4">
                  <span className="text-warning flex size-10 shrink-0 items-center justify-center">
                    <CalendarClock className="size-8" aria-hidden />
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <dt className="text-foreground text-xs font-medium">
                      {t("customerStatus.renewal")}
                    </dt>
                    <dd className="text-warning text-2xl leading-tight font-extrabold tabular-nums">
                      {formatNumber(Math.round(data!.customerStatus.renewalDue * scaleFactor))}
                    </dd>
                  </div>
                </div>
                <div className="border-destructive/50 from-destructive/12 via-destructive/4 flex items-start gap-3.5 rounded-2xl border bg-linear-to-t to-transparent px-5 py-4">
                  <span className="text-destructive flex size-10 shrink-0 items-center justify-center">
                    <UserX className="size-8" aria-hidden />
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <dt className="text-foreground text-xs font-medium">
                      {t("customerStatus.churned")}
                    </dt>
                    <dd className="text-destructive text-2xl leading-tight font-extrabold tabular-nums">
                      {formatNumber(Math.round(data!.customerStatus.churned * scaleFactor))}
                    </dd>
                  </div>
                </div>
              </dl>
            </SectionCard>
          </div>
        )}
      </div>
    </Page>
  );
};
