"use client";
import { useQuery } from "@tanstack/react-query";
import { ChartNoAxesCombined, Landmark, ListChecks, Paperclip } from "lucide-react";
import { useTranslations } from "next-intl";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { ErrorState, OverviewGroup, Page } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { AopCostStructure, AopMonthlyChart } from "../components/AopCharts";
import { AopDocuments } from "../components/AopDocuments";
import { AopFilters } from "../components/AopFilters";
import { AopPlanBalance } from "../components/AopPlanBalance";
import { AopCostDetail, AopMonthAnalysis } from "../components/AopMonthAnalysis";
import { AopMonthList } from "../components/AopMonthList";
import { AopRevenueDetail, AopMonthNotes } from "../components/AopRevenueDetail";
import { AopPageSkeleton } from "../components/skeletons/AopSkeleton";
import { useAopParams } from "../hooks/use-aop-params";
import { aopQueries } from "../queries/aop.queries";
export const AopView = () => {
  const t = useTranslations("aop");
  const userId = useAuthStore((state) => state.user?.id ?? "");
  const [params, setParams] = useAopParams();
  const query = useQuery(aopQueries.catalog("mebisoft", userId));
  const month = Math.max(1, Math.min(12, params.month));
  const selectedMonth = params.view === "month" ? month : undefined;
  if (query.isLoading) return <AopPageSkeleton view={params.view} />;
  return (
    <Page
      title={params.view === "month" ? `AOP · ${t("monthLabel", { month, year: 2027 })}` : "AOP"}
      breadcrumb={
        params.view === "month"
          ? [
              { label: "AOP", href: PATHS.OVERVIEW.AOP },
              { label: t("monthLabel", { month, year: 2027 }) },
            ]
          : undefined
      }
      titleIcon={ChartNoAxesCombined}
      actions={
        <AopFilters
          view={params.view}
          month={month}
          onViewChange={(view) => void setParams({ view })}
          onMonthChange={(month) => void setParams({ month })}
        />
      }
    >
      {query.isError && <ErrorState error={query.error} onRetry={() => void query.refetch()} />}
      {query.data && !query.isError && (
        <div className="space-y-7">
          <AopPlanBalance plan={query.data.plan} month={selectedMonth} />
          <OverviewGroup
            title={params.view === "year" ? t("annualPlan") : t("entryTitle", { month })}
            icon={Landmark}
          >
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              {params.view === "year" && <AopMonthlyChart plan={query.data.plan} />}
              {params.view === "month" && (
                <AopMonthAnalysis month={query.data.plan.months[month - 1]} />
              )}
              <AopCostStructure plan={query.data.plan} month={selectedMonth} />
            </div>
          </OverviewGroup>
          {params.view === "month" && (
            <>
              <OverviewGroup title={t("planDetail")} icon={ListChecks}>
                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                  <AopRevenueDetail
                    month={query.data.plan.months[month - 1]}
                    prices={query.data.prices}
                  />
                  <AopCostDetail month={query.data.plan.months[month - 1]} />
                </div>
              </OverviewGroup>
              <OverviewGroup title={t("planBasis")} icon={Paperclip}>
                <div className="space-y-5">
                  <AopMonthNotes month={query.data.plan.months[month - 1]} />
                  <AopDocuments
                    documents={query.data.documents}
                    title={t("annualDocuments", { year: query.data.plan.year })}
                  />
                </div>
              </OverviewGroup>
            </>
          )}
          {params.view === "year" && (
            <>
              <AopDocuments documents={query.data.documents} />
              <AopMonthList plan={query.data.plan} />
            </>
          )}
        </div>
      )}
    </Page>
  );
};
