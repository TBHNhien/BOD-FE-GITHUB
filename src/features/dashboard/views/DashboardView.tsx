"use client";

import { useQueries, useQuery } from "@tanstack/react-query";
import { Briefcase, ChartPie, Landmark, ReceiptText, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  companyExpenseQueries,
  resolveExpenseCategoryColor,
  toAmountNumber,
} from "@/features/company-expenses";
import { usePermissions } from "@/shared/auth/use-permissions";
import { DashboardSkeleton, ErrorState, FilterPillSelect, Page } from "@/shared/components";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { PATHS } from "@/shared/config/paths";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { AccountingBctcCard } from "../components/executive/AccountingBctcCard";
import { AccountingFundsCard } from "../components/executive/AccountingFundsCard";
import { AccountingPlannedExpenseCard } from "../components/executive/AccountingPlannedExpenseCard";
import { BusinessByFieldCard } from "../components/executive/BusinessByFieldCard";
import { BusinessCustomerPulseCard } from "../components/executive/BusinessCustomerPulseCard";
import { CashCollectionCard } from "../components/executive/CashCollectionCard";
import { ExecutiveKpiGrid } from "../components/executive/ExecutiveKpiGrid";
import { FinancialTrendCard } from "../components/executive/FinancialTrendCard";
import { GrowthVsPreviousCard } from "../components/executive/GrowthVsPreviousCard";
import { HrCostSummaryCard, HrOverviewCard } from "../components/executive/HrOverviewSummaryCards";
import { OverviewGroup } from "../components/OverviewGroupHeader";
import { ProfitabilitySummaryCard } from "../components/executive/ProfitabilitySummaryCard";
import { RevenueProfitCard } from "../components/executive/RevenueProfitCard";
import { StructureDonutCard } from "../components/executive/StructureDonutCard";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { executiveExtraQuery } from "../queries/executive.queries";
import { generalQueries } from "../queries/general.queries";
import { hrQueries } from "../queries/hr.queries";
import { shiftQuarter } from "../utils/dashboard-period.utils";
import { resolveHrPersonnelCost } from "../utils/hr-cost.utils";
import {
  deriveExecutiveFinance,
  deriveExecutiveRevenueStructure,
  deriveProfitabilityFromEntry,
} from "../utils/profitability.utils";

const REVENUE_COLORS = ["var(--chart-1)", "var(--chart-4)", "var(--chart-5)"] as const;
const COST_COLORS = [
  "var(--chart-1)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--muted-foreground)",
] as const;

/**
 * 1.1 Tổng quan điều hành — bố cục 3 nhóm phân cấp chính/phụ theo BOD Business Vision:
 * 1. Sức khỏe tài chính (CHÍNH: kết quả hoạt động và kế toán & dòng tiền)
 * 2. Nhân sự (PHỤ: ưu tiên chi phí nhân sự từ Nhập số liệu → BE `PERSONNEL`)
 * 3. Kinh doanh (PHỤ: Dự án, SaaS, Khách hàng — tái dùng dữ liệu màn 1.3)
 */
