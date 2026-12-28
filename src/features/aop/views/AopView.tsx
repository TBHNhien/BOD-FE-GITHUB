"use client";
import { useQuery } from "@tanstack/react-query";
import { ChartNoAxesCombined, Landmark } from "lucide-react";
import { useTranslations } from "next-intl";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { ErrorState, OverviewGroup, Page } from "@/shared/components";
import { AopCostStructure, AopMonthlyChart } from "../components/AopCharts";
import { AopDocuments } from "../components/AopDocuments";
import { AopFilters } from "../components/AopFilters";
import { AopPlanBalance } from "../components/AopPlanBalance";
import { AopRevenueDetail } from "../components/AopRevenueDetail";
import { AopPageSkeleton } from "../components/skeletons/AopSkeleton";
import { useAopParams } from "../hooks/use-aop-params";
import { aopQueries } from "../queries/aop.queries";
export const AopView = () => {
  const t = useTranslations("aop");
  const userId = useAuthStore((state) => state.user?.id ?? "");
  const [params, setParams] = useAopParams();
  const query = useQuery(
    aopQueries.report(
      params.year,
      userId,
      params.view === "month" ? Math.max(1, Math.min(12, params.month)) : undefined,
    ),
  );
  const month = Math.max(1, Math.min(12, params.month));
  const selectedMonth = params.view === "month" ? month : undefined;
  if (query.isLoading) return <AopPageSkeleton view={params.view} />;
  return (
    <Page
      title="AOP"
      titleIcon={ChartNoAxesCombined}
      actions={
        <AopFilters
          year={params.year}
          onYearChange={(year) => void setParams({ year, view: "year" })}
        />
      }
    >
      {query.isError && <ErrorState error={query.error} onRetry={() => void query.refetch()} />}
      {query.data && !query.isError && (
        <div className="space-y-7">
          <AopPlanBalance report={query.data} />
          <OverviewGroup title={t("annualPlan")} icon={Landmark}>
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              <AopMonthlyChart
                report={query.data}
                month={selectedMonth}
                onMonthChange={(nextMonth) =>
                  void setParams({
                    view: selectedMonth === nextMonth ? "year" : "month",
                    month: nextMonth,
                  })
                }
              />
              <AopCostStructure report={query.data} />
            </div>
          </OverviewGroup>
          {params.view === "month" ? (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              <AopRevenueDetail report={query.data} />
              <AopDocuments asGroup year={params.year} month={month} />
            </div>
          ) : (
            <AopDocuments asGroup year={params.year} />
          )}
        </div>
      )}
    </Page>
  );
};
