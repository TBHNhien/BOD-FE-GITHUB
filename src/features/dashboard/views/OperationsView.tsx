"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { DashboardSkeleton, ErrorState, Page } from "@/shared/components";
import { CashflowCard } from "../components/executive/CashflowCard";
import { OverviewFilterRow } from "../components/OverviewFilterRow";
import { EfficiencyCard } from "../components/operations/EfficiencyCard";
import { FinanceAlertsCard } from "../components/operations/FinanceAlertsCard";
import { FinanceTrendCard } from "../components/operations/FinanceTrendCard";
import { OperationsKpiGrid } from "../components/operations/OperationsKpiGrid";
import { OpexStructureCard } from "../components/operations/OpexStructureCard";
import { PlanVsActualCard } from "../components/operations/PlanVsActualCard";
import { PnlCard } from "../components/operations/PnlCard";
import { ReceivableCard } from "../components/operations/ReceivableCard";
import { RevenueStructureStackedCard } from "../components/operations/RevenueStructureStackedCard";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { operationsExtraQuery } from "../queries/operations.queries";

/** Ô lưới 12 cột; `[&>section]:h-full` để card con cao bằng ô (các hàng bằng nhau như thiết kế). */
const CELL = "[&>section]:h-full";

/** 1.3 Báo cáo vận hành & tài chính — KPI doanh thu/chi phí/lợi nhuận + xu hướng là THẬT, còn lại MẪU (xem `_draft/1.3-operations.md`). */
export const OperationsView = () => {
  const t = useTranslations("overview.operations");
  const { filterParams } = useDashboardSearchParams();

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
    <Page title={t("pageTitle")} subtitle={t("pageSubtitle")}>
      <OverviewFilterRow
        onRefresh={refetchAll}
        isRefreshing={overviewQuery.isFetching || extraQuery.isFetching}
      />
      {isLoading && <DashboardSkeleton />}
      {!isLoading && Boolean(error) && <ErrorState error={error} onRetry={refetchAll} />}
      {!isLoading && !error && Boolean(overview) && Boolean(extra) && (
        <div className="space-y-7">
          <OperationsKpiGrid overview={overview!} extra={extra!} />

          {/* Bố cục theo thiết kế: xu hướng 2/3 + cơ cấu 1/3; P&L 7/12 + (chênh lệch, công nợ) 5/12;
              dòng tiền 7/12 + hiệu suất 5/12; cơ cấu chi phí 5/12 + cảnh báo 7/12. */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className={`lg:col-span-8 ${CELL}`}>
              <FinanceTrendCard monthlyTrend={overview!.monthlyTrend} />
            </div>
            <div className={`lg:col-span-4 ${CELL}`}>
              <RevenueStructureStackedCard
                title={t("revenueStructure.title")}
                subtitle={t("revenueStructure.subtitle")}
                centerLabel={t("revenueStructure.center")}
                items={extra!.revenueStructure}
              />
            </div>

            <div className={`lg:col-span-7 ${CELL}`}>
              <PnlCard rows={extra!.pnl} overview={overview!} />
            </div>
            <div className="space-y-5 lg:col-span-5">
              <PlanVsActualCard items={extra!.planVsActual} />
              <ReceivableCard receivable={extra!.receivable} aging={extra!.receivableAging} />
            </div>

            <div className={`lg:col-span-7 ${CELL}`}>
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
                detail={{
                  viewLabel: t("cashflow.viewDetail"),
                  monthNetLabel: t("cashflow.monthNet"),
                }}
              />
            </div>
            <div className="lg:col-span-5">
              <EfficiencyCard items={extra!.efficiency} />
            </div>

            <div className={`lg:col-span-5 ${CELL}`}>
              <OpexStructureCard opex={extra!.opexStructure} />
            </div>
            <div className={`lg:col-span-7 ${CELL}`}>
              <FinanceAlertsCard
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
        </div>
      )}
    </Page>
  );
};
