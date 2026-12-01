"use client";

import { useQueries, useQuery } from "@tanstack/react-query";
import { ChartPie, ReceiptText } from "lucide-react";
import { useTranslations } from "next-intl";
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

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-[1.8fr_1fr_1fr_1.5fr]">
            <RevenueProfitCard
              monthlyTrend={overview!.monthlyTrend}
              className="md:col-span-2 xl:col-span-1"
            />
            <StructureDonutCard
              titleIcon={ChartPie}
              title={t("revenueStructure.title")}
              centerLabel={t("revenueStructure.center")}
              items={extra!.revenueStructure}
              colors={REVENUE_COLORS}
            />
            <StructureDonutCard
              titleIcon={ReceiptText}
              title={t("costStructure.title")}
              centerLabel={t("costStructure.center")}
              items={extra!.costStructure}
              colors={COST_COLORS}
            />
            <BusinessByFieldCard
              overview={overview!}
              portfolio={portfolio!}
              extra={extra!}
              className="md:col-span-2 xl:col-span-1"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-[1.2fr_1.4fr_1fr]">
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
