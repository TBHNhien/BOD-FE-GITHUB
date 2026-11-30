"use client";

import { useQueries, useQuery } from "@tanstack/react-query";
import { Building2, Layers, TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { DashboardSkeleton, ErrorState, FilterPillSelect, Page } from "@/shared/components";
import { ActivitiesCard } from "../components/executive/ActivitiesCard";
import { ExecutiveAlertsCard } from "../components/executive/ExecutiveAlertsCard";
import { ExecutiveCashflowCard } from "../components/executive/ExecutiveCashflowCard";
import { ExecutiveHeroRow } from "../components/executive/ExecutiveHeroRow";
import { FlowStrip } from "../components/executive/FlowStrip";
import { GrowthCard } from "../components/executive/GrowthCard";
import { HrEfficiencyCard } from "../components/executive/HrEfficiencyCard";
import { PortfolioProgressCard } from "../components/executive/PortfolioProgressCard";
import { RevenueStructureCard } from "../components/executive/RevenueStructureCard";
import { SaasMrrCard } from "../components/executive/SaasMrrCard";
import { SalesFunnelCard } from "../components/executive/SalesFunnelCard";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { FinancialPerformanceCard } from "../components/FinancialPerformanceCard";
import { OverviewFilterBar } from "../components/OverviewFilterBar";
// [ĐÃ ẨN — thiết kế cũ, không có trong ảnh 1-TQ] xem ghi chú ở phần JSX bên dưới:
// import { EcosystemSummaryCards } from "../components/EcosystemSummaryCards";
// import { PriorityPortfolioCard } from "../components/PriorityPortfolioCard";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { executiveExtraQuery } from "../queries/executive.queries";

/** 1.1 Executive Dashboard — khối THẬT từ BE, khối MOCK đánh dấu "Dữ liệu mẫu" (xem `_draft/1.1-executive.md`). */
export const DashboardView = () => {
  const t = useTranslations("overview.executive");
  const tFilters = useTranslations("overview.executive.filters");
  const { params, setParams, setPeriod, filterParams, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams();

  const [overviewQuery, portfolioQuery] = useQueries({
    queries: [dashboardQueries.overview(filterParams), dashboardQueries.portfolio(filterParams)],
  });
  const extraQuery = useQuery(executiveExtraQuery());

  const isLoading = overviewQuery.isLoading || portfolioQuery.isLoading || extraQuery.isLoading;
  const error = overviewQuery.error ?? portfolioQuery.error ?? extraQuery.error;
  const overview = overviewQuery.data;
  const portfolio = portfolioQuery.data;
  const extra = extraQuery.data;

  const refetchAll = () => {
    void overviewQuery.refetch();
    void portfolioQuery.refetch();
    void extraQuery.refetch();
  };

  const levelLabels = {
    high: t("level.high"),
    medium: t("level.medium"),
    low: t("level.low"),
  };

  return (
    <Page title={t("pageTitle")} subtitle={t("pageSubtitle")}>
      {/* Hàng lọc luôn hiển thị (kể cả lúc tải / lỗi) để vẫn đổi được kỳ báo cáo. */}
      {/* BE chưa có tham số lọc đơn vị / nguồn / trạng thái → mỗi pill chỉ có 1 lựa chọn mặc định. */}
      <div className="mb-5">
        <OverviewFilterBar
          refresh={{
            label: tFilters("refresh"),
            onRefresh: refetchAll,
            isRefreshing:
              overviewQuery.isFetching || portfolioQuery.isFetching || extraQuery.isFetching,
          }}
        >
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
            label={tFilters("unit")}
            value="all"
            options={[{ value: "all", label: tFilters("unitAll") }]}
          />
          <FilterPillSelect
            icon={Layers}
            label={tFilters("source")}
            value="all"
            options={[{ value: "all", label: tFilters("all") }]}
          />
          <FilterPillSelect
            icon={TrendingUp}
            label={tFilters("status")}
            value="all"
            options={[{ value: "all", label: tFilters("all") }]}
          />
        </OverviewFilterBar>
      </div>
      {isLoading && <DashboardSkeleton />}
      {!isLoading && Boolean(error) && <ErrorState error={error} onRetry={refetchAll} />}
      {!isLoading && !error && Boolean(overview) && Boolean(portfolio) && Boolean(extra) && (
        <div className="space-y-5">
          {/* Thứ tự khối theo ảnh 1-TQ: hero + KPI → xu hướng + cơ cấu → tiến độ + phễu → thu chi + MRR → nhân sự + tăng trưởng → hoạt động + cảnh báo → luồng điều hành. */}
          <ExecutiveHeroRow overview={overview!} portfolio={portfolio!} extra={extra!} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
            <FinancialPerformanceCard
              className="lg:col-span-3"
              monthlyTrend={overview!.monthlyTrend}
            />
            <RevenueStructureCard
              className="lg:col-span-2"
              title={t("revenueStructure.title")}
              subtitle={t("revenueStructure.subtitle")}
              centerLabel={t("revenueStructure.center")}
              items={extra!.revenueStructure}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <PortfolioProgressCard summary={portfolio!.summary} />
            <SalesFunnelCard funnel={extra!.funnel} />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <ExecutiveCashflowCard cashflow={extra!.cashflow} />
            <SaasMrrCard products={portfolio!.saasProducts} mrr={extra!.saasMrr} />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <HrEfficiencyCard hr={extra!.hr} />
            <GrowthCard growth={extra!.growth} />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <ActivitiesCard items={extra!.activities} />
            <ExecutiveAlertsCard
              title={t("alerts.title")}
              items={extra!.alerts}
              levelLabels={levelLabels}
            />
          </div>

          {/*
            [ĐÃ ẨN — 30/11/2026] Các khối dưới đây KHÔNG có trong ảnh 1-TQ của sếp, thuộc THIẾT KẾ CŨ
            (không đúng ý sếp). Dữ liệu THẬT từ BE vẫn còn nguyên (portfolio.projects / saasProducts /
            featuredPartners / ecosystemCoverage). Muốn bật lại: bỏ comment khối này + 2 import ở đầu file.
              - "Danh mục dự án"   → PriorityPortfolioCard
              - "Hiệu quả sản phẩm", "AI Agent (Sắp ra mắt)", "Đối tác nổi bật" → EcosystemSummaryCards

          <PriorityPortfolioCard summary={portfolio!.summary} projects={portfolio!.projects} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <EcosystemSummaryCards
              products={portfolio!.saasProducts}
              partners={portfolio!.featuredPartners}
              partnerTotal={overview!.partnersKpi.totalCount}
              coverage={portfolio!.ecosystemCoverage}
            />
          </div>
          */}

          <FlowStrip />
        </div>
      )}
    </Page>
  );
};
