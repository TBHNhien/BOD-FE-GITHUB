"use client";

import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { useQuery } from "@tanstack/react-query";
import { ChartColumn } from "lucide-react";
import { useTranslations } from "next-intl";
import { ComboChart, ErrorState, SectionCard, Skeleton } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { dashboardQueries } from "../../queries/dashboard.queries";
import {
  DASHBOARD_PERIOD_TYPE,
  type ExecutiveDashboardFilterParams,
} from "../../types/dashboard.type";
import { SeriesLegend } from "./chart-parts";
import { formatMonthShort } from "@/shared/utils/active-locale";

const BILLION = 1_000_000_000;
const REVENUE_COLOR = CHART_PALETTE[0];
const COST_COLOR = CHART_PALETTE[1];

/**
 * Kế toán — "Doanh thu và Chi phí", số phát sinh từng tháng. Theo bộ lọc kỳ: Năm → 12 tháng, Tháng → đúng tháng đó.
 * Doanh thu = Tổng doanh thu nhập tay (Danh mục & từ điển → Chi phí doanh nghiệp → thẻ Tổng Doanh Thu);
 * Chi phí = `costTotal` do BE tự tính từng tháng (Chi phí doanh nghiệp (không cộng giá vốn)), không nhập tay.
 */
export const AccountingRevenueCostCard = ({
  filterParams,
}: {
  filterParams: ExecutiveDashboardFilterParams;
}) => {
  const t = useTranslations("overview.executive.accountingSection");
  const year = filterParams.year ?? new Date().getFullYear();
  const query = useQuery(dashboardQueries.revenueCostMonths(year));

  const singleMonth =
    filterParams.periodType === DASHBOARD_PERIOD_TYPE.Month ? filterParams.month : undefined;
  const points = (query.data?.months ?? []).filter(
    (m) => singleMonth === undefined || m.month === singleMonth,
  );
  const toBillion = (vnd: number | null) => Math.round(((vnd ?? 0) / BILLION) * 1000) / 1000;

  return (
    <SectionCard
      titleIcon={ChartColumn}
      title={t("revenueCostTitle")}
      // Cao bằng thẻ Hồ sơ bên cạnh, biểu đồ nằm giữa theo chiều dọc.
      centerBody
    >
      {query.isLoading && <Skeleton className="h-60 w-full rounded-xl" />}
      {query.isError && <ErrorState error={query.error} onRetry={() => void query.refetch()} />}
      {query.isSuccess && (
        <div
          className={cn(
            "space-y-3 pt-1.5 transition-opacity duration-200",
            query.isPlaceholderData && "opacity-60",
          )}
        >
          <ComboChart
            labels={points.map((p) => formatMonthShort(p.month))}
            bars={[
              {
                label: t("revenue"),
                color: REVENUE_COLOR,
                values: points.map((p) => toBillion(p.revenueTotal)),
              },
              {
                label: t("cost"),
                color: COST_COLOR,
                values: points.map((p) => toBillion(p.costTotal)),
              },
            ]}
            xAxis="month"
            yAxis="billionVnd"
            ariaLabel={t("revenueCostTitle")}
          />
          <div className="flex justify-center">
            <SeriesLegend
              items={[
                { label: t("revenue"), color: REVENUE_COLOR },
                { label: t("cost"), color: COST_COLOR },
              ]}
            />
          </div>
        </div>
      )}
    </SectionCard>
  );
};
