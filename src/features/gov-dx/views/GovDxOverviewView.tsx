"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { BarChart3, CircleDollarSign, MapPin, PieChart, Trophy } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DashboardPeriodFilter,
  useDashboardSearchParams,
  type DashboardUiPeriod,
} from "@/features/dashboard";
import {
  dxRevenueQueries,
  fromOverviewPeriod,
  type DxProvinceSummary,
} from "@/features/digital-transform-revenue";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  DonutChart,
  DonutLegend,
  EmptyState,
  ErrorState,
  KpiTile,
  OverviewGroup,
  Page,
  PageLoading,
  SectionCard,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatDecimal, formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import { GovDxCompareBars } from "../components/GovDxCompareBars";

const PERIODS: readonly DashboardUiPeriod[] = ["month", "quarter", "year"];

const SLICE_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
] as const;

const OTHER_COLOR = "var(--muted-foreground)";
const TOP_SLICE_COUNT = 5;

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

const ChartLegend = ({ label, color }: { label: string; color: string }) => (
  <div className="mt-2 overflow-x-auto">
    <p className="text-muted-foreground mx-auto flex w-fit flex-nowrap items-center gap-x-3 text-xs whitespace-nowrap">
      <span className="inline-flex items-center gap-1.5">
        <span
          aria-hidden
          className="size-2.5 shrink-0 rounded-xs"
          style={{ backgroundColor: color }}
        />
        <span className="text-foreground">{label}</span>
      </span>
    </p>
  </div>
);

export const GovDxOverviewView = () => {
  const t = useTranslations("govDx");
  const { can } = usePermissions();
  const { params, setParams, setPeriod, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams({ allowedPeriods: PERIODS, defaultPeriod: "year" });
  const summaryQuery = useQuery({
    ...dxRevenueQueries.summary(
      fromOverviewPeriod({
        period: params.period,
        year: params.year,
        month: params.month,
        quarter: params.quarter,
      }),
    ),
    enabled: can("DigitalTransformationRevenue.Read"),
  });
  const provinces = summaryQuery.data?.provinces ?? [];
  const totalRevenue = summaryQuery.data?.totalRevenue ?? 0;
  const provinceCount = summaryQuery.data?.provinceCount ?? 0;
  const leader = provinces[0];
  const slices = buildDonutSlices(provinces, t("charts.other"));
  const hasData = provinceCount > 0;
  const maxRankRevenue = Math.max(1, ...slices.map((slice) => slice.revenue));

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
          <OverviewGroup title={t("sections.overview")} icon={CircleDollarSign} tier="primary">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <KpiTile
                icon={<CircleDollarSign />}
                iconTone="success"
                label={t("kpi.totalRevenue")}
                value={formatVndCurrency(totalRevenue)}
              />
              <KpiTile
                icon={<MapPin />}
                iconTone="info"
                label={t("kpi.provinceCount")}
                value={formatNumber(provinceCount)}
              />
              <KpiTile
                icon={<Trophy />}
                iconTone="warning"
                label={t("kpi.leader")}
                value={leader ? leader.provinceName : "—"}
                hint={leader ? formatVndCurrency(leader.revenue) : undefined}
              />
            </div>
          </OverviewGroup>

          <OverviewGroup title={t("sections.structure")} icon={PieChart} tier="primary">
            {!hasData ? (
              <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
            ) : (
              <div className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-2">
                <SectionCard className="h-full" title={t("charts.donutTitle")} titleIcon={PieChart}>
                  <div className="@container">
                    <div className="flex flex-col items-center justify-center gap-4 @min-[26rem]:flex-row @min-[26rem]:gap-6">
                      <div className="w-40 max-w-full shrink-0">
                        <DonutChart
                          fluid
                          size={160}
                          thickness={32}
                          showPercent
                          ariaLabel={t("aria.donut")}
                          segments={slices
                            .filter((slice) => slice.revenue > 0)
                            .map((slice) => ({
                              label: slice.label,
                              value: slice.revenue,
                              color: slice.color,
                            }))}
                          center={
                            <>
                              <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                                {formatVndCurrency(totalRevenue)}
                              </span>
                              <span className="text-muted-foreground text-xs">
                                {t("charts.donutCenter")}
                              </span>
                            </>
                          }
                        />
                      </div>
                      <DonutLegend
                        items={slices.map((slice) => ({
                          key: slice.key,
                          label: slice.label,
                          color: slice.color,
                          value: formatVndCurrency(slice.revenue),
                          share: formatShare(slice.percentage),
                        }))}
                      />
                    </div>
                  </div>
                </SectionCard>

                <SectionCard className="h-full" title={t("charts.rankTitle")} titleIcon={BarChart3}>
                  <GovDxCompareBars
                    split
                    ariaLabel={t("aria.rank")}
                    items={slices.map((slice) => ({
                      key: slice.key,
                      label: slice.label,
                      value: formatVndCurrency(slice.revenue),
                      ratio: (slice.revenue / maxRankRevenue) * 100,
                      href: slice.key === "other" ? undefined : PATHS.GOV_DX.DETAIL(slice.key),
                    }))}
                  />
                  <ChartLegend label={t("charts.rankSeries")} color="var(--chart-1)" />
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
