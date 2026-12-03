"use client";

import { useQuery } from "@tanstack/react-query";
import { CalendarDays, ChartPie } from "lucide-react";
import { useTranslations } from "next-intl";
import { companyExpenseQueries, toAmountNumber } from "@/features/company-expenses";
import { orgChartQueries } from "@/features/org-chart";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  DashboardSkeleton,
  EmptyState,
  ErrorState,
  FilterPillSelect,
  Page,
  Skeleton,
} from "@/shared/components";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { HrCostSummaryCard } from "../components/executive/HrOverviewSummaryCards";
import { HrCostBreakdownCard } from "../components/hr/HrCostBreakdownCard";
import { HrDonutCard } from "../components/hr/HrDonutCard";
import { HrHighlightsCard } from "../components/hr/HrHighlightsCard";
import { HrHiresLeaversCard } from "../components/hr/HrHiresLeaversCard";
import { HrKpiStrip } from "../components/hr/HrKpiStrip";
import { HrOrgChartCard } from "../components/hr/HrOrgChartCard";
import { HrTurnoverCard } from "../components/hr/HrTurnoverCard";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { executiveExtraQuery } from "../queries/executive.queries";
import { hrQueries } from "../queries/hr.queries";
import { shiftQuarter } from "../utils/dashboard-period.utils";
import { resolveHrPersonnelCost } from "../utils/hr-cost.utils";
import { deriveExecutiveFinance } from "../utils/profitability.utils";

/** Màu 3 nhóm thâm niên: xanh lá, xanh dương, cam. */
const TENURE_COLORS = ["var(--chart-1)", "var(--chart-4)", "var(--chart-2)"] as const;

/**
 * 1.2 Nhân sự:
 * - Nhân sự (CHÍNH): KPI strip, biến động, tuyển dụng/nghỉ việc, phòng ban & thâm niên, điểm nhấn (từ Nhập số liệu).
 * - Chi phí nhân sự (PHỤ): ưu tiên `hr.personnelCost` đã nhập → `CompanyExpense(PERSONNEL)` → "—".
 * - Cơ cấu tổ chức (PHỤ): Org Chart.
 */
