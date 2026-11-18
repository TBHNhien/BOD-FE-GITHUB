"use client";

import { useQuery } from "@tanstack/react-query";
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
import type { DashboardPeriod } from "../types/dashboard.type";

const PERIOD_VALUES = ["month", "quarter", "year"] as const;

export const DashboardView = () => {
  const t = useTranslations("dashboard");
  const [period, setPeriod] = useQueryState(
    "period",
    parseAsStringLiteral(PERIOD_VALUES).withDefault("year").withOptions({
      history: "replace",
      clearOnDefault: true,
    }),
  );

  const query = useQuery(dashboardQueries.overview(period));

  const periodOptions: { value: DashboardPeriod; label: string }[] = [
    { value: "month", label: t("periodMonth") },
    { value: "quarter", label: t("periodQuarter") },
    { value: "year", label: t("periodYear") },
  ];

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
        {query.isLoading && !query.data ? (
          <Skeleton className="h-3.5 w-32 rounded-full" />
        ) : (
          <span>{query.data?.dateRangeLabel ?? "01/01/2026 – 30/06/2026"}</span>
        )}
      </div>
    </div>
  );

  return (
    <Page title={t("title")} subtitle={t("subtitle")} actions={headerActions}>
      {query.isLoading && <DashboardSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(query.data) && (
        <div className="space-y-7">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <FinancialPerformanceCard finance={query.data!.finance} />
            <ProfitMarginCard margin={query.data!.margin} />
          </div>

          <DashboardKpiRow kpis={query.data!.kpis} />

          <PriorityPortfolioCard portfolio={query.data!.priorityProjects} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <EcosystemSummaryCards
              products={query.data!.productPerformance}
              agentPerf={query.data!.agentPerformance}
              partners={query.data!.featuredPartners}
            />
          </div>
        </div>
      )}
    </Page>
  );
};
