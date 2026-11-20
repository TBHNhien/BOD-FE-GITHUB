"use client";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import { AppButton, DashboardSkeleton, EmptyState, ErrorState } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { AiAlertList } from "../components/AiAlertList";
import { AiSectionPage } from "../components/AiSectionPage";
import { AiUsageFilterBar } from "../components/AiUsageFilterBar";
import { AiUsageKpiRow } from "../components/AiUsageKpiRow";
import { DailyCostChart } from "../components/DailyCostChart";
import { MonthBudgetCard } from "../components/MonthBudgetCard";
import { ProductCostRanking } from "../components/ProductCostRanking";
import { useAiUsageSearchParams } from "../hooks/useAiUsageSearchParams";
import { aiUsageQueries } from "../queries/ai-usage.queries";

export const AiOverviewView = () => {
  const t = useTranslations("ai");
  const router = useRouter();
  const { params, setParams, apiParams } = useAiUsageSearchParams();
  const query = useQuery(
    aiUsageQueries.overview({
      period: apiParams.period,
      stage: apiParams.stage,
      productId: apiParams.productId,
    }),
  );
  const data = query.data;

  const renderBody = () => {
    if (query.isLoading) return <DashboardSkeleton />;
    if (query.error || !data) {
      return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
    }
    if (data.products.length === 0) return <EmptyState />;

    const q = params.q.trim().toLowerCase();
    const rankedProducts = data.products.filter(
      (product) => !q || product.name.toLowerCase().includes(q),
    );

    return (
      <div className="space-y-7">
        <AiUsageKpiRow summary={data.summary} />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <DailyCostChart
            points={data.dailyCost}
            dailyBudget={data.dailyBudget}
            periodStart={data.periodStart}
            periodEnd={data.periodEnd}
          />
          <MonthBudgetCard summary={data.summary} costByStage={data.costByStage} />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <ProductCostRanking products={rankedProducts} totalCost={data.summary.cost} />
          <section className="border-border bg-card rounded-2xl border p-6 shadow-2xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-foreground text-base font-bold tracking-tight">
                  {t("overview.alerts.title")}
                </h2>
                <p className="text-muted-foreground mt-0.5 text-xs">
                  {t("overview.alerts.subtitle")}
                </p>
              </div>
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                onClick={() => router.push(PATHS.AI.BUDGETS)}
              >
                {t("overview.alerts.viewAll")}
              </AppButton>
            </div>
            <div className="border-border mt-4 border-t">
              <AiAlertList alerts={data.recentAlerts} />
            </div>
          </section>
        </div>
      </div>
    );
  };

  return (
    <AiSectionPage
      actions={
        <Can policy="AiAgent.Update">
          <AppButton
            type="button"
            leftIcon={<Wallet className="size-4" />}
            onClick={() => router.push(PATHS.AI.BUDGETS)}
          >
            {t("overview.setBudget")}
          </AppButton>
        </Can>
      }
    >
      <AiUsageFilterBar
        params={params}
        setParams={setParams}
        fields={["stage", "product"]}
        searchPlaceholder={t("filters.searchProduct")}
      />
      {renderBody()}
    </AiSectionPage>
  );
};
