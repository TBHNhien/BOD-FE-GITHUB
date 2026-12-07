"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  Building2,
  ChartColumnIncreasing,
  ChartPie,
  Coins,
  FolderKanban,
  Layers,
  Percent,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import {
  clampMonth,
  dashboardQueries,
  DashboardPeriodFilter,
  getBusinessTodayParts,
  MONTH_YEAR_PERIOD_VALUES,
  useDashboardSearchParams,
} from "@/features/dashboard";
import { projectQueries } from "@/features/projects";
import {
  ComboChart,
  DashboardSkeleton,
  ErrorState,
  FilterSelect,
  OverviewGroup,
  Page,
  SectionCard,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatVndCurrency } from "@/shared/utils/format.utils";
import { shortCompanyName } from "@/shared/utils/label.utils";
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
  salesUserId: parseAsString.withDefault(""),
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
      ...(params.salesUserId ? { salesUserId: Number(params.salesUserId) } : {}),
    }),
    [periodParams.period, periodParams.year, activeMonth, params.featuredTab, params.salesUserId],
  );

  const portfolioMoney = (value: number | null | undefined) =>
    value === null || value === undefined
      ? t("portfolio.financeCard.noData")
      : formatVndCurrency(value);

  const lookups = useQuery(projectQueries.lookups());

  const query = useQuery(pbQueries.dashboard(dashboardFilter));
  const data = query.data;

  // Biểu đồ Doanh Thu – Chi Phí – Lợi Nhuận: số nhập tay ở lưới Doanh thu – chi phí dự án (giống 1.1), số phát sinh từng tháng.
  // Số dự án nhập ở Nhập số liệu → Tài chính (Doanh thu dự án / Chi phí dự án), từng tháng.
  const revCostQuery = useQuery(dashboardQueries.revenueCostMonths(periodParams.year));
  const trend = (revCostQuery.data?.months ?? [])
    .filter((m) => periodParams.period !== "month" || m.month === activeMonth)
    .map((m) => ({
      label: `T${m.month}`,
      revenue: toBillionVnd(m.revenueProject ?? 0),
      cost: toBillionVnd(m.costProject ?? 0),
      profit: toBillionVnd((m.revenueProject ?? 0) - (m.costProject ?? 0)),
    }));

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
  const countText = (count: number) => `${count} (${formatDecimal(percentOfTotal(count))}%)`;

  // Chart 1 Tình Trạng (CEO 05/12): Hoàn thành · Đang triển khai · Chậm tiến độ; các trạng thái khác gộp "Khác".
  // shortcut: BE đếm "chậm" theo ScheduleStatus, độc lập với trạng thái — coi như nằm trong "đang triển khai" và trừ ra
  // để không đếm trùng; khi BE trả riêng số "đang triển khai đúng hạn" thì dùng thẳng số đó.
  const onTrackInProgress = Math.max(0, summary.inProgressProjects - summary.delayedProjects);
  const otherStatus = Math.max(
    0,
    summary.totalProjects - summary.completedProjects - onTrackInProgress - summary.delayedProjects,
  );
  const statusRows = [
    {
      label: t("status.completed"),
      value: summary.completedProjects,
      color: "var(--chart-1)",
      text: countText(summary.completedProjects),
    },
    {
      label: t("status.inProgress"),
      value: onTrackInProgress,
      color: "var(--chart-4)",
      text: countText(onTrackInProgress),
    },
    {
      label: t("status.delayed"),
      value: summary.delayedProjects,
      color: "var(--destructive)",
      text: countText(summary.delayedProjects),
    },
    ...(otherStatus > 0
      ? [
          {
            label: t("portfolio.statusCard.other"),
            value: otherStatus,
            color: "var(--muted-foreground)",
            text: countText(otherStatus),
          },
        ]
      : []),
  ];
  // Chart 3 Khách Hàng: tên rút gọn; 4 khách nhiều dự án nhất, còn lại gộp "Khác"; dự án chưa có khách để cuối.
  const CUSTOMER_TOP = 4;
  const customerItems = data?.customerBreakdown ?? [];
  const assignedCustomers = customerItems.filter((item) => item.customerPartnerId !== null);
  const restCustomers = assignedCustomers.slice(CUSTOMER_TOP);
  const restCount = restCustomers.reduce((sum, item) => sum + item.projectCount, 0);
  const noCustomer = customerItems.find((item) => item.customerPartnerId === null);
  const customerRows = [
    ...assignedCustomers.slice(0, CUSTOMER_TOP).map((item) => ({
      label: shortCompanyName(item.name),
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

  const totalCenter = (
    <>
      <span className="text-foreground text-lg font-extrabold tabular-nums">
        {summary.totalProjects}
      </span>
      <span className="text-muted-foreground text-xs">{t("portfolio.kpi.total")}</span>
    </>
  );

  return (
    <Page
      titleIcon={FolderKanban}
      title={t("portfolio.title")}
      actions={
        <div className="flex flex-wrap items-center gap-2.5">
          <FilterSelect
            value={params.salesUserId}
            onChange={(salesUserId) => void setParams({ salesUserId })}
            allLabel={t("allValue")}
            placeholder={t("salesFilter")}
            options={(lookups.data?.salesAccounts ?? []).map((account) => ({
              value: String(account.id),
              label: account.name,
            }))}
            className="w-full sm:w-52"
          />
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
            {/* Đúng 3 biểu đồ tròn theo CEO 05/12: Tình Trạng · Lĩnh Vực · Khách Hàng (cùng tâm "Tổng dự án"). */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              <LegendDonutCard
                title={t("portfolio.statusCard.title")}
                titleIcon={Activity}
                ariaLabel={t("portfolio.statusCard.aria")}
                rows={statusRows}
                center={totalCenter}
              />

              <SectionCard
                className="h-full"
                title={t("portfolio.sectorCard.title")}
                titleIcon={ChartPie}
              >
                {data!.industryBreakdown.length === 0 ? (
                  <p className="text-muted-foreground text-xs">{t("portfolio.sectorCard.empty")}</p>
                ) : (
                  <ul className="space-y-3" aria-label={t("portfolio.sectorCard.aria")}>
                    {data!.industryBreakdown.map((item) => {
                      const maxCount = Math.max(
                        1,
                        ...data!.industryBreakdown.map((row) => row.projectCount),
                      );
                      return (
                        <li
                          key={`${item.industryId ?? "none"}-${item.code}`}
                          className="space-y-1.5"
                        >
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="text-foreground min-w-0 text-sm leading-snug font-semibold wrap-break-word">
                              {item.name}
                            </span>
                            <span className="text-foreground shrink-0 text-sm font-bold tabular-nums">
                              {item.projectCount} ({formatDecimal(item.percentage)}%)
                            </span>
                          </div>
                          <div className="bg-muted h-2 w-full overflow-hidden rounded-full">
                            <div
                              className="bg-chart-1 h-full rounded-full"
                              style={{ width: `${(item.projectCount / maxCount) * 100}%` }}
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </SectionCard>

              <LegendDonutCard
                className="md:col-span-2 xl:col-span-1"
                title={t("portfolio.customerCard.title")}
                titleIcon={Building2}
                ariaLabel={t("portfolio.customerCard.title")}
                rows={customerRows}
                center={totalCenter}
              />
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
                    value={portfolioMoney(data!.financialOverview.totalContractValue)}
                  />
                  <FinanceRow
                    icon={ChartColumnIncreasing}
                    label={t("portfolio.financeCard.revenue")}
                    value={portfolioMoney(data!.financialOverview.totalRecognizedRevenue)}
                  />
                  <FinanceRow
                    icon={Coins}
                    label={t("portfolio.financeCard.cost")}
                    value={portfolioMoney(data!.financialOverview.totalCost)}
                  />
                  <FinanceRow
                    icon={Percent}
                    label={t("portfolio.financeCard.grossProfit")}
                    value={
                      data!.financialOverview.grossProfit === null
                        ? t("portfolio.financeCard.noData")
                        : `${formatVndCurrency(data!.financialOverview.grossProfit)} (${formatDecimal(data!.financialOverview.grossMarginPercent ?? 0)}%)`
                    }
                  />
                  {data!.financialOverview.missingFinancialDataCount > 0 && (
                    <p className="text-muted-foreground flex items-center gap-1.5 pt-1 text-xs">
                      <TriangleAlert aria-hidden className="text-warning size-3.5 shrink-0" />
                      {t("portfolio.financeCard.missingFinance", {
                        count: data!.financialOverview.missingFinancialDataCount,
                      })}
                    </p>
                  )}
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
                  labels={trend.map((point) => point.label)}
                  height={224}
                  bars={[
                    {
                      label: t("portfolio.pnlCard.revenue"),
                      color: "var(--chart-1)",
                      values: trend.map((point) => point.revenue),
                    },
                    {
                      label: t("portfolio.pnlCard.cost"),
                      color: "var(--chart-2)",
                      values: trend.map((point) => point.cost),
                    },
                  ]}
                  lines={[
                    {
                      label: t("portfolio.pnlCard.profit"),
                      color: "var(--chart-4)",
                      values: trend.map((point) => point.profit),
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
