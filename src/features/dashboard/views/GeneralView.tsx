"use client";

import { useQueries } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { DashboardSkeleton, ErrorState, Page } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { GeneralActivitiesCard, GeneralAlertsCard } from "../components/general/GeneralFeeds";
import { GeneralDonutCard } from "../components/general/GeneralDonutCard";
import { GeneralExportButton } from "../components/general/GeneralExportButton";
import { GeneralKeyProjects } from "../components/general/GeneralKeyProjects";
import { GeneralRegionCard } from "../components/general/GeneralRegionCard";
import { GeneralKpiStrip } from "../components/general/GeneralKpiStrip";
import { GeneralLifecycleCard } from "../components/general/GeneralLifecycleCard";
import { GeneralShareCard } from "../components/general/GeneralShareCard";
import { GeneralTrendCard } from "../components/general/GeneralTrendCard";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { generalQueries } from "../queries/general.queries";

const TOP_PRODUCTS = 4;

export const GeneralView = () => {
  const t = useTranslations("overview.general");
  const tMix = useTranslations("overview.general.revenueMix");
  const tSaas = useTranslations("overview.general.saasRevenue");
  const tSegment = useTranslations("overview.general.segments");
  const { params, setParams, setPeriod, filterParams, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams();

  const [overviewQuery, portfolioQuery, mockQuery] = useQueries({
    queries: [
      dashboardQueries.overview(filterParams),
      dashboardQueries.portfolio(filterParams),
      generalQueries.mock(filterParams),
    ],
  });

  const isLoading = overviewQuery.isLoading || portfolioQuery.isLoading || mockQuery.isLoading;
  const error = overviewQuery.error ?? portfolioQuery.error ?? mockQuery.error;
  const overview = overviewQuery.data;
  const portfolio = portfolioQuery.data;
  const mock = mockQuery.data;

  const refetchAll = () => {
    void overviewQuery.refetch();
    void portfolioQuery.refetch();
    void mockQuery.refetch();
  };

  const saasRows = (() => {
    if (!portfolio) return [];
    const top = portfolio.saasProducts.slice(0, TOP_PRODUCTS).map((item) => ({
      key: String(item.id),
      label: item.name,
      amount: item.arr,
      hint: tSaas("customers", { count: formatNumber(item.customerCount) }),
    }));
    const rest = portfolio.saasProducts.slice(TOP_PRODUCTS);
    if (rest.length === 0) return top;
    return [
      ...top,
      {
        key: "other",
        label: tSaas("other"),
        amount: rest.reduce((sum, item) => sum + item.arr, 0),
        hint: undefined,
      },
    ];
  })();

  return (
    <Page
      title={t("title")}
      subtitle={t("subtitle")}
      actions={
        <div className="flex flex-wrap items-center gap-2.5">
          <DashboardPeriodFilter
            params={params}
            canStepNext={canStepNext}
            onPeriodChange={setPeriod}
            onStep={stepPeriod}
            onSelectQuarter={(year, quarter) => void setParams({ year, quarter })}
            onSelectYear={(year) => void setParams({ year })}
            onGoCurrent={goToCurrent}
          />
          {Boolean(overview && portfolio && mock) && (
            <GeneralExportButton overview={overview!} portfolio={portfolio!} mock={mock!} />
          )}
        </div>
      }
    >
      {isLoading && <DashboardSkeleton />}
      {!isLoading && Boolean(error) && <ErrorState error={error} onRetry={refetchAll} />}
      {!isLoading && !error && Boolean(overview) && Boolean(portfolio) && Boolean(mock) && (
        <div className="space-y-7">
          <GeneralKpiStrip overview={overview!} portfolio={portfolio!} mock={mock!} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <GeneralTrendCard trend={mock!.trend} className="lg:col-span-8" />
            <GeneralDonutCard
              mock
              className="lg:col-span-4"
              title={tMix("title")}
              subtitle={tMix("subtitle")}
              centerLabel={tMix("center")}
              ariaLabel={tMix("aria")}
              rows={mock!.revenueMix.map((row) => ({
                key: row.code,
                label: tMix(row.code),
                amount: row.amount,
              }))}
            />
          </div>

          <GeneralKeyProjects
            projects={portfolio!.projects}
            totalCount={portfolio!.summary.totalProjectCount}
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <GeneralDonutCard
              title={tSaas("title")}
              subtitle={tSaas("subtitle")}
              centerLabel={tSaas("center")}
              ariaLabel={tSaas("aria")}
              rows={saasRows}
              emptyTitle={tSaas("emptyTitle")}
              emptyDescription={tSaas("emptyDescription")}
            />
            <GeneralShareCard
              title={tSegment("title")}
              subtitle={tSegment("subtitle")}
              rows={mock!.segments.map((row) => ({ ...row, label: tSegment(row.code) }))}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <GeneralLifecycleCard lifecycle={mock!.lifecycle} rates={mock!.conversionRates} />
            <GeneralRegionCard regions={mock!.regions} />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <GeneralActivitiesCard activities={mock!.activities} />
            <GeneralAlertsCard alerts={mock!.alerts} />
          </div>
        </div>
      )}
    </Page>
  );
};