export const DashboardView = () => {
  const t = useTranslations("overview.executive");
  const tPeriod = useTranslations("dashboard");
  const { params, setParams, setPeriod, filterParams, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams();

  const [overviewQuery, portfolioQuery, hrQuery, generalQuery] = useQueries({
    queries: [
      dashboardQueries.overview(filterParams),
      dashboardQueries.portfolio(filterParams),
      hrQueries.detail(filterParams),
      generalQueries.mock(filterParams),
    ],
  });
  const extraQuery = useQuery(executiveExtraQuery(filterParams));

  // Cơ cấu chi phí: lấy từ khoản chi phí doanh nghiệp đã nhập (6.3); chưa có số liệu → giữ dữ liệu mẫu.
  const { can } = usePermissions();
  const expenseSummary = useQuery({
    ...companyExpenseQueries.summary(
      params.period === "quarter"
        ? { year: params.year, quarter: params.quarter }
        : { year: params.year },
    ),
    enabled: can("CompanyExpense.ReadAll"),
  });
  const realCost = expenseSummary.data;
  const hasRealCost = Boolean(realCost) && realCost!.totals.totalAmount !== null;
  const realOpexVnd = hasRealCost ? toAmountNumber(realCost!.totals.totalAmount) : null;

  const costItems = hasRealCost
    ? realCost!.byCategory.map((c) => ({
        key: String(c.categoryId),
        label: c.categoryName,
        valueBillion: toAmountNumber(c.totals.totalAmount) / 1e9,
        percent: c.sharePercent ?? 0,
      }))
    : undefined;

  const realPersonnel = hasRealCost
    ? realCost!.byCategory.find((c) => c.categoryCode === "PERSONNEL")
    : undefined;
  const hasRealPersonnel = Boolean(realPersonnel) && realPersonnel!.totals.totalAmount !== null;
  const bePersonnelVnd = hasRealPersonnel
    ? toAmountNumber(realPersonnel!.totals.totalAmount)
    : null;
  const bePersonnelSharePercent = hasRealPersonnel ? (realPersonnel!.sharePercent ?? 0) : null;

  // Chỉ dữ liệu nhóm chính chặn cả trang; Nhân sự / Kinh doanh (nhóm phụ) lỗi hay chậm thì chỉ ảnh hưởng nhóm đó.
  const isLoading = overviewQuery.isLoading || portfolioQuery.isLoading || extraQuery.isLoading;
  const error = overviewQuery.error ?? portfolioQuery.error ?? extraQuery.error;
  const overview = overviewQuery.data;
  const portfolio = portfolioQuery.data;
  const extra = extraQuery.data;
  const hrData = hrQuery.data;
  const generalData = generalQuery.data;

  const refetchAll = () => {
    void overviewQuery.refetch();
    void portfolioQuery.refetch();
    void extraQuery.refetch();
  };

  // "So với": kỳ liền trước của kỳ đang chọn.
  const previous =
    params.period === "quarter"
      ? shiftQuarter({ year: params.year, quarter: params.quarter }, -1)
      : { year: params.year - 1, quarter: 4 };
  const compareLabel =
    params.period === "quarter"
      ? tPeriod("quarterLabel", { quarter: previous.quarter, year: previous.year })
      : tPeriod("yearLabel", { year: previous.year });

  const hasAllData = Boolean(overview) && Boolean(portfolio) && Boolean(extra);

  const effectiveFinance = hasAllData
    ? deriveExecutiveFinance(overview!.financialPerformance, extra!, realOpexVnd)
    : null;

  const profitability = hasAllData
    ? deriveProfitabilityFromEntry(
        overview!.financialPerformance.revenue,
        extra!.enteredFinance,
        realOpexVnd,
      )
    : null;

  const revenueStructure = hasAllData
    ? deriveExecutiveRevenueStructure(
        overview!.financialPerformance.revenue,
        extra!.enteredFinance,
        {
          project: t("business.projects"),
          saas: t("business.saas"),
          service: extra!.revenueStructure[2]?.label ?? "Dịch vụ khác",
        },
      )
    : null;

  const hrCostResolved = resolveHrPersonnelCost({
    entered: hrData?.personnelCost,
    bePersonnelVnd,
    bePersonnelSharePercent,
    beTotalCompanyExpenseVnd: realOpexVnd,
    effectiveRevenueVnd:
      effectiveFinance?.revenueVnd ?? overview?.financialPerformance.revenue ?? 0,
  });

  return (
    <Page
      titleIcon={OVERVIEW_ICONS.executive}
      title={t("pageTitle")}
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
            label={t("filters.compare")}
            value="previous"
            options={[{ value: "previous", label: compareLabel }]}
          />
        </div>
      }
    >
      {isLoading && <DashboardSkeleton />}
      {!isLoading && Boolean(error) && <ErrorState error={error} onRetry={refetchAll} />}
      {!isLoading &&
        !error &&
        hasAllData &&
        effectiveFinance &&
        profitability &&
        revenueStructure && (
          <div className="space-y-7">
            {/* Sức khỏe tài chính (NHÓM CHÍNH) */}
            <OverviewGroup title={t("groups.financeAccounting")} icon={Landmark} tier="primary">
              <div className="space-y-5">
                <ExecutiveKpiGrid
                  overview={overview!}
                  portfolio={portfolio!}
                  effectiveFinance={effectiveFinance}
                />

                <ProfitabilitySummaryCard data={profitability} />

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)_minmax(0,1fr)]">
                  <RevenueProfitCard
                    monthlyTrend={overview!.monthlyTrend}
                    className="md:col-span-2 xl:col-span-1"
                  />
                  <StructureDonutCard
                    titleIcon={ChartPie}
                    title={t("revenueStructure.title")}
                    centerLabel={t("revenueStructure.center")}
                    items={revenueStructure.items}
                    colors={REVENUE_COLORS}
                    mock={revenueStructure.dataStatus !== "actual"}
                  />
                  <StructureDonutCard
                    titleIcon={ReceiptText}
                    title={t("costStructure.title")}
                    centerLabel={t("costStructure.center")}
                    items={costItems ?? extra!.costStructure}
                    colors={
                      realCost && costItems
                        ? realCost.byCategory.map((c) =>
                            resolveExpenseCategoryColor(c.categoryId, c.categoryCode),
                          )
                        : COST_COLORS
                    }
                    mock={!costItems}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
                  <FinancialTrendCard trend={extra!.yearlyTrend} />
                  <GrowthVsPreviousCard
                    effectiveFinance={effectiveFinance}
                    growth={extra!.growth}
                  />
                </div>

                {/* Kế toán & dòng tiền: BCTC, dự chi, công nợ, quỹ */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <AccountingBctcCard data={extra!.accounting.bctc} />
                  <AccountingPlannedExpenseCard data={extra!.accounting.plannedExpenses} />
                  <CashCollectionCard
                    receivables={extra!.receivables}
                    beContractPipelineVnd={portfolio!.summary.totalPipelineRevenue}
                  />
                  <AccountingFundsCard data={extra!.accounting.funds} />
                </div>
              </div>
            </OverviewGroup>

            {/* Nhân sự & Kinh doanh (NHÓM PHỤ — đặt cạnh nhau trên desktop) */}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
              <OverviewGroup
                title={t("groups.hr")}
                icon={Users}
                tier="secondary"
                actionHref={PATHS.OVERVIEW.HR}
                actionLabel={t("groups.viewDetails")}
              >
                {Boolean(hrQuery.error) && (
                  <ErrorState error={hrQuery.error} onRetry={() => void hrQuery.refetch()} />
                )}
                {Boolean(hrData) && (
                  <HrOverviewCard
                    data={hrData!}
                    revenueVnd={
                      effectiveFinance?.revenueVnd ?? overview?.financialPerformance.revenue ?? 0
                    }
                  />
                )}
                <HrCostSummaryCard
                  amountVnd={hrCostResolved.amountVnd}
                  shareOfTotalCostPercent={hrCostResolved.shareOfTotalCostPercent}
                  shareOfRevenuePercent={hrCostResolved.shareOfRevenuePercent}
                  dataStatus={hrCostResolved.dataStatus}
                />
              </OverviewGroup>

              <OverviewGroup
                title={t("groups.business")}
                icon={Briefcase}
                tier="secondary"
                actionHref={PATHS.OVERVIEW.GENERAL}
                actionLabel={t("groups.viewDetails")}
              >
                <BusinessByFieldCard
                  overview={overview!}
                  portfolio={portfolio!}
                  extra={extra!}
                  effectiveRevenueVnd={effectiveFinance.revenueVnd}
                />
                {Boolean(generalQuery.error) && (
                  <ErrorState
                    error={generalQuery.error}
                    onRetry={() => void generalQuery.refetch()}
                  />
                )}
                {Boolean(generalData) && (
                  <BusinessCustomerPulseCard
                    data={generalData!}
                    beProjectRevenueVnd={overview!.financialPerformance.revenue}
                  />
                )}
              </OverviewGroup>
            </div>
          </div>
        )}
    </Page>
  );
};
