"use client";

import { useQuery } from "@tanstack/react-query";
import { Bell, Calendar } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsStringLiteral, useQueryState } from "nuqs";
import { AppButton, ErrorState, Page, PageLoading } from "@/shared/components";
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
      <div className="border-border bg-card inline-flex h-9 items-center rounded-xl border p-1">
        {periodOptions.map((opt) => {
          const active = period === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => void setPeriod(opt.value)}
              className={cn(
                "cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition-all",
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

      <div className="border-border bg-card text-foreground inline-flex h-9 items-center gap-2 rounded-xl border px-3 text-xs font-medium">
        <Calendar className="text-muted-foreground size-3.5" />
        <span>{query.data?.dateRangeLabel ?? "01/01/2026 – 30/06/2026"}</span>
      </div>

      <AppButton
        variant="outline"
        size="icon"
        className="relative rounded-xl"
        aria-label="Notifications"
      >
        <Bell className="size-4" />
        <span className="bg-brand text-brand-foreground absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full text-[10px] font-bold">
          3
        </span>
      </AppButton>
    </div>
  );

  return (
    <Page title={t("title")} subtitle={t("subtitle")} actions={headerActions}>
      {query.isLoading && <PageLoading />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(query.data) && (
        <div className="space-y-5">
          <DashboardKpiRow kpis={query.data!.kpis} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <FinancialPerformanceCard finance={query.data!.finance} />
            <ProfitMarginCard margin={query.data!.margin} />
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            <PriorityPortfolioCard portfolio={query.data!.priorityProjects} />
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
