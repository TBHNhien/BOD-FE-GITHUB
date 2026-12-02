"use client";

import { useQueries } from "@tanstack/react-query";
import { PieChart, Share2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { DashboardSkeleton, ErrorState, FilterPillSelect, Page } from "@/shared/components";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { GeneralEfficiencyCard } from "../components/general/GeneralEfficiencyCard";
import { GeneralFieldGrowthCard } from "../components/general/GeneralFieldGrowthCard";
import { GeneralKpiGrid } from "../components/general/GeneralKpiGrid";
import { GeneralLinkCard } from "../components/general/GeneralLinkCard";
import { GeneralMixDonutCard } from "../components/general/GeneralMixDonutCard";
import { GeneralRevenueChartCard } from "../components/general/GeneralRevenueChartCard";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { generalQueries } from "../queries/general.queries";
import { shiftQuarter } from "../utils/dashboard-period.utils";

/** 1.5 Thống kê Kinh doanh: Dự án – SaaS – Khách hàng (ảnh 5-TQ-ref, 01/12/2026). Khối THẬT: 4 KPI đầu; còn lại MẪU. */
export const GeneralView = () => {
  const t = useTranslations("overview.general");
  const tMix = useTranslations("overview.general.revenueMix");
  const tContract = useTranslations("overview.general.contractMix");
  const tFilters = useTranslations("overview.executive.filters");
  const tPeriod = useTranslations("dashboard");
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

  // "So với": kỳ liền trước của kỳ đang chọn.
  const previous =
    params.period === "quarter"
      ? shiftQuarter({ year: params.year, quarter: params.quarter }, -1)
      : { year: params.year - 1, quarter: 4 };
  const compareLabel =
    params.period === "quarter"
      ? tPeriod("quarterLabel", { quarter: previous.quarter, year: previous.year })
      : tPeriod("yearLabel", { year: previous.year });

  return (
    <Page
      titleIcon={OVERVIEW_ICONS.general}
      title={t("title")}
      subtitle={t("subtitle")}
      actions={
        <div className="flex flex-wrap items-center gap-3">
          <DashboardPeriodFilter
            variant="pill"
            hideLabel
            params={params}
            canStepNext={canStepNext}
            onPeriodChange={setPeriod}
            onStep={stepPeriod}
            onSelectQuarter={(year, quarter) => void setParams({ year, quarter })}
            onSelectYear={(year) => void setParams({ year })}
            onGoCurrent={goToCurrent}
          />
          <FilterPillSelect
            label={tFilters("compare")}
            value="previous"
            options={[{ value: "previous", label: compareLabel }]}
          />
        </div>
      }
    >
      {isLoading && <DashboardSkeleton />}
      {!isLoading && Boolean(error) && <ErrorState error={error} onRetry={refetchAll} />}
      {!isLoading && !error && Boolean(overview) && Boolean(portfolio) && Boolean(mock) && (
        <div className="space-y-5">
          <GeneralKpiGrid overview={overview!} portfolio={portfolio!} mock={mock!} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1.1fr)_minmax(0,1.1fr)]">
            <GeneralRevenueChartCard
              monthly={mock!.monthly}
              className="lg:col-span-2 xl:col-span-1"
            />
            <GeneralMixDonutCard
              titleIcon={PieChart}
              title={tMix("title")}
              centerLabel={tMix("center")}
              ariaLabel={tMix("aria")}
              items={mock!.revenueMix}
              labelOf={(code) => tMix(code)}
            />
            <GeneralMixDonutCard
              titleIcon={Share2}
              title={tContract("title")}
              centerLabel={tContract("center")}
              ariaLabel={tContract("aria")}
              items={mock!.contractMix}
              labelOf={(code) => tMix(code)}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1.15fr)_minmax(0,1fr)] 2xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(0,1fr)]">
            <GeneralLinkCard mock={mock!} />
            <GeneralFieldGrowthCard items={mock!.fieldGrowth} />
            <GeneralEfficiencyCard
              finance={overview!.financialPerformance}
              efficiency={mock!.efficiency}
              className="lg:col-span-2 xl:col-span-1"
            />
          </div>
        </div>
      )}
    </Page>
  );
};
