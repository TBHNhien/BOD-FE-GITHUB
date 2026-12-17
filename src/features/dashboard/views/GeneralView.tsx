"use client";

import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { useMemo, useState } from "react";
import { useQueries, useQuery } from "@tanstack/react-query";
import { FolderKanban, Layers, MapPin, PieChart, UsersRound } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DxProvinceProjectsDrawer,
  dxRevenueQueries,
  fromOverviewPeriod,
} from "@/features/digital-transform-revenue";
import { usePermissions } from "@/shared/auth/use-permissions";
import { ErrorState, OverviewGroup, Page, Skeleton } from "@/shared/components";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { cn } from "@/shared/utils/cn";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { StructureDonutCard } from "../components/executive/StructureDonutCard";
import {
  BusinessCustomerBarCard,
  type CustomerPillarItem,
} from "../components/general/BusinessCustomerBarCard";
import { MebiOsSubsystemAccountLineCard } from "../components/general/MebiOsSubsystemAccountLineCard";
import { GeneralDashboardSkeleton } from "../components/skeletons/GeneralDashboardSkeleton";
import {
  MONTH_YEAR_PERIOD_VALUES,
  useDashboardSearchParams,
} from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { generalQueries } from "../queries/general.queries";
import type {
  CustomerSegmentCode,
  ProjectPortfolioItem,
  SaasProductItem,
} from "../types/dashboard.type";
import type { RevenueStructureItem } from "../types/executive.type";
import type { SaasTopProductEntry } from "../types/general.type";

const BILLION = 1_000_000_000;

const DONUT_PALETTE = CHART_PALETTE;

const toShareItems = (
  raw: readonly { key: string; label: string; valueBillion: number }[],
): RevenueStructureItem[] => {
  const total = raw.reduce((sum, item) => sum + item.valueBillion, 0);
  return raw.map((item) => ({
    key: item.key,
    label: item.label,
    valueBillion: Math.round(item.valueBillion * 1000) / 1000,
    percent: total > 0 ? Math.round((item.valueBillion / total) * 100) : 0,
  }));
};

const buildProjectItems = (
  projects: readonly ProjectPortfolioItem[],
  otherLabel: string,
): RevenueStructureItem[] => {
  const positive = [...projects]
    .filter((p) => p.contractRevenue > 0)
    .sort((a, b) => b.contractRevenue - a.contractRevenue);

  if (positive.length > 0) {
    const top = positive.slice(0, 4);
    const restVnd = positive.slice(4).reduce((sum, p) => sum + p.contractRevenue, 0);
    const rows = top.map((p) => ({
      key: String(p.id),
      label: p.name,
      valueBillion: p.contractRevenue / BILLION,
    }));
    if (restVnd > 0) {
      rows.push({ key: "other-projects", label: otherLabel, valueBillion: restVnd / BILLION });
    }
    return toShareItems(rows);
  }
  // BE trả danh mục dự án nhưng chưa có doanh thu → thẻ rỗng, không bù số mẫu.
  return [];
};

const buildSaasItems = (
  beProducts: readonly SaasProductItem[],
  entryProducts: readonly SaasTopProductEntry[],
  otherLabel: string,
  scale: number,
): RevenueStructureItem[] => {
  const bePositive = [...beProducts].filter((p) => p.arr > 0).sort((a, b) => b.arr - a.arr);
  if (bePositive.length > 0) {
    const top = bePositive.slice(0, 4);
    const restVnd = bePositive.slice(4).reduce((sum, p) => sum + p.arr, 0);
    const rows = top.map((p) => ({
      key: String(p.id),
      label: p.name,
      valueBillion: (p.arr * scale) / BILLION,
    }));
    if (restVnd > 0) {
      rows.push({
        key: "other-saas",
        label: otherLabel,
        valueBillion: (restVnd * scale) / BILLION,
      });
    }
    return toShareItems(rows);
  }

  // Không có ARR từ BE → dùng thuê bao đã nhập; cả hai rỗng → thẻ rỗng, không bù số mẫu.
  return toShareItems(
    entryProducts.slice(0, 5).map((p) => ({
      key: p.id,
      label: p.name,
      valueBillion: (p.arrVnd * scale) / BILLION,
    })),
  );
};

