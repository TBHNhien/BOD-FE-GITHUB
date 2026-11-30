"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { DashboardSkeleton, ErrorState, Page } from "@/shared/components";
import { OkrCompletionCard, OkrQuarterlyCard } from "../components/strategy/OkrOverview";
import { OkrObjectiveList } from "../components/strategy/OkrObjectiveList";
import { StrategyMap } from "../components/strategy/StrategyMap";
import { StrategyPillars } from "../components/strategy/StrategyPillars";
import {
  StrategyAlertsCard,
  StrategyInitiativesCard,
  StrategyResourceCard,
} from "../components/strategy/StrategySideCards";
import { StrategyVisionMission } from "../components/strategy/StrategyVisionMission";
import { strategyQueries } from "../queries/strategy.queries";

/** Màn 1.2 — toàn bộ dữ liệu là mock (BE chưa có module chiến lược/OKR). */
export const StrategyView = () => {
  const t = useTranslations("overview.strategy");
  const query = useQuery(strategyQueries.overview());
  const data = query.data;

  return (
    <Page title={t("title")} subtitle={t("subtitle")}>
      {query.isLoading && <DashboardSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(data) && (
        <div className="space-y-7">
          <StrategyVisionMission vision={data!.vision} mission={data!.mission} />
          <StrategyPillars pillars={data!.pillars} overallProgress={data!.overallProgress} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <StrategyMap layers={data!.strategyMap} />
            <div className="space-y-5 lg:col-span-5">
              <OkrCompletionCard completion={data!.okrCompletion} />
              <OkrQuarterlyCard quarterly={data!.quarterly} />
            </div>
          </div>

          <OkrObjectiveList objectives={data!.objectives} initiatives={data!.initiatives} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <StrategyInitiativesCard initiatives={data!.initiatives} />
            <StrategyResourceCard allocation={data!.resourceAllocation} />
            <StrategyAlertsCard alerts={data!.alerts} />
          </div>
        </div>
      )}
    </Page>
  );
};
