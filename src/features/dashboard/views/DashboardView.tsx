"use client";

import { useQueries, useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { DashboardSkeleton, ErrorState, Page } from "@/shared/components";
import { ActivitiesCard } from "../components/executive/ActivitiesCard";
import { AlertListCard } from "../components/executive/AlertListCard";
import { CashflowCard } from "../components/executive/CashflowCard";
import { ExecutiveKpiStrip } from "../components/executive/ExecutiveKpiStrip";
import { FlowStrip } from "../components/executive/FlowStrip";
import { GrowthCard } from "../components/executive/GrowthCard";
import { HrEfficiencyCard } from "../components/executive/HrEfficiencyCard";
import { PortfolioProgressCard } from "../components/executive/PortfolioProgressCard";
import { RevenueStructureCard } from "../components/executive/RevenueStructureCard";
import { SaasArrCard } from "../components/executive/SaasArrCard";
import { SalesFunnelCard } from "../components/executive/SalesFunnelCard";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { EcosystemSummaryCards } from "../components/EcosystemSummaryCards";
import { FinancialPerformanceCard } from "../components/FinancialPerformanceCard";
import { PriorityPortfolioCard } from "../components/PriorityPortfolioCard";
import { ProfitMarginCard } from "../components/ProfitMarginCard";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { executiveExtraQuery } from "../queries/executive.queries";

/** 1.1 Executive Dashboard — khối THẬT từ BE, khối MOCK đánh dấu "Dữ liệu mẫu" (xem `_draft/1.1-executive.md`). */
export const DashboardView = () => {
  const t = useTranslations("overview.executive");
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

  const levelLabels = {
    high: t("level.high"),
    medium: t("level.medium"),
    low: t("level.low"),
  };

  return (
    <Page
      title={t("pageTitle")}
      subtitle={t("pageSubtitle")}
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
      {!isLoading && !error && Boolean(overview) && Boolean(portfolio) && Boolean(extra) && (
        <div className="space-y-7">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <FinancialPerformanceCard
              finance={overview!.financialPerformance}
              monthlyTrend={overview!.monthlyTrend}
            />
            <ProfitMarginCard margin={overview!.profitMargin} />
          </div>

          <ExecutiveKpiStrip overview={overview!} portfolio={portfolio!} extra={extra!} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <PortfolioProgressCard summary={portfolio!.summary} />
            <SalesFunnelCard funnel={extra!.funnel} />
            <RevenueStructureCard
              title={t("revenueStructure.title")}
              subtitle={t("revenueStructure.subtitle")}
              centerLabel={t("revenueStructure.center")}
              items={extra!.revenueStructure}
            />
            <CashflowCard
              title={t("cashflow.title")}
              subtitle={t("cashflow.subtitle")}
              labels={extra!.cashflow.labels}
              inflowBillion={extra!.cashflow.inflowBillion}
              outflowBillion={extra!.cashflow.outflowBillion}
              cumulativeNetBillion={extra!.cashflow.cumulativeNetBillion}
              legend={{
                inflow: t("cashflow.inflow"),
                outflow: t("cashflow.outflow"),
                net: t("cashflow.net"),
              }}
            />
            <SaasArrCard products={portfolio!.saasProducts} />
            <HrEfficiencyCard hr={extra!.hr} />
          </div>

          <GrowthCard growth={extra!.growth} />

          <PriorityPortfolioCard summary={portfolio!.summary} projects={portfolio!.projects} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <EcosystemSummaryCards
              products={portfolio!.saasProducts}
              partners={portfolio!.featuredPartners}
              partnerTotal={overview!.partnersKpi.totalCount}
              coverage={portfolio!.ecosystemCoverage}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <ActivitiesCard items={extra!.activities} />
            <AlertListCard
              title={t("alerts.title")}
              items={extra!.alerts}
              levelLabels={levelLabels}
            />
          </div>

          <FlowStrip />
        </div>
      )}
    </Page>
  );
};
