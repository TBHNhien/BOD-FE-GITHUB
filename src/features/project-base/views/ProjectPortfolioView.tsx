"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Building2,
  ChartColumnIncreasing,
  ChartPie,
  Coins,
  FolderKanban,
  Layers,
  Percent,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsStringLiteral, useQueryStates } from "nuqs";
import {
  clampMonth,
  DashboardPeriodFilter,
  getBusinessTodayParts,
  MONTH_YEAR_PERIOD_VALUES,
  useDashboardSearchParams,
} from "@/features/dashboard";
import {
  ComboChart,
  DashboardSkeleton,
  ErrorState,
  OverviewGroup,
  Page,
  SectionCard,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatVndCurrency } from "@/shared/utils/format.utils";
import { LegendDonutCard } from "../components/LegendDonutCard";
import { PortfolioProjectCard } from "../components/PortfolioProjectCard";
import {
  FEATURED_TAB_VALUES,
  toBillionVnd,
  type FeaturedTabUi,
} from "../constants/project-dashboard.constants";
import { pbQueries } from "../queries/project-base.queries";
import type { ProjectDashboardFilter } from "../types/project-dashboard.type";

const filterParsers = {
  featuredTab: parseAsStringLiteral(FEATURED_TAB_VALUES).withDefault("ALL"),
};

const FinanceRow = ({
  icon: Icon,
  label,
  value,
  tint,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  tint?: string;
}) => (
  <div className={cn("bg-muted/60 flex items-center gap-3 rounded-xl px-3 py-2.5", tint)}>
    <Icon aria-hidden className="text-primary size-4 shrink-0" />
    <div className="min-w-0">
      <p className="text-muted-foreground text-xs leading-snug">{label}</p>
      <p className="text-foreground text-base font-bold tabular-nums">{value}</p>
    </div>
  </div>
);

const formatSignedPercent = (value: number): string => {
  const rounded = formatDecimal(value);
  if (value > 0) return `+${rounded}%`;
  return `${rounded}%`;
};

