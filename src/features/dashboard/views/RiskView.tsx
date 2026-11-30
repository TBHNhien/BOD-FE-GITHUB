"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { DashboardSkeleton, ErrorState, Page } from "@/shared/components";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { RiskPriorityAlertsCard, RiskHistoryCard } from "../components/risk/RiskAlertsHistory";
import {
  RiskGroupCard,
  RiskLevelStatusCard,
  RiskMatrixCard,
  RiskTrendCard,
} from "../components/risk/RiskCharts";
import { RiskApprovalFlowCard, RiskDecisionList } from "../components/risk/RiskDecisions";
import { RiskKpiRow } from "../components/risk/RiskKpiRow";
import { RiskRegister } from "../components/risk/RiskRegister";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { riskQueries } from "../queries/risk.queries";

/**
 * Màn 1.6 — hầu hết là mock (BE chưa có risk register / decision workflow).
 * Thật: ô KPI "Dự án có rủi ro" lấy từ `/dashboard/executive/portfolio` (summary.atRisk/delayed/highRisk).
 */
export const RiskView = () => {
  const t = useTranslations("overview.risk");
  const { params, setParams, setPeriod, filterParams, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams();

  const query = useQuery(riskQueries.overview());
  const portfolioQuery = useQuery(dashboardQueries.portfolio(filterParams));
  const data = query.data;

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
      {query.isLoading && <DashboardSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(data) && (
        <div className="space-y-7">
          <RiskKpiRow kpis={data!.kpis} portfolioSummary={portfolioQuery.data?.summary} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <RiskMatrixCard data={data!} />
            <RiskGroupCard data={data!} />
            <RiskTrendCard trend={data!.trend} />
            <RiskLevelStatusCard data={data!} />
          </div>

          <RiskRegister items={data!.register} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <RiskDecisionList decisions={data!.pendingDecisions} />
            <RiskApprovalFlowCard sla={data!.approvalSla} />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <RiskPriorityAlertsCard alerts={data!.priorityAlerts} />
            <RiskHistoryCard history={data!.history} />
          </div>
        </div>
      )}
    </Page>
  );
};
