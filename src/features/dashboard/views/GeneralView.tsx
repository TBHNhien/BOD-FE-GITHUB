"use client";

import { useMemo, useState } from "react";
import { useQueries, useQuery } from "@tanstack/react-query";
import { FolderKanban, Layers, MapPin, PieChart, UsersRound } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DxProvinceMonthsDrawer,
  dxRevenueQueries,
  fromOverviewPeriod,
} from "@/features/digital-transform-revenue";
import { usePermissions } from "@/shared/auth/use-permissions";
import { DashboardSkeleton, ErrorState, OverviewGroup, Page } from "@/shared/components";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { StructureDonutCard } from "../components/executive/StructureDonutCard";
import {
  BusinessCustomerBarCard,
  type CustomerPillarItem,
} from "../components/general/BusinessCustomerBarCard";
import {
  MONTH_YEAR_PERIOD_VALUES,
  useDashboardSearchParams,
} from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { generalQueries } from "../queries/general.queries";
import type { ProjectPortfolioItem, SaasProductItem } from "../types/dashboard.type";
import type { RevenueStructureItem } from "../types/executive.type";
import type { SaasTopProductEntry } from "../types/general.type";

const BILLION = 1_000_000_000;

const DONUT_PALETTE = [
  "var(--chart-1)",
  "var(--chart-4)",
  "var(--chart-2)",
  "var(--chart-5)",
  "var(--chart-3)",
] as const;

const toShareItems = (
  raw: readonly { key: string; label: string; valueBillion: number }[],
): RevenueStructureItem[] => {
  const total = raw.reduce((sum, item) => sum + item.valueBillion, 0);
  return raw.map((item) => ({
    key: item.key,
    label: item.label,
    valueBillion: Math.round(item.valueBillion * 100) / 100,
    percent: total > 0 ? Math.round((item.valueBillion / total) * 100) : 0,
  }));
};

const buildProjectItems = (
  projects: readonly ProjectPortfolioItem[],
  otherLabel: string,
  scale: number,
): { items: RevenueStructureItem[]; mock: boolean } => {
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
    return { items: toShareItems(rows), mock: false };
  }

  return {
    mock: true,
    items: toShareItems([
      { key: "new-crm", label: "New CRM Enterprise", valueBillion: 5.4 * scale },
      { key: "project-360", label: "Project 360", valueBillion: 4.2 * scale },
      { key: "customer-360", label: "Customer 360", valueBillion: 3.6 * scale },
      { key: "erp-agri", label: "ERP Nông nghiệp số", valueBillion: 2.9 * scale },
    ]),
  };
};

const buildSaasItems = (
  beProducts: readonly SaasProductItem[],
  entryProducts: readonly SaasTopProductEntry[],
  otherLabel: string,
  scale: number,
): { items: RevenueStructureItem[]; mock: boolean } => {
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
    return { items: toShareItems(rows), mock: false };
  }

  if (entryProducts.length > 0) {
    return {
      mock: false,
      items: toShareItems(
        entryProducts.slice(0, 5).map((p) => ({
          key: p.id,
          label: p.name,
          valueBillion: (p.arrVnd * scale) / BILLION,
        })),
      ),
    };
  }

  return {
    mock: true,
    items: toShareItems([
      { key: "mebi-crm", label: "Mebi CRM", valueBillion: 4.8 * scale },
      { key: "mebi-cdp", label: "Mebi CDP", valueBillion: 3.9 * scale },
      { key: "mebi-call", label: "Mebi CallCenter", valueBillion: 2.8 * scale },
      { key: "mebi-hrm", label: "Mebi HRM", valueBillion: 2.1 * scale },
    ]),
  };
};

