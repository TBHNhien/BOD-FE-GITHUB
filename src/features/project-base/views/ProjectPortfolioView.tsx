"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  CalendarDays,
  ChartColumnIncreasing,
  ChartPie,
  CheckCircle2,
  CircleAlert,
  Clock,
  Coins,
  FolderKanban,
  Layers,
  Target,
  TrendingUp,
  Users,
  Activity,
  Building2,
  Percent,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import { projectQueries } from "@/features/projects";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  ComboChart,
  DashboardSkeleton,
  ErrorState,
  FilterPillSelect,
  KpiTile,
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
  projectDashboardYearOptions,
  SCHEDULE_COLOR,
  toBillionVnd,
  type FeaturedTabUi,
} from "../constants/project-dashboard.constants";
import { pbQueries } from "../queries/project-base.queries";
import type { ProjectDashboardFilter } from "../types/project-dashboard.type";

const ALL = "all";
const currentYear = String(new Date().getFullYear());

const filterParsers = {
  year: parseAsString.withDefault(currentYear),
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
  const [params, setParams] = useQueryStates(filterParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  const dashboardFilter = useMemo((): ProjectDashboardFilter => {
    const year = Number(params.year || currentYear);
    const filter: ProjectDashboardFilter = {
      periodType: "Year",
      year: Number.isFinite(year) ? year : Number(currentYear),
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
  }, [params]);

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
        <div className="flex flex-wrap items-center gap-3">
          <FilterPillSelect
            icon={CalendarDays}
            label={t("portfolio.filters.time")}
            value={params.year || currentYear}
            onChange={(year) => void setParams({ year: year || currentYear })}
            options={projectDashboardYearOptions().map((year) => ({
              value: year,
              label: t("portfolio.filters.yearOption", { year }),
            }))}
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
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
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
            <KpiTile
              icon={<Target className="size-4" />}
              label={t("portfolio.kpi.avgMargin")}
              value={`${formatDecimal(data!.summary.averageProfitMarginPercent)}%`}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <LegendDonutCard
              className="lg:col-span-5"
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
              className="lg:col-span-7"
              title={t("portfolio.progressCard.title")}
              titleIcon={TrendingUp}
            >
              <div className="@container">
                <div className="flex flex-col gap-4 @min-[34rem]:flex-row @min-[34rem]:items-center">
                  <div className="min-w-0 flex-1">
                    <ComboChart
                      xAxis="month"
                      yAxis="progress"
                      ariaLabel={t("portfolio.progressCard.aria")}
                      labels={data!.overallProgress.monthlyPoints.map((point) => point.label)}
                      formatTick={(v) => `${Math.round(v)}%`}
                      height={200}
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
                    <p className="text-muted-foreground mt-1 flex flex-nowrap justify-center gap-x-5 overflow-x-auto text-xs whitespace-nowrap">
                      <span className="inline-flex shrink-0 items-center gap-1.5">
                        <span className="bg-chart-1 h-0.5 w-4 rounded-full" />
                        {t("portfolio.progressCard.plan")}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5">
                        <span className="bg-chart-2 h-0.5 w-4 rounded-full" />
                        {t("portfolio.progressCard.actual")}
                      </span>
                    </p>
                  </div>
                  <dl className="grid shrink-0 grid-cols-3 gap-2 @min-[34rem]:grid-cols-1">
                    {[
                      {
                        label: t("portfolio.progressCard.avg"),
                        value: `${formatDecimal(data!.overallProgress.averageActualProgressPercent)}%`,
                        tone: "text-foreground",
                      },
                      {
                        label: t("portfolio.progressCard.plan"),
                        value: `${formatDecimal(data!.overallProgress.averagePlannedProgressPercent)}%`,
                        tone: "text-foreground",
                      },
                      {
                        label: t("portfolio.progressCard.variance"),
                        value: formatSignedPercent(data!.overallProgress.variancePercent),
                        tone:
                          data!.overallProgress.variancePercent < 0
                            ? "text-destructive font-bold"
                            : "text-success font-bold",
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="bg-muted/60 rounded-xl px-4 py-2 text-center"
                      >
                        <dt className="text-muted-foreground text-xs">{item.label}</dt>
                        <dd className={cn("text-2xl tabular-nums", item.tone)}>{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </SectionCard>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-[minmax(0,3.4fr)_minmax(0,4.8fr)_minmax(0,3.8fr)] 2xl:grid-cols-12">
            <SectionCard
              className="lg:col-span-1 2xl:col-span-3"
              title={t("portfolio.financeCard.title")}
              titleIcon={Coins}
            >
              <div className="space-y-2">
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
                  tint="bg-warning-soft/70 border border-warning/50"
                />
                <FinanceRow
                  icon={Percent}
                  label={t("portfolio.financeCard.grossProfit")}
                  value={`${formatVndCurrency(data!.financialOverview.grossProfit)} (${formatDecimal(data!.financialOverview.grossMarginPercent)}%)`}
                />
              </div>
            </SectionCard>

            <SectionCard
              className="lg:order-last lg:col-span-2 xl:order-none xl:col-span-1 2xl:col-span-5"
              title={t("portfolio.pnlCard.title")}
              titleIcon={ChartColumnIncreasing}
            >
              <ComboChart
                xAxis="month"
                yAxis="billionVnd"
                ariaLabel={t("portfolio.pnlCard.aria")}
                labels={data!.financialTrend.map((point) => point.label)}
                height={210}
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
              <p className="text-muted-foreground mt-1 flex flex-nowrap justify-center gap-x-5 overflow-x-auto text-xs whitespace-nowrap">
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
            </SectionCard>

            <LegendDonutCard
              className="lg:col-span-1 2xl:col-span-4"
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
          </div>

          <SectionCard
            title={t("portfolio.list.title")}
            titleIcon={FolderKanban}
            headerRight={
              <Tabs
                value={params.featuredTab}
                onValueChange={(value) => setFeaturedTab(value as FeaturedTabUi)}
              >
                <TabsList>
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
        </div>
      )}
    </Page>
  );
};
