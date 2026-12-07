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
import { formatDecimal } from "@/shared/utils/format.utils";
import { shortCompanyName } from "@/shared/utils/label.utils";
import { LegendDonutCard } from "../components/LegendDonutCard";
import { PortfolioFinanceGroup } from "../components/PortfolioFinanceGroup";
import { PortfolioProjectCard } from "../components/PortfolioProjectCard";
import { FEATURED_TAB_VALUES, type FeaturedTabUi } from "../constants/project-dashboard.constants";
import { pbQueries } from "../queries/project-base.queries";
import type {
  ProjectDashboardFilter,
  ProjectDashboardFinancialGroup,
} from "../types/project-dashboard.type";
import { toBillionOrNull } from "../utils/project-dashboard.utils";

const filterParsers = {
  featuredTab: parseAsStringLiteral(FEATURED_TAB_VALUES).withDefault("ALL"),
  salesUserId: parseAsString.withDefault(""),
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
      isDigitalTransformation: false,
      ...(params.salesUserId ? { salesUserId: Number(params.salesUserId) } : {}),
    }),
    [periodParams.period, periodParams.year, activeMonth, params.featuredTab, params.salesUserId],
  );

  const lookups = useQuery(projectQueries.lookups());

  const query = useQuery(pbQueries.dashboard(dashboardFilter));
  const data = query.data;

  // KPI và biểu đồ Doanh Thu – Chi Phí – Lợi Nhuận cùng lấy từ MỘT response `projects/dashboard`
  // (FE_PROJECT_DASHBOARD_DATA_FIX_CONTRACT §1): không ghép sổ Executive. Tháng chưa có số giữ `null` → không vẽ.
  const financial = data?.financialOverview;
  const financeGroups: ProjectDashboardFinancialGroup[] = [];
  if (financial) {
    financeGroups.push(...(financial.byCurrency.length > 0 ? financial.byCurrency : [financial]));
  }
  const isMultiCurrency = financial?.currency === "MULTI";
  const trend = (data?.financialTrend ?? []).map((point) => ({
    // Nhãn BE trả (T11/2026); ComboChart tự rút gọn về T11 khi cùng một năm.
    label: point.label,
    revenue: toBillionOrNull(point.revenue),
    cost: toBillionOrNull(point.cost),
    profit: toBillionOrNull(point.profit),
  }));
  const hasTrendData = trend.some(
    (point) => point.revenue !== null || point.cost !== null || point.profit !== null,
  );
  // Nhiều loại tiền: BE không có điểm biểu đồ theo từng loại, không cộng gộp → chỉ ghi chú.
  let trendNote: string | null = null;
  if (isMultiCurrency) trendNote = t("portfolio.pnlCard.multiCurrency");
  else if (!hasTrendData) trendNote = t("portfolio.pnlCard.noData");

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
    averageProfitMarginPercent: null,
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
                <div className="space-y-3">
                  {financeGroups.map((group) => (
                    <PortfolioFinanceGroup
                      key={group.currency}
                      group={group}
                      showCurrency={financeGroups.length > 1}
                    />
                  ))}
                </div>
              </SectionCard>

              <SectionCard
                className="lg:col-span-7 xl:col-span-8"
                title={t("portfolio.pnlCard.title")}
                titleIcon={ChartColumnIncreasing}
              >
                {trendNote ? (
                  <p className="text-muted-foreground py-10 text-center text-sm">{trendNote}</p>
                ) : (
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
                )}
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
                {financial?.hasMonthlyCostSource === false && !trendNote && (
                  <p className="text-muted-foreground mt-2 text-center text-xs">
                    {t("portfolio.pnlCard.noMonthlyCost")}
                  </p>
                )}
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
