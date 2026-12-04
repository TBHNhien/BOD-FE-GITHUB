"use client";

import { useQuery } from "@tanstack/react-query";
import { Award, CalendarDays, ChartPie, Network, Users, Wallet } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { companyExpenseQueries, toAmountNumber } from "@/features/company-expenses";
import { orgChartQueries, resolveOrgNodeLabel, type OrgChartNode } from "@/features/org-chart";
import { usePermissions } from "@/shared/auth/use-permissions";
import { DashboardSkeleton, ErrorState, OverviewGroup, Page } from "@/shared/components";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { HrDonutCard, type HrDonutRow } from "../components/hr/HrDonutCard";
import { HrOrgChartCard } from "../components/hr/HrOrgChartCard";
import {
  MONTH_YEAR_PERIOD_VALUES,
  useDashboardSearchParams,
} from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { executiveExtraQuery } from "../queries/executive.queries";
import { hrQueries } from "../queries/hr.queries";
import type { HrDepartment, HrKpi } from "../types/hr.type";
import { clampMonth, getBusinessTodayParts } from "../utils/dashboard-period.utils";
import { resolveHrPersonnelCost } from "../utils/hr-cost.utils";
import { deriveExecutiveFinance } from "../utils/profitability.utils";

const TENURE_COLORS = [
  "var(--chart-2)",
  "var(--chart-5)",
  "var(--chart-4)",
  "var(--chart-1)",
] as const;
/** Hiện hữu · Tuyển mới (xanh) · Nghỉ việc (đỏ). */
const FLOW_COLORS = ["var(--chart-4)", "var(--success)", "var(--destructive)"] as const;
const LEVEL_COLORS = ["var(--chart-3)", "var(--chart-1)", "var(--chart-4)"] as const;

/** Gom phòng ban BE về 4 khối chuẩn BOD nếu khớp từ khoá; nếu tất cả đã chuẩn thì giữ nguyên. */
const buildDivisionRows = (
  departments: readonly HrDepartment[],
  labels: { project: string; saas: string; backoffice: string; bod: string },
): HrDonutRow[] => {
  const totalReal = departments.reduce((sum, d) => sum + d.headcount, 0);
  if (totalReal <= 0) return [];

  const buckets = { project: 0, saas: 0, backoffice: 0, bod: 0 };
  let matchedAny = false;

  for (const dept of departments) {
    const key = `${dept.code} ${dept.name}`.toLowerCase();
    if (key.includes("bod") || key.includes("điều hành") || key.includes("giám đốc")) {
      buckets.bod += dept.headcount;
      matchedAny = true;
    } else if (
      key.includes("hcns") ||
      key.includes("nhân sự") ||
      key.includes("kế toán") ||
      key.includes("legal") ||
      key.includes("pháp chế") ||
      key.includes("hành chính") ||
      key.includes("hr")
    ) {
      buckets.backoffice += dept.headcount;
      matchedAny = true;
    } else if (key.includes("saas") || key.includes("sản phẩm") || key.includes("product")) {
      buckets.saas += dept.headcount;
      matchedAny = true;
    } else if (
      key.includes("dự án") ||
      key.includes("project") ||
      key.includes("solution") ||
      key.includes("triển khai")
    ) {
      buckets.project += dept.headcount;
      matchedAny = true;
    } else {
      buckets.project += dept.headcount;
    }
  }

  if (!matchedAny) {
    return departments.map((d) => ({ code: d.code, label: d.name, headcount: d.headcount }));
  }

  return [
    { code: "project", label: labels.project, headcount: buckets.project },
    { code: "saas", label: labels.saas, headcount: buckets.saas },
    { code: "backoffice", label: labels.backoffice, headcount: buckets.backoffice },
    { code: "bod", label: labels.bod, headcount: buckets.bod },
  ].filter((r) => r.headcount > 0);
};

/** Các phòng dưới từng lãnh đạo của Ban điều hành (lãnh đạo không có phòng con thì tự là một phòng). */
const orgDepartmentNodes = (roots: readonly OrgChartNode[]): OrgChartNode[] => {
  const bod = roots.find((node) => node.level === 0) ?? roots[0];
  return (bod?.children ?? []).flatMap((exec) =>
    exec.children.length > 0 ? exec.children : [exec],
  );
};

