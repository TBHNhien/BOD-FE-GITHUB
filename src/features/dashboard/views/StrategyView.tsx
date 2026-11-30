"use client";

import { useQuery } from "@tanstack/react-query";
import { Building2, CalendarRange } from "lucide-react";
import { useTranslations } from "next-intl";
import { DashboardSkeleton, ErrorState, FilterPillSelect, Page } from "@/shared/components";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { OverviewFilterBar } from "../components/OverviewFilterBar";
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
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { strategyQueries } from "../queries/strategy.queries";

/** Màn 1.2 — toàn bộ dữ liệu là mock (BE chưa có module chiến lược/OKR). */
export const StrategyView = () => {
  const t = useTranslations("overview.strategy");
  const { params, setParams, setPeriod, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams();
  const query = useQuery(strategyQueries.overview());
  const data = query.data;

  return (
    <Page title={t("title")} subtitle={t("subtitle")}>
      {/* BE chưa có module chiến lược: "Kỳ chiến lược" và "Đơn vị" chỉ có 1 lựa chọn mặc định. */}
      <div className="mb-5">
        <OverviewFilterBar
          refresh={{
            label: t("filters.refresh"),
            onRefresh: () => void query.refetch(),
            isRefreshing: query.isFetching,
          }}
        >
          <FilterPillSelect
            icon={CalendarRange}
            label={t("filters.strategyPeriod")}
            value="2026-2028"
            options={[{ value: "2026-2028", label: t("filters.strategyPeriodValue") }]}
          />
          <DashboardPeriodFilter
            variant="pill"
            params={params}
            canStepNext={canStepNext}
            onPeriodChange={setPeriod}
            onStep={stepPeriod}
            onSelectQuarter={(year, quarter) => void setParams({ year, quarter })}
            onSelectYear={(year) => void setParams({ year })}
            onGoCurrent={goToCurrent}
          />
          <FilterPillSelect
            icon={Building2}
            label={t("filters.unit")}
            value="all"
            options={[{ value: "all", label: t("filters.unitAll") }]}
          />
        </OverviewFilterBar>
      </div>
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
