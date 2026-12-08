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
  MapPin,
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
import { dxRevenueQueries, fromOverviewPeriod } from "@/features/digital-transform-revenue";
import { projectQueries, useProjectScope } from "@/features/projects";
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
import { usePermissions } from "@/shared/auth/use-permissions";
import { formatDecimal, formatVndCurrency } from "@/shared/utils/format.utils";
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
  province: parseAsString.withDefault(""),
};

export const ProjectPortfolioView = () => {
  const t = useTranslations("projectBase");
  const { isDx, isDigitalTransformation } = useProjectScope();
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

  const dashboardFilter = useMemo(
    (): ProjectDashboardFilter => ({
      periodType: periodParams.period === "month" ? "Month" : "Year",
      year: periodParams.year,
      ...(periodParams.period === "month" ? { month: activeMonth } : {}),
      featuredTab: params.featuredTab,
      featuredLimit: 12,
      isDigitalTransformation,
      ...(isDx && params.province ? { provinceId: Number(params.province) } : {}),
      ...(params.salesUserId ? { salesUserId: Number(params.salesUserId) } : {}),
    }),
    [
      periodParams.period,
      periodParams.year,
      activeMonth,
      params.featuredTab,
      params.salesUserId,
      params.province,
      isDigitalTransformation,
      isDx,
    ],
  );

  // Cơ cấu doanh thu theo tỉnh: API Project chưa có số này nên vẫn đọc `/digital-transformation/summary`
  // (cần `DigitalTransformationRevenue.Read`; thiếu quyền thì ẩn thẻ).
  const provinceRevenue = useQuery({
    ...dxRevenueQueries.summary(
      fromOverviewPeriod({
        period: periodParams.period,
        year: periodParams.year,
        month: periodParams.month,
        quarter: periodParams.quarter,
      }),
    ),
    enabled: isDx && can("DigitalTransformationRevenue.Read"),
  });
  const lookups = useQuery(projectQueries.lookups({ isDigitalTransformation }));
  // Tỉnh/Thành chỉ có ở nhóm Chuyển đổi số (tỉnh của khách hàng chính).
  const provinces = useQuery({ ...dxRevenueQueries.provinces(), enabled: isDx });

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

  // Chuyển đổi số: gộp dự án theo Tỉnh/Thành của khách hàng chính (BE không trả tỉnh ở từng dự án nổi bật
  // nên tra qua lookups khách hàng theo `customerPartnerId`). Dự án chưa có tỉnh xếp cuối.
  const provinceByCustomer = new Map(
    (lookups.data?.customers ?? []).map((customer) => [customer.id, customer.provinceName ?? null]),
  );
  const featuredItems = data?.featuredProjects.items ?? [];
  const featuredGroups = (() => {
    if (!isDx) return [{ key: "all", province: null, items: featuredItems }];
    const groups = new Map<string, typeof featuredItems>();
    for (const project of featuredItems) {
      const province =
        (project.customerPartnerId !== null
          ? provinceByCustomer.get(project.customerPartnerId)
          : null) ?? "";
      groups.set(province, [...(groups.get(province) ?? []), project]);
    }
    return [...groups.entries()]
      .sort(([a], [b]) => (a === "" ? 1 : b === "" ? -1 : a.localeCompare(b, "vi")))
      .map(([province, items]) => ({ key: province || "none", province, items }));
  })();

  const PROVINCE_TOP = 5;
  const provinceList = provinceRevenue.data?.provinces ?? [];
  const provinceRevenueRows = [
    ...provinceList.slice(0, PROVINCE_TOP).map((province) => ({
      label: province.provinceName,
      value: province.revenue,
      text: `${formatVndCurrency(province.revenue)} (${formatDecimal(province.percentage)}%)`,
    })),
    ...(provinceList.length > PROVINCE_TOP
      ? [
          {
            label: t("portfolio.provinceRevenueCard.other"),
            value: provinceList
              .slice(PROVINCE_TOP)
              .reduce((sum, province) => sum + province.revenue, 0),
            color: "var(--muted-foreground)",
            text: `${formatVndCurrency(
              provinceList.slice(PROVINCE_TOP).reduce((sum, province) => sum + province.revenue, 0),
            )} (${formatDecimal(
              provinceList
                .slice(PROVINCE_TOP)
                .reduce((sum, province) => sum + province.percentage, 0),
            )}%)`,
          },
        ]
      : []),
  ];
  const showProvinceRevenue = isDx && provinceRevenueRows.some((row) => row.value > 0);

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
      title={isDx ? t("portfolio.dxTitle") : t("portfolio.title")}
      actions={
        <div className="flex flex-wrap items-center gap-2.5">
          {isDx && (
            <FilterSelect
              value={params.province}
              onChange={(province) => void setParams({ province })}
              allLabel={t("allValue")}
              placeholder={t("provinceFilter")}
              options={(provinces.data ?? []).map((province) => ({
                value: String(province.id),
                label: province.name,
              }))}
              className="w-full sm:w-52"
            />
          )}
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
            {/* Đúng 3 biểu đồ tròn theo CEO 05/12: Tình Trạng · Lĩnh Vực · Khách Hàng (cùng tâm "Tổng dự án"). Chuyển đổi số bỏ Lĩnh Vực. */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              <LegendDonutCard
                title={t("portfolio.statusCard.title")}
                titleIcon={Activity}
                ariaLabel={t("portfolio.statusCard.aria")}
                rows={statusRows}
                center={totalCenter}
              />

              {showProvinceRevenue && (
                <LegendDonutCard
                  title={t("portfolio.provinceRevenueCard.title")}
                  titleIcon={MapPin}
                  ariaLabel={t("portfolio.provinceRevenueCard.aria")}
                  rows={provinceRevenueRows}
                  center={
                    <>
                      <span className="text-foreground max-w-full text-lg leading-tight font-extrabold tracking-tight break-words tabular-nums">
                        {formatVndCurrency(provinceRevenue.data?.totalRevenue ?? 0)}
                      </span>
                      <span className="text-muted-foreground text-xs">
                        {t("portfolio.provinceRevenueCard.center")}
                      </span>
                    </>
                  }
                />
              )}

              {!isDx && (
                <SectionCard
                  className="h-full"
                  title={t("portfolio.sectorCard.title")}
                  titleIcon={ChartPie}
                >
                  {data!.industryBreakdown.length === 0 ? (
                    <p className="text-muted-foreground text-xs">
                      {t("portfolio.sectorCard.empty")}
                    </p>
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
              )}

              <LegendDonutCard
                className={isDx && showProvinceRevenue ? undefined : "md:col-span-2 xl:col-span-1"}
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
                <div
                  className={
                    isDx ? "grid grid-cols-1 items-start gap-5 lg:grid-cols-2" : "space-y-5"
                  }
                >
                  {featuredGroups.map((group) => (
                    <section key={group.key} className="space-y-3">
                      {isDx && (
                        <h4 className="text-foreground flex items-center gap-1.5 text-sm font-bold">
                          <MapPin aria-hidden className="text-primary size-4" />
                          {t("portfolio.list.provinceGroup", {
                            province: group.province || t("portfolio.list.noProvince"),
                            count: group.items.length,
                          })}
                        </h4>
                      )}
                      <div className={isDx ? "space-y-4" : "grid grid-cols-1 gap-4 lg:grid-cols-2"}>
                        {group.items.map((project) => (
                          <PortfolioProjectCard key={project.id} project={project} />
                        ))}
                      </div>
                    </section>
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