export const HrView = () => {
  const t = useTranslations("overview.hr");
  const tFilters = useTranslations("overview.executive.filters");
  const tPeriod = useTranslations("dashboard");
  const tTenure = useTranslations("overview.hr.tenures");
  const { can } = usePermissions();
  const { params, setParams, setPeriod, filterParams, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams();

  // Nhóm chính: chỉ dữ liệu nhân sự chặn cả trang.
  const query = useQuery(hrQueries.detail(filterParams));
  const data = query.data;

  // Nhóm phụ (Chi phí nhân sự): chạy song song và KHÔNG chặn cả trang khi chậm hoặc lỗi.
  const canReadExpense = can("CompanyExpense.ReadAll");
  const expenseSummary = useQuery({
    ...companyExpenseQueries.summary(
      params.period === "quarter"
        ? { year: params.year, quarter: params.quarter }
        : { year: params.year },
    ),
    enabled: canReadExpense,
  });
  const canReadOrg = can("OrgUnit.Read");
  const orgTreeQuery = useQuery({
    ...orgChartQueries.tree({ includeInactive: false }),
    enabled: canReadOrg,
  });
  const overviewQuery = useQuery(dashboardQueries.overview(filterParams));
  const extraQuery = useQuery(executiveExtraQuery(filterParams));

  const realCost = expenseSummary.data;
  const hasRealCost = Boolean(realCost) && realCost!.totals.totalAmount !== null;
  const realTotalExpenseVnd = hasRealCost ? toAmountNumber(realCost!.totals.totalAmount) : null;
  const realPersonnel = hasRealCost
    ? realCost!.byCategory.find((c) => c.categoryCode === "PERSONNEL")
    : undefined;
  const hasRealPersonnel = Boolean(realPersonnel) && realPersonnel!.totals.totalAmount !== null;
  const bePersonnelVnd = hasRealPersonnel
    ? toAmountNumber(realPersonnel!.totals.totalAmount)
    : null;
  const bePersonnelSharePercent = hasRealPersonnel ? (realPersonnel!.sharePercent ?? 0) : null;

  const effectiveRevenueVnd =
    overviewQuery.data && extraQuery.data
      ? deriveExecutiveFinance(
          overviewQuery.data.financialPerformance,
          extraQuery.data,
          realTotalExpenseVnd,
        ).revenueVnd
      : (overviewQuery.data?.financialPerformance.revenue ?? 0);

  const hrCostResolved = resolveHrPersonnelCost({
    entered: data?.personnelCost,
    bePersonnelVnd,
    bePersonnelSharePercent,
    beTotalCompanyExpenseVnd: realTotalExpenseVnd,
    effectiveRevenueVnd,
  });

  const isCostLoading =
    (canReadExpense && expenseSummary.isLoading) || overviewQuery.isLoading || extraQuery.isLoading;
  const costError =
    (canReadExpense ? expenseSummary.error : null) ??
    (hrCostResolved.amountVnd === null ? extraQuery.error : null);
  const refetchCost = () => {
    if (canReadExpense) void expenseSummary.refetch();
    void overviewQuery.refetch();
    void extraQuery.refetch();
  };

  const headcount = data?.kpis.find((k) => k.key === "headcount")?.value ?? 0;
  // Hiệu suất = doanh thu kỳ / quân số cuối kỳ; thiếu một trong hai thì không hiện ô này.
  const kpis = data
    ? headcount > 0 && effectiveRevenueVnd > 0
      ? [
          ...data.kpis,
          {
            key: "productivity" as const,
            value: Math.round(effectiveRevenueVnd / headcount),
            delta: null,
            deltaUnit: "none" as const,
          },
        ]
      : data.kpis
    : [];

  // "So với": kỳ liền trước của kỳ đang chọn.
  const previous =
    params.period === "quarter"
      ? shiftQuarter({ year: params.year, quarter: params.quarter }, -1)
      : { year: params.year - 1, quarter: 4 };
  const compareLabel =
    params.period === "quarter"
      ? tPeriod("quarterLabel", { quarter: previous.quarter, year: previous.year })
      : tPeriod("yearLabel", { year: previous.year });

  return (
    <Page
      titleIcon={OVERVIEW_ICONS.hr}
      title={t("title")}
      actions={
        <div className="flex flex-wrap items-center gap-3">
          <DashboardPeriodFilter
            variant="pill"
            hideLabel
            params={params}
            canStepNext={canStepNext}
            onPeriodChange={setPeriod}
            onStep={stepPeriod}
            onSelectQuarter={(year, quarter) => void setParams({ year, quarter })}
            onSelectYear={(year) => void setParams({ year })}
            onGoCurrent={goToCurrent}
          />
          <FilterPillSelect
            label={tFilters("compare")}
            value="previous"
            options={[{ value: "previous", label: compareLabel }]}
          />
        </div>
      }
    >
      {query.isLoading && <DashboardSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(data) && (
        <div className="space-y-7">
          {/* Khối chính: Nhân sự */}
          <div className="space-y-5">
            {!data!.hasData && (
              <EmptyState title={t("noData.title")} description={t("noData.description")} />
            )}
            <HrKpiStrip kpis={kpis} />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
              <HrTurnoverCard monthly={data!.monthly} />
              <HrHiresLeaversCard data={data!.hiresLeavers} period={params.period} />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.25fr)]">
              <HrDonutCard
                titleIcon={ChartPie}
                sortDesc
                title={t("structure.title")}
                subtitle={t("structure.subtitle")}
                centerLabel={t("structure.center")}
                ariaLabel={t("structure.aria")}
                rows={data!.departments.map((row) => ({ ...row, label: row.name }))}
              />
              <HrDonutCard
                titleIcon={CalendarDays}
                title={t("tenures.title")}
                subtitle={t("tenures.subtitle")}
                centerLabel={t("structure.center")}
                ariaLabel={t("tenures.aria")}
                rows={data!.tenures.map((row) => ({ ...row, label: tTenure(row.code) }))}
                palette={TENURE_COLORS}
                detail="countPercent"
              />
              <HrHighlightsCard data={data!.highlights} className="md:col-span-2 xl:col-span-1" />
            </div>
          </div>

          {/* Khối phụ: Chi phí nhân sự */}
          <div className="space-y-5">
            {Boolean(costError) && <ErrorState error={costError} onRetry={refetchCost} />}
            {!costError && isCostLoading && (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <Skeleton className="h-44 w-full rounded-2xl" />
                <Skeleton className="h-44 w-full rounded-2xl" />
              </div>
            )}
            {!costError && !isCostLoading && (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <HrCostSummaryCard
                  amountVnd={hrCostResolved.amountVnd}
                  shareOfTotalCostPercent={hrCostResolved.shareOfTotalCostPercent}
                  shareOfRevenuePercent={hrCostResolved.shareOfRevenuePercent}
                  dataStatus={hrCostResolved.dataStatus}
                />
                <HrCostBreakdownCard
                  entered={data!.personnelCost}
                  fallbackBePersonnelVnd={bePersonnelVnd}
                  headcount={headcount}
                  period={params.period}
                  ratios={data!.costBreakdown}
                />
              </div>
            )}
          </div>

          {canReadOrg ? (
            <HrOrgChartCard
              roots={orgTreeQuery.data}
              isLoading={orgTreeQuery.isPending}
              error={orgTreeQuery.error}
              onRetry={() => void orgTreeQuery.refetch()}
            />
          ) : null}
        </div>
      )}
    </Page>
  );
};
