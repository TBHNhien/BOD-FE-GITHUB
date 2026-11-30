"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { DashboardSkeleton, ErrorState, Page } from "@/shared/components";
import { AlertListCard } from "../components/executive/AlertListCard";
import { CashflowCard } from "../components/executive/CashflowCard";
import { RevenueStructureCard } from "../components/executive/RevenueStructureCard";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { EfficiencyCard } from "../components/operations/EfficiencyCard";
import { FinanceTrendCard } from "../components/operations/FinanceTrendCard";
import { OperationsKpiGrid } from "../components/operations/OperationsKpiGrid";
import { OpexStructureCard } from "../components/operations/OpexStructureCard";
import { PlanVsActualCard } from "../components/operations/PlanVsActualCard";
import { PnlCard } from "../components/operations/PnlCard";
import { ReceivableCard } from "../components/operations/ReceivableCard";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { operationsExtraQuery } from "../queries/operations.queries";

/** 1.3 Báo cáo vận hành & tài chính — KPI doanh thu/chi phí/lợi nhuận + xu hướng là THẬT, còn lại MẪU (xem `_draft/1.3-operations.md`). */
export const OperationsView = () => {
  const t = useTranslations("overview.operations");
  const { params, setParams, setPeriod, filterParams, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams();

  const overviewQuery = useQuery(dashboardQueries.overview(filterParams));
  const extraQuery = useQuery(operationsExtraQuery());

  const isLoading = overviewQuery.isLoading || extraQuery.isLoading;
  const error = overviewQuery.error ?? extraQuery.error;
  const overview = overviewQuery.data;
  const extra = extraQuery.data;

  const refetchAll = () => {
    void overviewQuery.refetch();
    void extraQuery.refetch();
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
      {!isLoading && !error && Boolean(overview) && Boolean(extra) && (
        <div className="space-y-7">
          <OperationsKpiGrid overview={overview!} extra={extra!} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <FinanceTrendCard monthlyTrend={overview!.monthlyTrend} />
            <RevenueStructureCard
              title={t("revenueStructure.title")}
              subtitle={t("revenueStructure.subtitle")}
              centerLabel={t("revenueStructure.center")}
              items={extra!.revenueStructure}
            />
            <PnlCard rows={extra!.pnl} overview={overview!} />
            <div className="space-y-5">
              <PlanVsActualCard items={extra!.planVsActual} />
              <ReceivableCard receivable={extra!.receivable} aging={extra!.receivableAging} />
            </div>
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
            <EfficiencyCard items={extra!.efficiency} />
            <OpexStructureCard opex={extra!.opexStructure} />
            <AlertListCard
              title={t("alerts.title")}
              items={extra!.alerts}
              levelLabels={{
                high: t("level.high"),
                medium: t("level.medium"),
                low: t("level.low"),
              }}
            />
          </div>
        </div>
      )}
    </Page>
  );
};
