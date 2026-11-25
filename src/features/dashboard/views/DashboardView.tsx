"use client";

import { useQueries } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { DashboardSkeleton, ErrorState, Page } from "@/shared/components";
import { DashboardKpiRow } from "../components/DashboardKpiRow";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { EcosystemSummaryCards } from "../components/EcosystemSummaryCards";
import { FinancialPerformanceCard } from "../components/FinancialPerformanceCard";
import { PriorityPortfolioCard } from "../components/PriorityPortfolioCard";
import { ProfitMarginCard } from "../components/ProfitMarginCard";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";

export const DashboardView = () => {
  const t = useTranslations("dashboard");
  const { params, setParams, setPeriod, filterParams, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams();

  const [overviewQuery, portfolioQuery] = useQueries({
    queries: [dashboardQueries.overview(filterParams), dashboardQueries.portfolio(filterParams)],
  });

  const isLoading = overviewQuery.isLoading || portfolioQuery.isLoading;
  const error = overviewQuery.error ?? portfolioQuery.error;
  const overview = overviewQuery.data;
  const portfolio = portfolioQuery.data;

  const refetchAll = () => {
    void overviewQuery.refetch();
    void portfolioQuery.refetch();
  };

  return (
    <Page
      title={t("title")}
      subtitle={t("subtitle")}
      actions={
        <DashboardPeriodFilter
          params={params}
          canStepNext={canStepNext}
          onPeriodChange={setPeriod}
          onStep={stepPeriod}
          onSelectQuarter={(year, quarter) => void setParams({ year, quarter })}
          onSelectYear={(year) => void setParams({ year })}
          onGoCurrent={goToCurrent}
        />
      }
    >
      {isLoading && <DashboardSkeleton />}
      {!isLoading && Boolean(error) && <ErrorState error={error} onRetry={refetchAll} />}
      {!isLoading && !error && Boolean(overview) && Boolean(portfolio) && (
        <div className="space-y-7">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <FinancialPerformanceCard
              finance={overview!.financialPerformance}
              monthlyTrend={overview!.monthlyTrend}
            />
            <ProfitMarginCard margin={overview!.profitMargin} />
          </div>

          <DashboardKpiRow
            projectsKpi={overview!.projectsKpi}
            saasProductsKpi={overview!.saasProductsKpi}
            partnersKpi={overview!.partnersKpi}
          />

          <PriorityPortfolioCard summary={portfolio!.summary} projects={portfolio!.projects} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <EcosystemSummaryCards
              products={portfolio!.saasProducts}
              partners={portfolio!.featuredPartners}
              partnerTotal={overview!.partnersKpi.totalCount}
              coverage={portfolio!.ecosystemCoverage}
            />
          </div>
        </div>
      )}
    </Page>
  );
};
