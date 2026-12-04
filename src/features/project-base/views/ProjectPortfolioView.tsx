"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  Building2,
  ChartColumnIncreasing,
  ChartPie,
  CheckCircle2,
  CircleAlert,
  Clock,
  Coins,
  FolderKanban,
  Layers,
  Percent,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import {
  clampMonth,
  DashboardPeriodFilter,
  getBusinessTodayParts,
  MONTH_YEAR_PERIOD_VALUES,
  useDashboardSearchParams,
} from "@/features/dashboard";
import { projectQueries } from "@/features/projects";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  ComboChart,
  DashboardSkeleton,
  ErrorState,
  FilterPillSelect,
  KpiTile,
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
  SCHEDULE_COLOR,
  toBillionVnd,
  type FeaturedTabUi,
} from "../constants/project-dashboard.constants";
import { pbQueries } from "../queries/project-base.queries";
import type { ProjectDashboardFilter } from "../types/project-dashboard.type";

const ALL = "all";

const filterParsers = {
  industryId: parseAsString.withDefault(""),
  customerPartnerId: parseAsString.withDefault(""),
  managerUserId: parseAsString.withDefault(""),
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
  const tProjects = useTranslations("projects");
  const { can } = usePermissions();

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

  const dashboardFilter = useMemo((): ProjectDashboardFilter => {
    const filter: ProjectDashboardFilter = {
      periodType: periodParams.period === "month" ? "Month" : "Year",
      year: periodParams.year,
      ...(periodParams.period === "month" ? { month: activeMonth } : {}),
      featuredTab: params.featuredTab,
      featuredLimit: 12,
    };
    const industryId = Number(params.industryId);
    if (params.industryId && Number.isFinite(industryId)) filter.industryId = industryId;
    const customerPartnerId = Number(params.customerPartnerId);
    if (params.customerPartnerId && Number.isFinite(customerPartnerId)) {
      filter.customerPartnerId = customerPartnerId;
    }
    const managerUserId = Number(params.managerUserId);
    if (params.managerUserId && Number.isFinite(managerUserId)) {
      filter.managerUserId = managerUserId;
    }
    return filter;
  }, [periodParams.period, periodParams.year, activeMonth, params]);

  const query = useQuery(pbQueries.dashboard(dashboardFilter));
  const lookups = useQuery({
    ...projectQueries.lookups(),
    enabled: can("Project.ReadAll"),
  });
  const data = query.data;

  const allOption = { value: ALL, label: t("allValue") };
  const industryOptions = [
    allOption,
    ...(lookups.data?.industries ?? []).map((item) => ({
      value: String(item.id),
      label: item.name,
    })),
  ];
  const customerOptions = [
    allOption,
    ...(lookups.data?.customers ?? []).map((item) => ({
      value: String(item.id),
      label: item.name,
    })),
  ];
  const managerOptions = [
    allOption,
    ...(lookups.data?.managers ?? []).map((item) => ({
      value: String(item.id),
      label: item.name,
    })),
  ];

  const setFeaturedTab = (tab: FeaturedTabUi) => {
    void setParams({ featuredTab: tab });
  };

  const scheduleRows = useMemo(() => {
    if (!data) return [];
    if (data.scheduleHealth.items.length > 0) return data.scheduleHealth.items;
    return [
      {
        scheduleStatus: "ON_TRACK" as const,
        count: data.scheduleHealth.onTrackCount,
        percentage: data.scheduleHealth.onTrackPercent,
      },
      {
        scheduleStatus: "AT_RISK" as const,
        count: data.scheduleHealth.atRiskCount,
        percentage: data.scheduleHealth.atRiskPercent,
      },
      {
        scheduleStatus: "DELAYED" as const,
        count: data.scheduleHealth.delayedCount,
        percentage: data.scheduleHealth.delayedPercent,
      },
      {
        scheduleStatus: "NOT_ASSESSED" as const,
        count: data.scheduleHealth.notAssessedCount,
        percentage: data.scheduleHealth.notAssessedPercent,
      },
    ];
  }, [data]);

  return (
    <Page
      titleIcon={FolderKanban}
      title={t("portfolio.title")}
      actions={
        <div className="flex flex-wrap items-center gap-2.5">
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
          <FilterPillSelect
            icon={Layers}
            label={t("portfolio.filters.sector")}
            value={params.industryId || ALL}
            onChange={(next) => void setParams({ industryId: next === ALL ? "" : next })}
            options={industryOptions}
          />
          <FilterPillSelect
            icon={Building2}
            label={t("portfolio.filters.client")}
            value={params.customerPartnerId || ALL}
            onChange={(next) => void setParams({ customerPartnerId: next === ALL ? "" : next })}
            options={customerOptions}
          />
          <FilterPillSelect
            icon={Users}
            label={t("portfolio.filters.pm")}
            value={params.managerUserId || ALL}
            onChange={(next) => void setParams({ managerUserId: next === ALL ? "" : next })}
            options={managerOptions}
          />
        </div>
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
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-5">
              <KpiTile
                icon={<FolderKanban className="size-4" />}
                label={t("portfolio.kpi.total")}
                value={String(data!.summary.totalProjects)}
              />
              <KpiTile
                icon={<Clock className="size-4" />}
                label={t("portfolio.kpi.inProgress")}
                value={String(data!.summary.inProgressProjects)}
              />
              <KpiTile
                icon={<CheckCircle2 className="size-4" />}
                label={t("portfolio.kpi.completed")}
                value={String(data!.summary.completedProjects)}
              />
              <KpiTile
                icon={<CircleAlert className="size-4" />}
                label={t("portfolio.kpi.delayed")}
                value={String(data!.summary.delayedProjects)}
                accent="warning"
              />
              <div className="col-span-2 md:col-span-1">
                <KpiTile
                  icon={<Target className="size-4" />}
                  label={t("portfolio.kpi.avgMargin")}
                  value={`${formatDecimal(data!.summary.averageProfitMarginPercent)}%`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-12">
              <LegendDonutCard
                className="xl:col-span-4"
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

              <LegendDonutCard
                className="xl:col-span-4"
                title={t("portfolio.statusCard.title")}
                titleIcon={Activity}
                ariaLabel={t("portfolio.statusCard.aria")}
                rows={scheduleRows.map((item) => ({
                  label: tProjects(`schedule.${item.scheduleStatus}`),
                  value: item.count,
                  color: SCHEDULE_COLOR[item.scheduleStatus],
                  text: `${item.count} (${formatDecimal(item.percentage)}%)`,
                }))}
                center={
                  <>
                    <span className="text-foreground text-lg font-extrabold tabular-nums">
                      {data!.scheduleHealth.totalProjects}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {t("portfolio.statusCard.center")}
                    </span>
                  </>
                }
              />

              <SectionCard
                className="md:col-span-2 xl:col-span-4"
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
