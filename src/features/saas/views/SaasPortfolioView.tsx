"use client";

import { useState } from "react";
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
import { Can } from "@/shared/auth/Can";
import {
  AppButton,
  ComboChart,
  DataCardSkeleton,
  DetailSheet,
  DonutChart,
  EmptyState,
  ErrorState,
  FilterPillSelect,
  FilterToolbar,
  Page,
  SectionCard,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import { SaasDonutLegend } from "../components/SaasDonutLegend";
import type { SaasDonutLegendItem } from "../components/SaasDonutLegend";
import { SaasKpiCard } from "../components/SaasKpiCard";
import { SaasProductCard } from "../components/SaasProductCard";
import { saasQueries } from "../queries/saas.queries";
import type { SaasProductItem } from "../saas.mock";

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
  const [previewProduct, setPreviewProduct] = useState<SaasProductItem | null>(null);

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

  const activeFilterCount = (group !== "all" ? 1 : 0) + (tier !== "all" ? 1 : 0);

  return (
    <Page
      title={t("title")}
      subtitle={t("subtitle")}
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
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-muted-foreground text-xs font-semibold">{t("statusLabel")}</span>
            <Tabs value={status} onValueChange={handleStatusChange}>
              <TabsList>
                {STATUS_FILTERS.map((value) => (
                  <TabsTrigger
                    key={value}
                    value={value}
                    className="data-active:bg-primary data-active:text-primary-foreground dark:data-active:bg-primary dark:data-active:text-primary-foreground px-3"
                  >
                    {t(`status.${value}`)}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          <FilterToolbar
            searchValue={q}
            searchPlaceholder={t("searchPlaceholder")}
            onSearchChange={(value) => void setQ(value || null)}
            inlineFilters={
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
            }
            activeFilterCount={activeFilterCount}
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
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6"
            >
              <SaasKpiCard
                label={t("kpi.products")}
                value={formatNumber(data!.summary.totalProducts)}
                icon={<Layers className="size-4" aria-hidden />}
                iconTone="primary"
              />
              <SaasKpiCard
                label={t("kpi.customers")}
                value={formatNumber(totalCustomers)}
                icon={<Users className="size-4" aria-hidden />}
                iconTone="info"
                delta={formatSignedPercent(data!.summary.customerGrowthPercent)}
                deltaValue={data!.summary.customerGrowthPercent}
              />
              <SaasKpiCard
                label={t("kpi.revenue")}
                value={t("kpi.billionValue", { value: formatNumber(totalRevenue) })}
                icon={<CircleDollarSign className="size-4" aria-hidden />}
                iconTone="success"
                delta={formatSignedPercent(data!.summary.revenueGrowthPercent)}
                deltaValue={data!.summary.revenueGrowthPercent}
              />
              <SaasKpiCard
                label={t("kpi.mrr")}
                value={t("kpi.millionValue", { value: formatNumber(totalMrr) })}
                icon={<Wallet className="size-4" aria-hidden />}
                iconTone="primary"
                delta={formatSignedPercent(data!.summary.mrrGrowthPercent)}
                deltaValue={data!.summary.mrrGrowthPercent}
              />
              <SaasKpiCard
                label={t("kpi.arr")}
                value={t("kpi.billionValue", { value: formatNumber(totalArr) })}
                icon={<BarChart3 className="size-4" aria-hidden />}
                iconTone="warning"
                delta={formatSignedPercent(data!.summary.arrGrowthPercent)}
                deltaValue={data!.summary.arrGrowthPercent}
              />
              <SaasKpiCard
                label={t("kpi.growth")}
                value={formatSignedPercent(data!.summary.revenueGrowthPercent)}
                icon={<TrendingUp className="size-4" aria-hidden />}
                iconTone="success"
                deltaValue={data!.summary.revenueGrowthPercent}
                featured
              />
            </section>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              <SectionCard
                title={t("chart.revenueTitle")}
                subtitle={t("chart.revenueSubtitle")}
                titleIcon={TrendingUp}
                className="flex flex-col"
                mock
              >
                <div className="flex flex-1 flex-col justify-between gap-4">
                  <ComboChart
                    labels={MONTH_LABELS}
                    height={560}
                    bars={[
                      {
                        label: t("chart.revenueSeries"),
                        color: "var(--chart-1)",
                        values: scaledMonthlyRevenue,
                      },
                    ]}
                    formatTick={(value) => formatNumber(Math.round(value))}
                    ariaLabel={t("chart.revenueTitle")}
                  />
                  <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
                    <span className="text-muted-foreground inline-flex items-center gap-1.5 font-medium">
                      <span
                        aria-hidden
                        className="size-2.5 shrink-0 rounded-xs"
                        style={{ backgroundColor: "var(--chart-1)" }}
                      />
                      {t("chart.revenueSeries")}
                    </span>
                  </div>
                </div>
              </SectionCard>

              <SectionCard title={t("chart.productMixTitle")} titleIcon={PieChart} mock>
                <div className="flex flex-col items-center gap-4">
                  <DonutChart
                    segments={revenueSegments}
                    size={160}
                    thickness={32}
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
                  <SaasDonutLegend segments={revenueSegments} />
                </div>
              </SectionCard>

              <SectionCard title={t("chart.customerMixTitle")} titleIcon={Users} mock>
                <div className="flex flex-col items-center gap-4">
                  <DonutChart
                    segments={customerSegments}
                    size={160}
                    thickness={32}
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
                  <SaasDonutLegend segments={customerSegments} />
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
                    onOpen={setPreviewProduct}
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
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="bg-success-soft flex items-center gap-3 rounded-2xl p-4">
                  <span className="bg-card text-success flex size-10 shrink-0 items-center justify-center rounded-full">
                    <Users className="size-5" aria-hidden />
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
                <div className="bg-chart-4/10 flex items-center gap-3 rounded-2xl p-4">
                  <span className="bg-card text-chart-4 flex size-10 shrink-0 items-center justify-center rounded-full">
                    <UserPlus className="size-5" aria-hidden />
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
                <div className="bg-warning-soft/50 flex items-center gap-3 rounded-2xl p-4">
                  <span className="bg-card text-warning flex size-10 shrink-0 items-center justify-center rounded-full">
                    <CalendarClock className="size-5" aria-hidden />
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
                <div className="bg-destructive/10 flex items-center gap-3 rounded-2xl p-4">
                  <span className="bg-card text-destructive flex size-10 shrink-0 items-center justify-center rounded-full">
                    <UserX className="size-5" aria-hidden />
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

      <DetailSheet
        open={previewProduct !== null}
        onOpenChange={(open) => {
          if (!open) setPreviewProduct(null);
        }}
        title={previewProduct?.name ?? ""}
        description={previewProduct?.description}
        footer={
          previewProduct !== null && (
            <Can policy="Product.Read">
              <AppButton
                variant="default"
                onClick={() => router.push(PATHS.SAAS.DETAIL(previewProduct.id))}
              >
                {t("preview.openDetail")}
              </AppButton>
            </Can>
          )
        }
      >
        {previewProduct !== null && (
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-muted-foreground text-xs font-semibold">
                {t("preview.monthlyTrendTitle")}
              </p>
              <ComboChart
                labels={MONTH_LABELS}
                bars={[
                  {
                    label: t("chart.revenueSeries"),
                    color: "var(--chart-1)",
                    values: previewProduct.monthlyRevenueBillion.map((v) =>
                      Math.round(v * scaleFactor),
                    ),
                  },
                ]}
                formatTick={(value) => formatNumber(Math.round(value))}
                height={170}
                ariaLabel={t("preview.monthlyTrendTitle")}
              />
            </div>

            <dl className="divide-border divide-y text-sm">
              {[
                { label: t("preview.group"), value: previewProduct.group },
                {
                  label: t("preview.customers"),
                  value: formatNumber(Math.round(previewProduct.customers * scaleFactor)),
                },
                {
                  label: t("preview.revenue"),
                  value: t("kpi.billionValue", {
                    value: formatNumber(Math.round(previewProduct.revenueBillion * scaleFactor)),
                  }),
                },
                {
                  label: t("preview.mrr"),
                  value: t("kpi.millionValue", {
                    value: formatDecimal(
                      Math.round(previewProduct.mrrMillion * scaleFactor * 10) / 10,
                    ),
                  }),
                },
                {
                  label: t("preview.margin"),
                  value: `${formatDecimal(previewProduct.marginPercent)}%`,
                },
                {
                  label: t("preview.version"),
                  value: `${previewProduct.version} (${previewProduct.versionDate})`,
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-4 py-3 first:pt-0"
                >
                  <dt className="text-muted-foreground">{row.label}</dt>
                  <dd className="text-foreground text-right font-semibold tabular-nums">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </DetailSheet>
    </Page>
  );
};
