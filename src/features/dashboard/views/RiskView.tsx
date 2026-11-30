"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { DashboardSkeleton, ErrorState, Page } from "@/shared/components";
import { RiskFilterRow } from "../components/risk/RiskFilterRow";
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
import { riskQueries } from "../queries/risk.queries";

/**
 * Màn 1.6 — toàn bộ là mock (BE chưa có risk register / decision workflow). Ảnh 6-TQ chỉ có 5 ô KPI nên
 * ô "Dự án có rủi ro" (từng lấy thật từ `/dashboard/executive/portfolio`) đã bỏ khỏi màn này.
 */
export const RiskView = () => {
  const t = useTranslations("overview.risk");
  const query = useQuery(riskQueries.overview());
  const data = query.data;

  return (
    <Page title={t("title")} subtitle={t("subtitle")}>
      <RiskFilterRow />
      {query.isLoading && <DashboardSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(data) && (
        <div className="space-y-7">
          <RiskKpiRow kpis={data!.kpis} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <RiskMatrixCard data={data!} />
            <RiskGroupCard data={data!} />
            <RiskTrendCard trend={data!.trend} />
            <RiskLevelStatusCard data={data!} />
          </div>

          <RiskRegister items={data!.register} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <RiskDecisionList
              decisions={data!.pendingDecisions}
              totalCount={data!.kpis.needDecision.value}
            />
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