/**
 * 1.3 Kinh doanh — theo biên bản họp BOD 03/12/2026:
 * - Bộ lọc chung: Tháng / Năm
 * - Section 1: 3 Biểu đồ tròn chi tiết doanh thu 3 mảng (Dự án · SaaS · Chuyển đổi số theo Tỉnh/Thành) kèm giải thích bên cạnh
 * - Section 2: 1 Biểu đồ cột so sánh số lượng Khách hàng giữa 3 mảng chính
 */
export const GeneralView = () => {
  const t = useTranslations("overview.general");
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

  const dxSummaryQuery = useQuery({
    ...dxRevenueQueries.summary(dxPeriodParams),
    enabled: canReadDx,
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
    if (canReadDx) void dxSummaryQuery.refetch();
  };

  const scale = params.period === "month" ? 1 / 12 : 1;
  const hasData = Boolean(overview) && Boolean(portfolio) && Boolean(mock);

  const projectDonut = hasData
    ? buildProjectItems(portfolio!.projects, t("pillars.otherProjects"), scale)
    : { items: [], mock: true };

  const saasDonut = hasData
    ? buildSaasItems(
        portfolio!.saasProducts,
        mock!.saasPillar.portfolio.topProducts,
        t("pillars.otherProducts"),
        scale,
      )
    : { items: [], mock: true };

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
      items: toShareItems(
        provinces.map((p) => ({
          key: String(p.provinceId),
          label: p.provinceName,
          valueBillion: p.revenue / BILLION,
        })),
      ),
    };
  })();

  const realSaasCustomers =
    mock?.saasPillar.portfolio.activeCustomers ??
    portfolio?.saasProducts.reduce((sum, p) => sum + p.customerCount, 0) ??
    0;
  const realProjectCount = portfolio?.projects.length ?? 0;

  const customerPillars: CustomerPillarItem[] = [
    {
      key: "project",
      label: t("pillars.projectShort"),
      count: realProjectCount > 0 ? realProjectCount : params.period === "month" ? 14 : 28,
      color: "var(--chart-1)",
    },
    {
      key: "saas",
      label: t("pillars.saasShort"),
      count: realSaasCustomers > 0 ? realSaasCustomers : params.period === "month" ? 162 : 186,
      color: "var(--chart-4)",
    },
    {
      key: "digitalTransformation",
      label: t("pillars.dxShort"),
      count: params.period === "month" ? 9 : 19,
      color: "var(--chart-2)",
    },
  ];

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
      {isLoading && <DashboardSkeleton />}
      {!isLoading && Boolean(error) && <ErrorState error={error} onRetry={refetchAll} />}
      {!isLoading && !error && hasData && (
        <div className="space-y-7">
          <OverviewGroup title={t("sections.revenueByPillar")} icon={PieChart} tier="primary">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              <StructureDonutCard
                titleIcon={FolderKanban}
                title={t("pillars.projectTitle")}
                centerLabel={t("pillars.centerRevenue")}
                items={projectDonut.items}
                colors={DONUT_PALETTE}
                mock={projectDonut.mock}
              />
              <StructureDonutCard
                titleIcon={Layers}
                title={t("pillars.saasTitle")}
                centerLabel={t("pillars.centerRevenue")}
                items={saasDonut.items}
                colors={DONUT_PALETTE}
                mock={saasDonut.mock}
              />
              {!provinceDonut.hide && (
                <StructureDonutCard
                  titleIcon={MapPin}
                  title={t("pillars.dxProvinceTitle")}
                  centerLabel={t("pillars.centerRevenue")}
                  items={provinceDonut.items}
                  colors={DONUT_PALETTE}
                  mock={provinceDonut.mock}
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
            <BusinessCustomerBarCard items={customerPillars} mock />
          </OverviewGroup>
        </div>
      )}

      <DxProvinceMonthsDrawer
        open={Boolean(drillProvince)}
        onOpenChange={(open) => {
          if (!open) setDrillProvince(null);
        }}
        provinceId={drillProvince?.id ?? null}
        provinceName={drillProvince?.name ?? ""}
        periodParams={dxPeriodParams}
      />
    </Page>
  );
};
