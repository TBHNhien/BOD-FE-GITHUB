"use client";

import { useQueries } from "@tanstack/react-query";
import { PieChart, Share2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { DashboardSkeleton, ErrorState, FilterPillSelect, Page } from "@/shared/components";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { GeneralEfficiencyCard } from "../components/general/GeneralEfficiencyCard";
import { GeneralFieldGrowthCard } from "../components/general/GeneralFieldGrowthCard";
import { GeneralKpiGrid } from "../components/general/GeneralKpiGrid";
import { GeneralLinkCard } from "../components/general/GeneralLinkCard";
import { GeneralMixDonutCard } from "../components/general/GeneralMixDonutCard";
import { GeneralRevenueChartCard } from "../components/general/GeneralRevenueChartCard";
import {
  ProjectCrmSummaryCard,
  ProjectPnlAcceptanceCard,
  ProjectRealKpiStrip,
} from "../components/general/ProjectPillarSection";
import {
  SaasCustomerGroupCard,
  SaasPnlPricingCard,
  SaasPortfolioSummaryCard,
} from "../components/general/SaasPillarSection";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { generalQueries } from "../queries/general.queries";
import { shiftQuarter } from "../utils/dashboard-period.utils";

/**
 * 1.3 Kinh doanh — góc nhìn tổng hợp cấp công ty theo BOD Business Vision mục 3.3 + 4.3 (không có thanh tiêu đề nhóm):
 * - Tổng hợp doanh thu & hợp đồng (dải 6 KPI + xu hướng tháng + cơ cấu doanh thu & hợp đồng).
 * - Dự án (CHÍNH trong 3 trụ cột nhờ trọng số doanh thu 46% & dữ liệu BE thật đầy đủ nhất): KPI thật, P&L & nghiệm thu/hồ sơ, CRM theo dự án.
 * - SaaS (PHỤ) & Khách hàng (PHỤ): đặt cạnh nhau trên desktop (`items-start`).
 */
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
        <div className="space-y-7">
          {/* Toàn cảnh doanh thu & hợp đồng */}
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
          </div>

          {/* Khối chính: Dự án (Project / Solution) */}
          <div className="space-y-5">
            <ProjectRealKpiStrip overview={overview!} portfolio={portfolio!} />
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <ProjectPnlAcceptanceCard portfolio={portfolio!} pillar={mock!.projectPillar} />
              <ProjectCrmSummaryCard portfolio={portfolio!} pillar={mock!.projectPillar} />
            </div>
          </div>

          {/* 2 khối phụ đặt cạnh nhau trên desktop (`items-start`): SaaS & Khách hàng */}
          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
            <div className="space-y-5">
              <SaasPortfolioSummaryCard overview={overview!} portfolio={portfolio!} />
              <SaasCustomerGroupCard groups={mock!.saasPillar.customerGroups} />
              <SaasPnlPricingCard portfolio={portfolio!} pillar={mock!.saasPillar} />
            </div>

            <div className="space-y-5">
              <GeneralEfficiencyCard
                finance={overview!.financialPerformance}
                efficiency={mock!.efficiency}
              />
              <GeneralFieldGrowthCard items={mock!.fieldGrowth} />
              <GeneralLinkCard mock={mock!} />
            </div>
          </div>
        </div>
      )}
    </Page>
  );
};
