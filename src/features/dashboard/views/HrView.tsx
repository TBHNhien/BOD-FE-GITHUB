"use client";

import { useQuery } from "@tanstack/react-query";
import { CalendarDays, ChartPie } from "lucide-react";
import { useTranslations } from "next-intl";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { DashboardSkeleton, ErrorState, FilterPillSelect, Page } from "@/shared/components";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { HrDonutCard } from "../components/hr/HrDonutCard";
import { HrHighlightsCard } from "../components/hr/HrHighlightsCard";
import { HrHiresLeaversCard } from "../components/hr/HrHiresLeaversCard";
import { HrKpiStrip } from "../components/hr/HrKpiStrip";
import { HrOrgChartCard } from "../components/hr/HrOrgChartCard";
import { HrTurnoverCard } from "../components/hr/HrTurnoverCard";
import { useDashboardSearchParams } from "../hooks/useDashboardSearchParams";
import { hrQueries } from "../queries/hr.queries";
import { shiftQuarter } from "../utils/dashboard-period.utils";

/** Màu 3 nhóm thâm niên: xanh lá, xanh dương, cam — theo ảnh sếp. */
const TENURE_COLORS = ["var(--chart-1)", "var(--chart-4)", "var(--chart-2)"] as const;

/** 1.4 Báo cáo Nhân sự & Org Chart (ảnh 4-TQ-ref, 01/12/2026) — toàn bộ là dữ liệu mẫu, BE chưa có module nhân sự. */
export const HrView = () => {
  const t = useTranslations("overview.hr");
  const tFilters = useTranslations("overview.executive.filters");
  const tPeriod = useTranslations("dashboard");
  const tDept = useTranslations("overview.hr.departments");
  const tTenure = useTranslations("overview.hr.tenures");
  const { params, setParams, setPeriod, filterParams, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams();
  const query = useQuery(hrQueries.detail(filterParams));
  const data = query.data;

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
      titleIcon={OVERVIEW_ICONS.hr}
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
      {query.isLoading && <DashboardSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(data) && (
        <div className="space-y-5">
          <HrKpiStrip kpis={data!.kpis} />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-[1.7fr_1fr_1.3fr_1.3fr]">
            <HrTurnoverCard monthly={data!.monthly} className="md:col-span-2 lg:col-span-1" />
            <HrHiresLeaversCard data={data!.hiresLeavers} period={params.period} />
            <HrDonutCard
              titleIcon={ChartPie}
              sortDesc
              title={t("structure.title")}
              subtitle={t("structure.subtitle")}
              centerLabel={t("structure.center")}
              ariaLabel={t("structure.aria")}
              rows={data!.departments.map((row) => ({ ...row, label: tDept(row.code) }))}
            />
            <HrDonutCard
              titleIcon={CalendarDays}
              title={t("tenures.title")}
              subtitle={t("tenures.subtitle")}
              centerLabel={t("structure.center")}
              ariaLabel={t("tenures.aria")}
              rows={data!.tenures.map((row) => ({ ...row, label: tTenure(row.code) }))}
              palette={TENURE_COLORS}
              detail="countPercent"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            <HrOrgChartCard departments={data!.departments} className="xl:col-span-7" />
            <HrHighlightsCard data={data!.highlights} className="xl:col-span-5" />
          </div>
        </div>
      )}
    </Page>
  );
};
