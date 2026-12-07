"use client";

import Link from "next/link";
import { useQueries, useQuery } from "@tanstack/react-query";
import { Activity, Building2, ChartColumnIncreasing, Coins, MapPin, PieChart } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DashboardPeriodFilter,
  useDashboardSearchParams,
  type DashboardUiPeriod,
} from "@/features/dashboard";
import {
  dxRevenueQueries,
  fromOverviewPeriod,
  monthPeriodParams,
  type DxProvinceSummary,
} from "@/features/digital-transform-revenue";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  ComboChart,
  EmptyState,
  ErrorState,
  OverviewGroup,
  Page,
  PageLoading,
  SectionCard,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import {
  formatBillionVnd,
  formatDecimal,
  formatNumber,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import { shortCompanyName } from "@/shared/utils/label.utils";
import { GovDxFinanceSummary } from "../components/GovDxFinanceSummary";
import { GovDxLegendDonutCard } from "../components/GovDxLegendDonutCard";
import {
  buildDxCustomerBreakdown,
  buildDxStatusBreakdown,
  collectDxProjects,
} from "../utils/gov-dx-breakdown.utils";
import { formatDxTrendLabel, monthsForOverviewPeriod } from "../utils/gov-dx-trend.utils";

const PERIODS: readonly DashboardUiPeriod[] = ["month", "quarter", "year"];
const BILLION = 1_000_000_000;

const SLICE_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
] as const;

const OTHER_COLOR = "var(--muted-foreground)";
const TOP_SLICE_COUNT = 5;

const toBillion = (amount: number): number => amount / BILLION;

const formatShare = (percentage: number): string =>
  Number.isInteger(percentage) ? `${percentage}%` : `${formatDecimal(percentage)}%`;

interface DonutSlice {
  key: string;
  label: string;
  revenue: number;
  percentage: number;
  color: string;
}

const buildDonutSlices = (
  provinces: readonly DxProvinceSummary[],
  otherLabel: string,
): DonutSlice[] => {
  const top = provinces.slice(0, TOP_SLICE_COUNT);
  const rest = provinces.slice(TOP_SLICE_COUNT);
  const slices: DonutSlice[] = top.map((province, index) => ({
    key: String(province.provinceId),
    label: province.provinceName,
    revenue: province.revenue,
    percentage: province.percentage,
    color: SLICE_COLORS[index] ?? OTHER_COLOR,
  }));
  if (rest.length === 0) return slices;
  const restRevenue = rest.reduce((sum, province) => sum + province.revenue, 0);
  const restShare = rest.reduce((sum, province) => sum + province.percentage, 0);
  slices.push({
    key: "other",
    label: otherLabel,
    revenue: restRevenue,
    percentage: Math.round(restShare * 10) / 10,
    color: OTHER_COLOR,
  });
  return slices;
};

