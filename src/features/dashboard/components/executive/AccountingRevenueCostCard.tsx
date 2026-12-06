"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChartColumn, TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  ComboChart,
  ErrorState,
  SectionCard,
  Skeleton,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/shared/components";
import { dashboardQueries } from "../../queries/dashboard.queries";
import { DASHBOARD_PERIOD_TYPE } from "../../types/dashboard.type";
import { SeriesLegend } from "./chart-parts";

const BILLION = 1_000_000_000;
const REVENUE_COLOR = "var(--chart-1)";
const COST_COLOR = "var(--chart-2)";

type Range = "quarter" | "year";

/**
 * Kế toán — "Doanh thu và Chi phí" (họp BOD 04/12/2026): 2 cột song song mỗi tháng,
 * lọc riêng Quý (3 tháng của quý chứa tháng đang xem) / Năm (12 tháng).
 */
export const AccountingRevenueCostCard = ({ year, month }: { year: number; month: number }) => {
  const t = useTranslations("overview.executive.accountingSection");
  const [range, setRange] = useState<Range>("quarter");

  const query = useQuery(
    dashboardQueries.overview(
      range === "quarter"
        ? { periodType: DASHBOARD_PERIOD_TYPE.Quarter, year, quarter: Math.ceil(month / 3) }
        : { periodType: DASHBOARD_PERIOD_TYPE.Year, year },
    ),
  );
  const points = query.data?.monthlyTrend ?? [];
  const missingProjects = query.data?.financialPerformance.missingFinancialDataCount ?? 0;
  const toBillion = (vnd: number) => Math.round((vnd / BILLION) * 100) / 100;

  return (
    <SectionCard
      titleIcon={ChartColumn}
      title={t("revenueCostTitle")}
      // Cao bằng thẻ Hồ sơ bên cạnh, biểu đồ nằm giữa theo chiều dọc.
      centerBody
      headerRight={
        <Tabs value={range} onValueChange={(value) => setRange(value as Range)}>
          <TabsList aria-label={t("rangeAria")}>
            <TabsTrigger value="quarter">{t("rangeQuarter")}</TabsTrigger>
            <TabsTrigger value="year">{t("rangeYear")}</TabsTrigger>
          </TabsList>
        </Tabs>
      }
    >
      {query.isLoading && <Skeleton className="h-60 w-full rounded-xl" />}
      {query.isError && <ErrorState error={query.error} onRetry={() => void query.refetch()} />}
      {query.isSuccess && (
        <div className="space-y-3 pt-1.5">
          <ComboChart
            labels={points.map((p) => p.label)}
            bars={[
              {
                label: t("revenue"),
                color: REVENUE_COLOR,
                values: points.map((p) => toBillion(p.revenue)),
              },
              { label: t("cost"), color: COST_COLOR, values: points.map((p) => toBillion(p.cost)) },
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
          {missingProjects > 0 && (
            <p className="text-muted-foreground flex items-center justify-center gap-1.5 text-center text-xs">
              <TriangleAlert aria-hidden className="text-warning size-3.5 shrink-0" />
              {t("missingFinance", { count: missingProjects })}
            </p>
          )}
        </div>
      )}
    </SectionCard>
  );
};
