"use client";

import { useQueries, useQuery } from "@tanstack/react-query";
import { ChartPie, ReceiptText } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  companyExpenseQueries,
  EXPENSE_CATEGORY_COLORS,
  toAmountNumber,
} from "@/features/company-expenses";
import { usePermissions } from "@/shared/auth/use-permissions";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { DashboardSkeleton, ErrorState, FilterPillSelect, Page } from "@/shared/components";
import { BusinessByFieldCard } from "../components/executive/BusinessByFieldCard";
import { CashCollectionCard } from "../components/executive/CashCollectionCard";
import { ExecutiveKpiGrid } from "../components/executive/ExecutiveKpiGrid";
import { FinancialTrendCard } from "../components/executive/FinancialTrendCard";
import { GrowthVsPreviousCard } from "../components/executive/GrowthVsPreviousCard";
import { RevenueProfitCard } from "../components/executive/RevenueProfitCard";
import { StructureDonutCard } from "../components/executive/StructureDonutCard";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { executiveExtraQuery } from "../queries/executive.queries";
import { shiftQuarter } from "../utils/dashboard-period.utils";

const REVENUE_COLORS = ["var(--chart-1)", "var(--chart-4)", "var(--chart-5)"] as const;
const COST_COLORS = [
  "var(--chart-1)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--muted-foreground)",
] as const;

/**
 * 1.1 Tổng quan Điều hành & Tài chính (ảnh 1-TQ-ref, 01/12/2026). Khối THẬT từ BE: 5 KPI đầu, doanh thu – lợi nhuận
 * theo tháng, dự án triển khai; khối MẪU viền đứt vàng (xem `BE-data-gap-phan-he-1-tong-quan.md`).
 */
export const DashboardView = () => {
  const t = useTranslations("overview.executive");
  const tPeriod = useTranslations("dashboard");
  const { params, setParams, setPeriod, filterParams, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams();

  const [overviewQuery, portfolioQuery] = useQueries({
    queries: [dashboardQueries.overview(filterParams), dashboardQueries.portfolio(filterParams)],
  });
  const extraQuery = useQuery(executiveExtraQuery());

  // Cơ cấu chi phí: lấy từ khoản chi phí doanh nghiệp đã nhập (6.3); chưa có số liệu → giữ dữ liệu mẫu.
  const tExpense = useTranslations("companyExpenses");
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
  const costItems = hasRealCost
    ? realCost!.byCategory.map((c) => ({
        key: c.category,
        label: tExpense(`category.${c.category}`),
        valueBillion: toAmountNumber(c.totals.totalAmount) / 1e9,
        percent: c.sharePercent ?? 0,
      }))
    : undefined;

  const isLoading = overviewQuery.isLoading || portfolioQuery.isLoading || extraQuery.isLoading;
  const error = overviewQuery.error ?? portfolioQuery.error ?? extraQuery.error;
  const overview = overviewQuery.data;
  const portfolio = portfolioQuery.data;
  const extra = extraQuery.data;

  const refetchAll = () => {
    void overviewQuery.refetch();
    void portfolioQuery.refetch();
    void extraQuery.refetch();
  };

  // "So với": kỳ liền trước của kỳ đang chọn — đúng kỳ BE dùng để tính mức tăng.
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
      titleIcon={OVERVIEW_ICONS.executive}
      title={t("pageTitle")}
      subtitle={t("pageSubtitle")}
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
      {!isLoading && !error && Boolean(overview) && Boolean(portfolio) && Boolean(extra) && (
        <div className="space-y-5">
          <ExecutiveKpiGrid overview={overview!} portfolio={portfolio!} extra={extra!} />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.5fr)]">
            <RevenueProfitCard
              monthlyTrend={overview!.monthlyTrend}
              className="md:col-span-2 lg:order-1 lg:col-span-1 2xl:order-none"
            />
            <StructureDonutCard
              titleIcon={ChartPie}
              title={t("revenueStructure.title")}
              centerLabel={t("revenueStructure.center")}
              items={extra!.revenueStructure}
              colors={REVENUE_COLORS}
              className="lg:order-3 2xl:order-none"
            />
            <StructureDonutCard
              titleIcon={ReceiptText}
              title={t("costStructure.title")}
              centerLabel={t("costStructure.center")}
              items={costItems ?? extra!.costStructure}
              colors={
                realCost && costItems
                  ? realCost.byCategory.map((c) => EXPENSE_CATEGORY_COLORS[c.category])
                  : COST_COLORS
              }
              mock={!costItems}
              className="lg:order-4 2xl:order-none"
            />
            <BusinessByFieldCard
              overview={overview!}
              portfolio={portfolio!}
              extra={extra!}
              className="md:col-span-2 lg:order-2 lg:col-span-1 2xl:order-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1.35fr)_minmax(0,1fr)] 2xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1.4fr)_minmax(0,1fr)]">
            <CashCollectionCard receivables={extra!.receivables} />
            <FinancialTrendCard trend={extra!.yearlyTrend} />
            <GrowthVsPreviousCard
              finance={overview!.financialPerformance}
              growth={extra!.growth}
              className="lg:col-span-2 xl:col-span-1"
            />
          </div>
        </div>
      )}
    </Page>
  );
};