/**
 * 1.2 Nhân sự — 3 Section tiêu chuẩn theo biên bản họp BOD 03/12/2026:
 * (cập nhật họp BOD 04/12/2026: lọc Tháng/Năm mặc định tháng hiện tại)
 * 1. Cơ cấu & Phân loại: 4 biểu đồ tròn (Tổng/Mới/Nghỉ kèm chi phí bình quân — thay dải thẻ KPI,
 *    Cơ cấu phòng ban, Cơ cấu cấp độ, Cơ cấu thâm niên 4 mốc)
 * 3. Sơ đồ tổ chức: Org Chart phân nhánh theo cơ cấu kèm số lượng nhân sự
 */
export const HrView = () => {
  const t = useTranslations("overview.hr");
  const tTenure = useTranslations("overview.hr.tenures");
  const locale = useLocale();
  const { can } = usePermissions();
  const { params, setParams, setPeriod, filterParams, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams({
      allowedPeriods: MONTH_YEAR_PERIOD_VALUES,
      // Họp BOD 04/12: không chọn gì thì xem tháng hiện tại.
      defaultPeriod: "month",
    });

  const query = useQuery(hrQueries.detail(filterParams));
  const data = query.data;

  const canReadExpense = can("CompanyExpense.ReadAll");
  const activeMonth = clampMonth(params.month ?? getBusinessTodayParts().month);
  const expenseFilter =
    params.period === "month"
      ? { year: params.year, month: activeMonth }
      : params.period === "quarter"
        ? { year: params.year, quarter: params.quarter }
        : { year: params.year };

  const expenseSummary = useQuery({
    ...companyExpenseQueries.summary(expenseFilter),
    enabled: canReadExpense,
  });
  const canReadOrg = can("OrgUnit.Read");
  const orgTreeQuery = useQuery({
    ...orgChartQueries.tree({ includeInactive: false }),
    enabled: canReadOrg,
  });
  const overviewQuery = useQuery(dashboardQueries.overview(filterParams));
  const extraQuery = useQuery(executiveExtraQuery(filterParams));

  const realCost = expenseSummary.data;
  const hasRealCost = Boolean(realCost) && realCost!.totals.totalAmount !== null;
  const realTotalExpenseVnd = hasRealCost ? toAmountNumber(realCost!.totals.totalAmount) : null;
  const realPersonnel = hasRealCost
    ? realCost!.byCategory.find((c) => c.categoryCode === "PERSONNEL")
    : undefined;
  const hasRealPersonnel = Boolean(realPersonnel) && realPersonnel!.totals.totalAmount !== null;
  const bePersonnelVnd = hasRealPersonnel
    ? toAmountNumber(realPersonnel!.totals.totalAmount)
    : null;
  const bePersonnelSharePercent = hasRealPersonnel ? (realPersonnel!.sharePercent ?? 0) : null;

  const effectiveRevenueVnd =
    overviewQuery.data && extraQuery.data
      ? deriveExecutiveFinance(
          overviewQuery.data.financialPerformance,
          extraQuery.data,
          realTotalExpenseVnd,
        ).revenueVnd
      : (overviewQuery.data?.financialPerformance.revenue ?? 0);

  const hrCostResolved = resolveHrPersonnelCost({
    entered: data?.personnelCost,
    bePersonnelVnd,
    bePersonnelSharePercent,
    beTotalCompanyExpenseVnd: realTotalExpenseVnd,
    effectiveRevenueVnd,
  });

  const periodMonths = params.period === "month" ? 1 : params.period === "quarter" ? 3 : 12;
  const rawHeadcount = data?.kpis.find((k) => k.key === "headcount")?.value ?? 0;

  // Chi phí nhân sự bình quân / người / tháng; thiếu mẫu số → "—", không bù số mẫu.
  const costVnd = hrCostResolved.amountVnd;
  const avgCostVnd =
    costVnd !== null && costVnd > 0 && rawHeadcount > 0
      ? Math.round(costVnd / rawHeadcount / periodMonths)
      : null;
  const kpiOf = (key: HrKpi["key"]) => data?.kpis.find((k) => k.key === key);

  // Chart 1 (thay dải thẻ KPI): Tổng = Hiện hữu + Tuyển mới (xanh); Nghỉ việc (đỏ); chân thẻ là chi phí bình quân.
  const hiresNow = kpiOf("hires")?.value ?? 0;
  const leaversNow = kpiOf("leavers")?.value ?? 0;
  const flowRows: HrDonutRow[] = [
    {
      code: "existing",
      label: t("headcountFlow.existing"),
      headcount: Math.max(0, rawHeadcount - hiresNow),
    },
    { code: "hires", label: t("headcountFlow.hires"), headcount: hiresNow },
    { code: "leavers", label: t("headcountFlow.leavers"), headcount: leaversNow },
  ];

  // Section 2: 3 Biểu đồ tròn (Cơ cấu khối · Level · Thâm niên)
  const divisionRows = buildDivisionRows(data?.departments ?? [], {
    project: t("divisions.project"),
    saas: t("divisions.saas"),
    backoffice: t("divisions.backoffice"),
    bod: t("divisions.bod"),
  });

  // Cấp bậc: số nhập tay (HR_METRICS) tháng mới nhất trong kỳ; chưa nhập thì thẻ hiện trống.
  const levelRows: HrDonutRow[] = (data?.levels ?? []).map((row) => ({
    ...row,
    label: t(`levels.${row.code}`),
  }));

  // Thâm niên: BE hr-overview trả → dùng đúng số BE (rỗng thì thẻ hiện trống).
  const tenureRows: HrDonutRow[] = (data?.tenures ?? []).map((row) => ({
    ...row,
    label: tTenure(row.code),
  }));

  // Section 3: Org Chart thật; chưa có đơn vị nào thì thẻ hiện "chưa có dữ liệu".
  const orgRoots = orgTreeQuery.data ?? [];

  // Cơ cấu theo phòng ban = các phòng trên Org Chart; không có thì theo phòng ban HRM.
  const orgDepartmentRows: HrDonutRow[] = orgDepartmentNodes(orgRoots)
    .map((node) => ({
      code: String(node.id),
      label: resolveOrgNodeLabel(node, locale),
      headcount: node.subtreeHeadcount,
    }))
    .filter((row) => row.headcount > 0);
  const structureRows = orgDepartmentRows.length > 0 ? orgDepartmentRows : divisionRows;

  return (
    <Page
      titleIcon={OVERVIEW_ICONS.hr}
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
      {query.isLoading && <DashboardSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(data) && (
        <div className="space-y-7">
          <OverviewGroup title={t("sections.structure")} icon={ChartPie} tier="primary">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-4">
              <HrDonutCard
                titleIcon={Users}
                title={t("headcountFlow.title")}
                subtitle=""
                centerLabel={t("structure.center")}
                ariaLabel={t("headcountFlow.aria")}
                rows={flowRows}
                palette={FLOW_COLORS}
                footer={
                  <>
                    <p className="text-muted-foreground inline-flex items-center gap-1.5">
                      <Wallet aria-hidden className="text-primary size-4 shrink-0" />
                      {t("headcountFlow.avgCostLabel")}
                    </p>
                    <p className="mt-0.5">
                      <span className="text-foreground text-base font-bold tabular-nums">
                        {avgCostVnd !== null ? formatVndCurrency(avgCostVnd) : "—"}
                      </span>
                      {avgCostVnd !== null && (
                        <span className="text-muted-foreground">
                          {" "}
                          {t("headcountFlow.avgCostUnit")}
                        </span>
                      )}
                    </p>
                  </>
                }
              />
              <HrDonutCard
                titleIcon={ChartPie}
                sortDesc
                title={t("structure.title")}
                subtitle={t("structure.subtitle")}
                centerLabel={t("structure.center")}
                ariaLabel={t("structure.aria")}
                rows={structureRows}
              />
              <HrDonutCard
                titleIcon={Award}
                title={t("levels.title")}
                subtitle={t("levels.subtitle")}
                centerLabel={t("structure.center")}
                ariaLabel={t("levels.title")}
                rows={levelRows}
                palette={LEVEL_COLORS}
              />
              <HrDonutCard
                titleIcon={CalendarDays}
                title={t("tenures.title")}
                subtitle={t("tenures.subtitle")}
                centerLabel={t("structure.center")}
                ariaLabel={t("tenures.aria")}
                rows={tenureRows}
                palette={TENURE_COLORS}
              />
            </div>
          </OverviewGroup>

          <OverviewGroup title={t("sections.orgChart")} icon={Network} tier="primary">
            <HrOrgChartCard
              roots={orgRoots}
              title={t("orgChart.cardTitle")}
              isLoading={canReadOrg && orgTreeQuery.isPending}
              error={canReadOrg ? orgTreeQuery.error : undefined}
              onRetry={() => void orgTreeQuery.refetch()}
            />
          </OverviewGroup>
        </div>
      )}
    </Page>
  );
};