export const ProjectPortfolioView = () => {
  const t = useTranslations("projectBase");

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

  const [params, setParams] = useQueryStates(filterParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  const activeMonth = clampMonth(periodParams.month ?? getBusinessTodayParts().month);

  const dashboardFilter = useMemo(
    (): ProjectDashboardFilter => ({
      periodType: periodParams.period === "month" ? "Month" : "Year",
      year: periodParams.year,
      ...(periodParams.period === "month" ? { month: activeMonth } : {}),
      featuredTab: params.featuredTab,
      featuredLimit: 12,
    }),
    [periodParams.period, periodParams.year, activeMonth, params.featuredTab],
  );

  const query = useQuery(pbQueries.dashboard(dashboardFilter));
  const data = query.data;

  const setFeaturedTab = (tab: FeaturedTabUi) => {
    void setParams({ featuredTab: tab });
  };

  const summary = data?.summary ?? {
    totalProjects: 0,
    inProgressProjects: 0,
    completedProjects: 0,
    delayedProjects: 0,
    plannedProjects: 0,
    onHoldProjects: 0,
    cancelledProjects: 0,
    averageProfitMarginPercent: 0,
  };
  const percentOfTotal = (count: number) =>
    summary.totalProjects > 0 ? (count / summary.totalProjects) * 100 : 0;
  // Giai đoạn: chỉ Tổng · Chậm tiến độ · Đã hoàn thành; phần vòng còn lại (các dự án khác) không ghi chú giải.
  const restStage = Math.max(
    0,
    summary.totalProjects - summary.completedProjects - summary.delayedProjects,
  );
  const stageRows = [
    {
      label: t("portfolio.kpi.totalCount"),
      value: 0,
      text: String(summary.totalProjects),
      legendOnly: true,
    },
    {
      label: t("portfolio.kpi.delayed"),
      value: summary.delayedProjects,
      color: "var(--destructive)",
      text: `${summary.delayedProjects} (${formatDecimal(percentOfTotal(summary.delayedProjects))}%)`,
    },
    {
      label: t("portfolio.kpi.completed"),
      value: summary.completedProjects,
      color: "var(--chart-1)",
      text: `${summary.completedProjects} (${formatDecimal(percentOfTotal(summary.completedProjects))}%)`,
    },
    {
      label: "rest",
      value: restStage,
      color: "var(--muted)",
      text: "",
      hideInLegend: true,
    },
  ];
  // Theo khách hàng: 4 khách nhiều dự án nhất, phần còn lại gộp "Khác"; dự án chưa có khách để cuối.
  const CUSTOMER_TOP = 4;
  const customerItems = data?.customerBreakdown ?? [];
  const assignedCustomers = customerItems.filter((item) => item.customerPartnerId !== null);
  const restCustomers = assignedCustomers.slice(CUSTOMER_TOP);
  const restCount = restCustomers.reduce((sum, item) => sum + item.projectCount, 0);
  const noCustomer = customerItems.find((item) => item.customerPartnerId === null);
  const customerRows = [
    ...assignedCustomers.slice(0, CUSTOMER_TOP).map((item) => ({
      label: item.name,
      value: item.projectCount,
      text: `${item.projectCount} (${formatDecimal(item.percentage)}%)`,
    })),
    ...(restCount > 0
      ? [
          {
            label: t("portfolio.customerCard.others", { count: restCustomers.length }),
            value: restCount,
            color: "var(--chart-5)",
            text: `${restCount} (${formatDecimal(percentOfTotal(restCount))}%)`,
          },
        ]
      : []),
    ...(noCustomer
      ? [
          {
            label: t("portfolio.customerCard.none"),
            value: noCustomer.projectCount,
            color: "var(--muted-foreground)",
            text: `${noCustomer.projectCount} (${formatDecimal(noCustomer.percentage)}%)`,
          },
        ]
      : []),
  ];

  // Vòng biên lợi nhuận: phần lợi nhuận và phần chi phí trên 100% doanh thu (âm thì vẽ 0%).
  const marginShare = Math.min(100, Math.max(0, summary.averageProfitMarginPercent));
  const marginRows = [
    {
      label: t("portfolio.kpi.marginProfit"),
      value: marginShare,
      color: "var(--chart-1)",
      text: `${formatDecimal(summary.averageProfitMarginPercent)}%`,
    },
    {
      label: t("portfolio.kpi.marginCost"),
      value: 100 - marginShare,
      color: "var(--muted-foreground)",
      text: `${formatDecimal(100 - marginShare)}%`,
    },
  ];

  return (
    <Page
      titleIcon={FolderKanban}
      title={t("portfolio.title")}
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
      {query.isLoading && <DashboardSkeleton />}
      {Boolean(query.error) && !query.isLoading && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {Boolean(data) && !query.isLoading && !query.error && (
        <div className="space-y-7">
          {/* Section 1: Tổng quan tiến độ & Cơ cấu dự án */}
          <OverviewGroup
            title={t("portfolio.sections.overview")}
            icon={FolderKanban}
            tier="primary"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              <LegendDonutCard
                title={t("portfolio.kpi.lifecycleTitle")}
                titleIcon={FolderKanban}
                ariaLabel={t("portfolio.kpi.lifecycleTitle")}
                rows={stageRows}
                center={
                  <>
                    <span className="text-foreground text-lg font-extrabold tabular-nums">
                      {summary.totalProjects}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {t("portfolio.kpi.total")}
                    </span>
                  </>
                }
              />

              <LegendDonutCard
                title={t("portfolio.kpi.avgMargin")}
                titleIcon={Target}
                ariaLabel={t("portfolio.kpi.avgMargin")}
                rows={marginRows}
                center={
                  <>
                    <span
                      className={cn(
                        "text-lg font-extrabold tabular-nums",
                        summary.averageProfitMarginPercent < 0
                          ? "text-destructive"
                          : "text-foreground",
                      )}
                    >
                      {formatDecimal(summary.averageProfitMarginPercent)}%
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {t("portfolio.kpi.marginCenter")}
                    </span>
                  </>
                }
              />

              <LegendDonutCard
                className="md:col-span-2 xl:col-span-1"
                title={t("portfolio.customerCard.title")}
                titleIcon={Building2}
                ariaLabel={t("portfolio.customerCard.title")}
                rows={customerRows}
                center={
                  <>
                    <span className="text-foreground text-lg font-extrabold tabular-nums">
                      {summary.totalProjects}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {t("portfolio.sectorCard.center")}
                    </span>
                  </>
                }
              />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-12">
              <LegendDonutCard
                className="xl:col-span-5"
                title={t("portfolio.sectorCard.title")}
                titleIcon={ChartPie}
                ariaLabel={t("portfolio.sectorCard.aria")}
                rows={data!.industryBreakdown.map((item) => ({
                  label: item.name,
                  value: item.projectCount,
                  text: `${item.projectCount} (${formatDecimal(item.percentage)}%)`,
                }))}
                center={
                  <>
                    <span className="text-foreground text-lg font-extrabold tabular-nums">
                      {data!.summary.totalProjects}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {t("portfolio.sectorCard.center")}
                    </span>
                  </>
                }
              />

              <SectionCard
                className="xl:col-span-7"
                title={t("portfolio.progressCard.title")}
                titleIcon={TrendingUp}
              >
                <div className="space-y-3">
                  <ComboChart
                    xAxis="month"
                    yAxis="progress"
                    ariaLabel={t("portfolio.progressCard.aria")}
                    labels={data!.overallProgress.monthlyPoints.map((point) => point.label)}
                    formatTick={(v) => `${Math.round(v)}%`}
                    yMax={100}
                    height={216}
                    lines={[
                      {
                        label: t("portfolio.progressCard.plan"),
                        color: "var(--chart-1)",
                        values: data!.overallProgress.monthlyPoints.map(
                          (point) => point.plannedPercent,
                        ),
                      },
                      {
                        label: t("portfolio.progressCard.actual"),
                        color: "var(--chart-2)",
                        values: data!.overallProgress.monthlyPoints.map(
                          (point) => point.actualPercent,
                        ),
                      },
                    ]}
                  />
                  <div className="overflow-x-auto">
                    <p className="text-muted-foreground mx-auto flex w-fit flex-nowrap justify-center gap-x-5 text-xs whitespace-nowrap">
                      <span className="inline-flex shrink-0 items-center gap-1.5">
                        <span className="bg-chart-1 h-0.5 w-4 rounded-full" />
                        {t("portfolio.progressCard.plan")} (
                        {formatDecimal(data!.overallProgress.averagePlannedProgressPercent)}%)
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5">
                        <span className="bg-chart-2 h-0.5 w-4 rounded-full" />
                        {t("portfolio.progressCard.actual")} (
                        {formatDecimal(data!.overallProgress.averageActualProgressPercent)}% ·{" "}
                        {formatSignedPercent(data!.overallProgress.variancePercent)})
                      </span>
                    </p>
                  </div>
                </div>
              </SectionCard>
            </div>
          </OverviewGroup>

          {/* Section 2: P&L danh mục dự án */}
          <OverviewGroup title={t("portfolio.sections.pnl")} icon={Coins} tier="primary">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <SectionCard
                className="lg:col-span-5 xl:col-span-4"
                title={t("portfolio.financeCard.title")}
                titleIcon={Coins}
              >
                <div className="space-y-2.5">
                  <FinanceRow
                    icon={Layers}
                    label={t("portfolio.financeCard.contract")}
                    value={formatVndCurrency(data!.financialOverview.totalContractValue)}
                  />
                  <FinanceRow
                    icon={ChartColumnIncreasing}
                    label={t("portfolio.financeCard.revenue")}
                    value={formatVndCurrency(data!.financialOverview.totalRecognizedRevenue)}
                  />
                  <FinanceRow
                    icon={Coins}
                    label={t("portfolio.financeCard.cost")}
                    value={formatVndCurrency(data!.financialOverview.totalCost)}
                  />
                  <FinanceRow
                    icon={Percent}
                    label={t("portfolio.financeCard.grossProfit")}
                    value={`${formatVndCurrency(data!.financialOverview.grossProfit)} (${formatDecimal(data!.financialOverview.grossMarginPercent)}%)`}
                  />
                </div>
              </SectionCard>

              <SectionCard
                className="lg:col-span-7 xl:col-span-8"
                title={t("portfolio.pnlCard.title")}
                titleIcon={ChartColumnIncreasing}
              >
                <ComboChart
                  xAxis="month"
                  yAxis="billionVnd"
                  ariaLabel={t("portfolio.pnlCard.aria")}
                  labels={data!.financialTrend.map((point) => point.label)}
                  height={224}
                  bars={[
                    {
                      label: t("portfolio.pnlCard.revenue"),
                      color: "var(--chart-1)",
                      values: data!.financialTrend.map((point) => toBillionVnd(point.revenue)),
                    },
                    {
                      label: t("portfolio.pnlCard.cost"),
                      color: "var(--chart-2)",
                      values: data!.financialTrend.map((point) => toBillionVnd(point.cost)),
                    },
                  ]}
                  lines={[
                    {
                      label: t("portfolio.pnlCard.profit"),
                      color: "var(--chart-4)",
                      values: data!.financialTrend.map((point) => toBillionVnd(point.profit)),
                    },
                  ]}
                />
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
                        <span className="size-2.5 rounded-xs" style={{ backgroundColor: color }} />
                        {t(`portfolio.pnlCard.${key}`)}
                      </span>
                    ))}
                  </p>
                </div>
              </SectionCard>
            </div>
          </OverviewGroup>

          {/* Section 3: Danh sách dự án (bấm mở thẳng 2.2 Chi Tiết 360°) */}
          <OverviewGroup title={t("portfolio.sections.list")} icon={Layers} tier="primary">
            <SectionCard
              title={t("portfolio.list.title")}
              titleIcon={FolderKanban}
              headerRight={
                <div className="max-w-full overflow-x-auto">
                  <Tabs
                    value={params.featuredTab}
                    onValueChange={(value) => setFeaturedTab(value as FeaturedTabUi)}
                  >
                    <TabsList className="flex-nowrap whitespace-nowrap">
                      <TabsTrigger value="ALL">
                        {t("portfolio.list.tabAll")} ({data!.featuredProjects.allCount})
                      </TabsTrigger>
                      <TabsTrigger value="IN_PROGRESS">
                        {t("status.inProgress")} ({data!.featuredProjects.inProgressCount})
                      </TabsTrigger>
                      <TabsTrigger value="COMPLETED">
                        {t("status.completed")} ({data!.featuredProjects.completedCount})
                      </TabsTrigger>
                      <TabsTrigger value="DELAYED">
                        {t("status.delayed")} ({data!.featuredProjects.delayedCount})
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
              }
            >
              {data!.featuredProjects.items.length === 0 ? (
                <p className="text-muted-foreground py-6 text-center text-sm">
                  {t("portfolio.list.empty")}
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  {data!.featuredProjects.items.map((project) => (
                    <PortfolioProjectCard key={project.id} project={project} />
                  ))}
                </div>
              )}
            </SectionCard>
          </OverviewGroup>
        </div>
      )}
    </Page>
  );
};
