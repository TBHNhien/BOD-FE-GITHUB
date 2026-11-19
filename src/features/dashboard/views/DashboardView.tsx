"use client";

import { useMemo } from "react";
import { useQueries } from "@tanstack/react-query";
import { Calendar } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsStringLiteral, useQueryState } from "nuqs";
import { DashboardSkeleton, ErrorState, Page, Skeleton } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { DashboardKpiRow } from "../components/DashboardKpiRow";
import { EcosystemSummaryCards } from "../components/EcosystemSummaryCards";
import { FinancialPerformanceCard } from "../components/FinancialPerformanceCard";
import { PriorityPortfolioCard } from "../components/PriorityPortfolioCard";
import { ProfitMarginCard } from "../components/ProfitMarginCard";
import { dashboardQueries } from "../queries/dashboard.queries";
import {
  DASHBOARD_PERIOD_TYPE,
  type DashboardPeriod,
  type ExecutiveDashboardFilterParams,
} from "../types/dashboard.type";

const PERIOD_VALUES = ["month", "quarter", "year"] as const;

const buildFilterParams = (period: DashboardPeriod): ExecutiveDashboardFilterParams => {
  const now = new Date();
  const year = now.getFullYear();
  if (period === "month") {
    return { periodType: DASHBOARD_PERIOD_TYPE.Month, month: now.getMonth() + 1, year };
  }
  if (period === "quarter") {
    return {
      periodType: DASHBOARD_PERIOD_TYPE.Quarter,
      quarter: Math.floor(now.getMonth() / 3) + 1,
      year,
    };
  }
  return { periodType: DASHBOARD_PERIOD_TYPE.Year, year };
};

export const DashboardView = () => {
  const t = useTranslations("dashboard");
  const [period, setPeriod] = useQueryState(
    "period",
    parseAsStringLiteral(PERIOD_VALUES).withDefault("year").withOptions({
      history: "replace",
      clearOnDefault: true,
    }),
  );

  const filterParams = useMemo(() => buildFilterParams(period), [period]);

  const [overviewQuery, portfolioQuery] = useQueries({
    queries: [dashboardQueries.overview(filterParams), dashboardQueries.portfolio(filterParams)],
  });

  const isLoading = overviewQuery.isLoading || portfolioQuery.isLoading;
  const error = overviewQuery.error ?? portfolioQuery.error;
  const overview = overviewQuery.data;
  const portfolio = portfolioQuery.data;

  const periodOptions: { value: (typeof PERIOD_VALUES)[number]; label: string }[] = [
    { value: "month", label: t("periodMonth") },
    { value: "quarter", label: t("periodQuarter") },
    { value: "year", label: t("periodYear") },
  ];

  const refetchAll = () => {
    void overviewQuery.refetch();
    void portfolioQuery.refetch();
  };

  const headerActions = (
    <div className="flex flex-wrap items-center gap-2.5">
      <div
        role="group"
        aria-label="Report period"
        className="border-border bg-card inline-flex h-9 items-center rounded-full border p-1 shadow-2xs"
      >
        {periodOptions.map((opt) => {
          const active = period === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={active}
              onClick={() => void setPeriod(opt.value)}
              className={cn(
                "cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition-all duration-150",
                active
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <div className="border-border bg-card text-foreground inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-medium tabular-nums shadow-2xs">
        <Calendar className="text-primary size-3.5" />
        {isLoading && !overview ? (
          <Skeleton className="h-3.5 w-32 rounded-full" />
        ) : (
          <span>{overview?.periodInfo.displayText ?? ""}</span>
        )}
      </div>
    </div>
  );

  return (
    <Page title={t("title")} subtitle={t("subtitle")} actions={headerActions}>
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