export const GovDxOverviewView = () => {
  const t = useTranslations("govDx");
  const { can } = usePermissions();
  const { params, setParams, setPeriod, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams({ allowedPeriods: PERIODS, defaultPeriod: "year" });
  const canRead = can("DigitalTransformationRevenue.Read");
  const summaryQuery = useQuery({
    ...dxRevenueQueries.summary(
      fromOverviewPeriod({
        period: params.period,
        year: params.year,
        month: params.month,
        quarter: params.quarter,
      }),
    ),
    enabled: canRead,
  });
  const trendMonths = monthsForOverviewPeriod({
    period: params.period,
    month: params.month,
    quarter: params.quarter,
  });
  const trendQueries = useQueries({
    queries: trendMonths.map((month) => ({
      ...dxRevenueQueries.summary(monthPeriodParams(params.year, month)),
      enabled: canRead && summaryQuery.isSuccess,
    })),
  });
  const provinces = summaryQuery.data?.provinces ?? [];
  const totalRevenue = summaryQuery.data?.totalRevenue ?? 0;
  const totalContractValue = summaryQuery.data?.totalContractValue ?? 0;
  const totalActualCost = summaryQuery.data?.totalActualCost ?? 0;
  const provinceCount = summaryQuery.data?.provinceCount ?? 0;
  const slices = buildDonutSlices(provinces, t("charts.other"));
  const hasData = provinceCount > 0;
  const projects = collectDxProjects(provinces);
  const status = buildDxStatusBreakdown(projects);
  const customers = buildDxCustomerBreakdown(projects);
  const percentOfProjects = (count: number) =>
    status.total > 0 ? (count / status.total) * 100 : 0;
  const countText = (count: number) => `${count} (${formatDecimal(percentOfProjects(count))}%)`;
  const statusRows = [
    {
      label: t("statusCard.completed"),
      value: status.completed,
      color: "var(--chart-1)",
      text: countText(status.completed),
    },
    {
      label: t("statusCard.inProgress"),
      value: status.inProgress,
      color: "var(--chart-4)",
      text: countText(status.inProgress),
    },
    {
      label: t("statusCard.delayed"),
      value: status.delayed,
      color: "var(--destructive)",
      text: countText(status.delayed),
    },
    ...(status.other > 0
      ? [
          {
            label: t("statusCard.other"),
            value: status.other,
            color: "var(--muted-foreground)",
            text: countText(status.other),
          },
        ]
      : []),
  ];
  const revenueRows = slices.map((slice) => ({
    label: slice.label,
    value: slice.revenue,
    color: slice.color,
    text: `${formatVndCurrency(slice.revenue)} (${formatShare(slice.percentage)})`,
  }));
  const customerRows = [
    ...customers.top.map((item) => ({
      label: shortCompanyName(item.name),
      value: item.projectCount,
      text: `${item.projectCount} (${formatDecimal(item.percentage)}%)`,
    })),
    ...(customers.othersProjectCount > 0
      ? [
          {
            label: t("customerCard.others", { count: customers.othersCount }),
            value: customers.othersProjectCount,
            color: "var(--chart-5)",
            text: countText(customers.othersProjectCount),
          },
        ]
      : []),
    ...(customers.noneCount > 0
      ? [
          {
            label: t("customerCard.none"),
            value: customers.noneCount,
            color: "var(--muted-foreground)",
            text: countText(customers.noneCount),
          },
        ]
      : []),
  ];
  const projectsCenter = (
    <>
      <span className="text-foreground text-lg font-extrabold tabular-nums">
        {formatNumber(status.total)}
      </span>
      <span className="text-muted-foreground text-xs">{t("statusCard.center")}</span>
    </>
  );
  const revenueCenter = (
    <>
      <span className="text-foreground max-w-full text-lg leading-tight font-extrabold tracking-tight break-words tabular-nums">
        {formatBillionVnd(totalRevenue / BILLION)}
      </span>
      <span className="text-muted-foreground text-xs">{t("charts.donutCenter")}</span>
    </>
  );
  const trendLoading = trendQueries.some((query) => query.isLoading || query.isPending);
  const trend = trendMonths.map((month, index) => {
    const data = trendQueries[index]?.data;
    if (!data) {
      return {
        label: formatDxTrendLabel(params.year, month),
        revenue: null as number | null,
        cost: null as number | null,
        profit: null as number | null,
      };
    }
    const revenue = toBillion(data.totalRevenue);
    const cost = toBillion(data.totalActualCost);
    return {
      label: formatDxTrendLabel(params.year, month),
      revenue,
      cost,
      profit: revenue - cost,
    };
  });
  const hasTrendData = trend.some(
    (point) => point.revenue !== null || point.cost !== null || point.profit !== null,
  );

  return (
    <Page
      title={t("overviewTitle")}
      titleIcon={MapPin}
      actions={
        <DashboardPeriodFilter
          variant="pill"
          hideLabel
          modes={PERIODS}
          params={params}
          canStepNext={canStepNext}
          onPeriodChange={setPeriod}
          onStep={stepPeriod}
          onSelectMonth={(year, month) => void setParams({ year, month })}
          onSelectQuarter={(year, quarter) => void setParams({ year, quarter })}
          onSelectYear={(year) => void setParams({ year })}
          onGoCurrent={goToCurrent}
        />
      }
    >
      {summaryQuery.isLoading && <PageLoading variant="cards" />}
      {summaryQuery.isError && (
        <ErrorState error={summaryQuery.error} onRetry={() => void summaryQuery.refetch()} />
      )}
      {summaryQuery.isSuccess && (
        <div className="space-y-6">
          <OverviewGroup title={t("sections.overview")} icon={PieChart} tier="primary">
            {!hasData ? (
              <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                <GovDxLegendDonutCard
                  title={t("statusCard.title")}
                  titleIcon={Activity}
                  ariaLabel={t("statusCard.aria")}
                  rows={statusRows}
                  center={projectsCenter}
                />
                <GovDxLegendDonutCard
                  title={t("charts.donutTitle")}
                  titleIcon={PieChart}
                  ariaLabel={t("aria.donut")}
                  rows={revenueRows.filter((row) => row.value > 0)}
                  center={revenueCenter}
                />
                <GovDxLegendDonutCard
                  className="md:col-span-2 xl:col-span-1"
                  title={t("customerCard.title")}
                  titleIcon={Building2}
                  ariaLabel={t("customerCard.aria")}
                  rows={customerRows}
                  center={projectsCenter}
                />
              </div>
            )}
          </OverviewGroup>

          <OverviewGroup title={t("sections.pnl")} icon={Coins} tier="primary">
            {!hasData ? (
              <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
            ) : (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <SectionCard
                  className="lg:col-span-5 xl:col-span-4"
                  title={t("financeCard.title")}
                  titleIcon={Coins}
                >
                  <GovDxFinanceSummary
                    contractValue={totalContractValue}
                    revenue={totalRevenue}
                    cost={totalActualCost}
                  />
                </SectionCard>

                <SectionCard
                  className="lg:col-span-7 xl:col-span-8"
                  title={t("pnlCard.title")}
                  titleIcon={ChartColumnIncreasing}
                >
                  {trendLoading ? (
                    <PageLoading variant="cards" />
                  ) : !hasTrendData ? (
                    <p className="text-muted-foreground py-10 text-center text-sm">
                      {t("pnlCard.noData")}
                    </p>
                  ) : (
                    <>
                      <div className="mx-auto max-w-2xl">
                        <ComboChart
                          xAxis="month"
                          yAxis="billionVnd"
                          ariaLabel={t("pnlCard.aria")}
                          labels={trend.map((point) => point.label)}
                          height={224}
                          bars={[
                            {
                              label: t("pnlCard.revenue"),
                              color: "var(--chart-1)",
                              values: trend.map((point) => point.revenue),
                            },
                            {
                              label: t("pnlCard.cost"),
                              color: "var(--chart-2)",
                              values: trend.map((point) => point.cost),
                            },
                          ]}
                          lines={[
                            {
                              label: t("pnlCard.profit"),
                              color: "var(--chart-4)",
                              values: trend.map((point) => point.profit),
                            },
                          ]}
                        />
                      </div>
                      <div className="mt-2 overflow-x-auto">
                        <p className="text-muted-foreground mx-auto flex w-fit flex-nowrap justify-center gap-x-5 text-xs whitespace-nowrap">
                          {(
                            [
                              ["revenue", "var(--chart-1)"],
                              ["cost", "var(--chart-2)"],
                              ["profit", "var(--chart-4)"],
                            ] as const
                          ).map(([key, color]) => (
                            <span key={key} className="inline-flex shrink-0 items-center gap-1.5">
                              <span
                                className="size-2.5 rounded-xs"
                                style={{ backgroundColor: color }}
                              />
                              {t(`pnlCard.${key}`)}
                            </span>
                          ))}
                        </p>
                      </div>
                    </>
                  )}
                </SectionCard>
              </div>
            )}
          </OverviewGroup>

          <OverviewGroup title={t("sections.list")} icon={MapPin} tier="primary">
            {!hasData ? (
              <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
            ) : (
              <section
                aria-label={t("aria.list")}
                className="grid grid-cols-1 gap-4 lg:grid-cols-2"
              >
                {provinces.map((province) => (
                  <Link
                    key={province.provinceId}
                    href={PATHS.GOV_DX.DETAIL(province.provinceId)}
                    className="border-border bg-card focus-visible:ring-ring block space-y-3 rounded-2xl border p-5 shadow-2xs focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
                      {province.provinceName}
                    </h3>
                    <p className="text-foreground text-2xl font-extrabold tracking-tight tabular-nums">
                      {formatVndCurrency(province.revenue)}
                    </p>
                    <div className="space-y-1.5">
                      <p className="text-muted-foreground text-xs tabular-nums">
                        {formatShare(province.percentage)}
                      </p>
                      <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full">
                        <div
                          className="bg-chart-1 h-full rounded-full"
                          style={{ width: `${Math.min(100, province.percentage)}%` }}
                        />
                      </div>
                    </div>
                  </Link>
                ))}
              </section>
            )}
          </OverviewGroup>
        </div>
      )}
    </Page>
  );
};