/**
 * 1.3 Kinh doanh — theo biên bản họp BOD 03/12/2026:
 * - Bộ lọc chung: Tháng / Năm
 * - Section 1: 3 Biểu đồ tròn chi tiết doanh thu 3 mảng (Dự án · SaaS · Chuyển đổi số theo Tỉnh/Thành) kèm giải thích bên cạnh
 * - Section 2: Biểu đồ đường số lượng Khách hàng giữa 3 mảng chính (`/customer-segments`)
 */
export const GeneralView = () => {
  const t = useTranslations("overview.general");
  const tAxis = useTranslations("common.chartAxis");
  const { can } = usePermissions();
  const canReadDx = can("DigitalTransformationRevenue.Read");
  const [drillProvince, setDrillProvince] = useState<{
    id: number;
    name: string;
  } | null>(null);
  const { params, setParams, setPeriod, filterParams, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams({
      allowedPeriods: MONTH_YEAR_PERIOD_VALUES,
      defaultPeriod: "year",
    });

  const [overviewQuery, portfolioQuery, mockQuery] = useQueries({
    queries: [
      dashboardQueries.overview(filterParams),
      dashboardQueries.portfolio(filterParams),
      generalQueries.mock(filterParams),
    ],
  });

  const dxPeriodParams = useMemo(
    () =>
      fromOverviewPeriod({
        period: params.period,
        year: params.year,
        month: params.month,
        quarter: params.quarter,
      }),
    [params.month, params.period, params.quarter, params.year],
  );

  const segmentsQuery = useQuery(dashboardQueries.customerSegments(filterParams));

  const dxSummaryQuery = useQuery({
    ...dxRevenueQueries.summary(dxPeriodParams),
    enabled: canReadDx,
  });

  const isLoading = overviewQuery.isLoading || portfolioQuery.isLoading || mockQuery.isLoading;
  const isRefreshing =
    overviewQuery.isPlaceholderData ||
    portfolioQuery.isPlaceholderData ||
    mockQuery.isPlaceholderData ||
    segmentsQuery.isPlaceholderData ||
    dxSummaryQuery.isPlaceholderData;
  const error = overviewQuery.error ?? portfolioQuery.error ?? mockQuery.error;
  const overview = overviewQuery.data;
  const portfolio = portfolioQuery.data;
  const mock = mockQuery.data;

  const refetchAll = () => {
    void overviewQuery.refetch();
    void portfolioQuery.refetch();
    void mockQuery.refetch();
    void segmentsQuery.refetch();
    if (canReadDx) void dxSummaryQuery.refetch();
  };

  const scale = params.period === "month" ? 1 / 12 : 1;
  const hasData = Boolean(overview) && Boolean(portfolio) && Boolean(mock);

  const projectItems = hasData
    ? buildProjectItems(portfolio!.projects, t("pillars.otherProjects"))
    : [];

  const saasItems = hasData
    ? buildSaasItems(
        portfolio!.saasProducts,
        mock!.saasPillar.portfolio.topProducts,
        t("pillars.otherProducts"),
        scale,
      )
    : [];

  const provinceDonut = (() => {
    if (!canReadDx) {
      return { items: [] as RevenueStructureItem[], mock: true, hide: true };
    }
    if (dxSummaryQuery.isLoading || dxSummaryQuery.isError) {
      return { items: [] as RevenueStructureItem[], mock: false, hide: false };
    }
    const provinces = dxSummaryQuery.data?.provinces ?? [];
    if (provinces.length === 0) {
      return { items: [] as RevenueStructureItem[], mock: false, hide: false };
    }
    return {
      hide: false,
      mock: false,
      items: provinces.map((p) => ({
        key: String(p.provinceId),
        label: p.provinceName,
        valueBillion: Math.round((p.revenue / BILLION) * 1000) / 1000,
        percent: p.percentage,
      })),
    };
  })();

  const segmentStyle: Record<CustomerSegmentCode, { label: string; color: string }> = {
    PROJECT: { label: t("pillars.projectShort"), color: CHART_PALETTE[0] },
    SAAS: { label: t("pillars.saasShort"), color: CHART_PALETTE[1] },
    DIGITAL_TRANSFORMATION: { label: t("pillars.dxShort"), color: CHART_PALETTE[2] },
  };
  const customerPillars: CustomerPillarItem[] = (segmentsQuery.data?.segments ?? []).map(
    (item) => ({
      key: item.segment,
      label: segmentStyle[item.segment]?.label ?? item.label,
      count: item.count,
      percent: item.percentage,
      unit: item.unit,
      color: segmentStyle[item.segment]?.color ?? CHART_PALETTE[3],
    }),
  );

  return (
    <Page
      titleIcon={OVERVIEW_ICONS.general}
      title={t("title")}
      actions={
        <DashboardPeriodFilter
          variant="pill"
          hideLabel
          modes={MONTH_YEAR_PERIOD_VALUES}
          params={params}
          canStepNext={canStepNext}
          onPeriodChange={setPeriod}
          onStep={stepPeriod}
          onSelectMonth={(year, month) => void setParams({ year, month })}
          onSelectQuarter={(year, quarter) => void setParams({ year, quarter })}
          onSelectYear={(year) => void setParams({ year })}
          onGoCurrent={goToCurrent}
        />
      }
    >
      {isLoading && <GeneralDashboardSkeleton />}
      {!isLoading && Boolean(error) && <ErrorState error={error} onRetry={refetchAll} />}
      {!isLoading && !error && hasData && (
        <div
          className={cn("space-y-7 transition-opacity duration-200", isRefreshing && "opacity-65")}
        >
          <OverviewGroup
            title={t("sections.revenueByPillar")}
            titleNote={tAxis("billionVndNote")}
            icon={PieChart}
            tier="primary"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              <StructureDonutCard
                titleIcon={FolderKanban}
                title={t("pillars.projectTitle")}
                centerLabel={t("pillars.centerRevenue")}
                items={projectItems}
                colors={DONUT_PALETTE}
                legendLayout="below-split"
                unitless
              />
              <StructureDonutCard
                titleIcon={Layers}
                title={t("pillars.saasTitle")}
                centerLabel={t("pillars.centerRevenue")}
                items={saasItems}
                colors={DONUT_PALETTE}
                legendLayout="below-split"
                unitless
              />
              {!provinceDonut.hide && (
                <StructureDonutCard
                  titleIcon={MapPin}
                  title={t("pillars.dxProvinceTitle")}
                  centerLabel={t("pillars.centerRevenue")}
                  items={provinceDonut.items}
                  colors={DONUT_PALETTE}
                  mock={provinceDonut.mock}
                  legendLayout="below-split"
                  unitless
                  onItemClick={(key) => {
                    const province = dxSummaryQuery.data?.provinces.find(
                      (p) => String(p.provinceId) === key,
                    );
                    if (!province) return;
                    setDrillProvince({
                      id: province.provinceId,
                      name: province.provinceName,
                    });
                  }}
                />
              )}
            </div>
          </OverviewGroup>

          <OverviewGroup
            title={t("sections.customerDistribution")}
            icon={UsersRound}
            tier="primary"
          >
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              {segmentsQuery.isLoading && <Skeleton className="h-80 w-full rounded-2xl" />}
              {segmentsQuery.isError && (
                <ErrorState
                  error={segmentsQuery.error}
                  onRetry={() => void segmentsQuery.refetch()}
                />
              )}
              {segmentsQuery.isSuccess && (
                <BusinessCustomerBarCard
                  items={customerPillars}
                  monthlyTrend={segmentsQuery.data.monthlyTrend ?? []}
                  total={segmentsQuery.data.totalCount}
                />
              )}

              {/* Chờ BE bổ sung API trả số lượng account theo từng subsystem MebiOS theo tháng (họp BOD 16/12). */}
              <MebiOsSubsystemAccountLineCard
                series={(portfolio?.saasProducts ?? []).map((product) => ({
                  key: String(product.id),
                  label: product.name,
                  monthlyCounts: [],
                  currentCount: 0,
                }))}
                totalAccounts={0}
              />
            </div>
          </OverviewGroup>
        </div>
      )}

      <DxProvinceProjectsDrawer
        open={Boolean(drillProvince)}
        onOpenChange={(open) => {
          if (!open) setDrillProvince(null);
        }}
        provinceName={drillProvince?.name ?? ""}
        projects={
          dxSummaryQuery.data?.provinces.find(
            (province) => province.provinceId === drillProvince?.id,
          )?.projects ?? []
        }
      />
    </Page>
  );
};
