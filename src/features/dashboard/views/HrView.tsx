"use client";

import { useQuery } from "@tanstack/react-query";
import { Award, CalendarDays, ChartPie, Network, Users } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { companyExpenseQueries, toAmountNumber } from "@/features/company-expenses";
import { orgChartQueries, resolveOrgNodeLabel, type OrgChartNode } from "@/features/org-chart";
import { usePermissions } from "@/shared/auth/use-permissions";
import { DashboardSkeleton, ErrorState, OverviewGroup, Page } from "@/shared/components";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { HrDonutCard, type HrDonutRow } from "../components/hr/HrDonutCard";
import { HrKpiStrip } from "../components/hr/HrKpiStrip";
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

const TENURE_COLORS = ["var(--chart-1)", "var(--chart-4)", "var(--chart-2)"] as const;
const LEVEL_COLORS = [
  "var(--chart-3)",
  "var(--chart-1)",
  "var(--chart-4)",
  "var(--chart-2)",
  "var(--chart-5)",
] as const;

const SAMPLE_ORG_ROOTS: readonly OrgChartNode[] = [
  {
    id: 1,
    code: "BOD",
    name: "Ban Điều hành (3)",
    nameEn: "Executive Board (3)",
    level: 0,
    parentId: null,
    headcount: 3,
    subtreeHeadcount: 64,
    displayOrder: 1,
    isActive: true,
    children: [
      {
        id: 2,
        code: "PROJECT_DIV",
        name: "Nhóm Dự án",
        nameEn: "Project Division",
        level: 1,
        parentId: 1,
        headcount: 28,
        subtreeHeadcount: 28,
        displayOrder: 1,
        isActive: true,
        children: [],
      },
      {
        id: 3,
        code: "SAAS_DIV",
        name: "Nhóm SaaS",
        nameEn: "SaaS Division",
        level: 1,
        parentId: 1,
        headcount: 22,
        subtreeHeadcount: 22,
        displayOrder: 2,
        isActive: true,
        children: [],
      },
      {
        id: 4,
        code: "BACKOFFICE",
        name: "Khối HCNS – Kế toán – Legal",
        nameEn: "HR – Accounting – Legal",
        level: 1,
        parentId: 1,
        headcount: 11,
        subtreeHeadcount: 11,
        displayOrder: 3,
        isActive: true,
        children: [],
      },
    ],
  },
];

/** Gom phòng ban BE về 4 khối chuẩn BOD nếu khớp từ khoá; nếu tất cả đã chuẩn thì giữ nguyên. */
const buildDivisionRows = (
  departments: readonly HrDepartment[],
  labels: { project: string; saas: string; backoffice: string; bod: string },
): { rows: HrDonutRow[]; mock: boolean } => {
  const totalReal = departments.reduce((sum, d) => sum + d.headcount, 0);
  if (totalReal <= 0) {
    return {
      mock: true,
      rows: [
        { code: "project", label: labels.project, headcount: 28 },
        { code: "saas", label: labels.saas, headcount: 22 },
        { code: "backoffice", label: labels.backoffice, headcount: 11 },
        { code: "bod", label: labels.bod, headcount: 3 },
      ],
    };
  }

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
    return {
      mock: false,
      rows: departments.map((d) => ({ code: d.code, label: d.name, headcount: d.headcount })),
    };
  }

  return {
    mock: false,
    rows: [
      { code: "project", label: labels.project, headcount: buckets.project },
      { code: "saas", label: labels.saas, headcount: buckets.saas },
      { code: "backoffice", label: labels.backoffice, headcount: buckets.backoffice },
      { code: "bod", label: labels.bod, headcount: buckets.bod },
    ].filter((r) => r.headcount > 0),
  };
};

/** Các phòng dưới từng lãnh đạo của Ban điều hành (lãnh đạo không có phòng con thì tự là một phòng). */
const orgDepartmentNodes = (roots: readonly OrgChartNode[]): OrgChartNode[] => {
  const bod = roots.find((node) => node.level === 0) ?? roots[0];
  return (bod?.children ?? []).flatMap((exec) =>
    exec.children.length > 0 ? exec.children : [exec],
  );
};

const buildLevelRows = (
  baseHeadcount: number,
  labels: Record<"lead" | "senior" | "middle" | "junior" | "fresher", string>,
): HrDonutRow[] => {
  const total = baseHeadcount > 0 ? baseHeadcount : 64;
  const lead = Math.max(1, Math.round(total * 0.12));
  const senior = Math.max(1, Math.round(total * 0.25));
  const middle = Math.max(1, Math.round(total * 0.34));
  const junior = Math.max(1, Math.round(total * 0.19));
  const fresher = Math.max(0, total - lead - senior - middle - junior);
  return [
    { code: "lead", label: labels.lead, headcount: lead },
    { code: "senior", label: labels.senior, headcount: senior },
    { code: "middle", label: labels.middle, headcount: middle },
    { code: "junior", label: labels.junior, headcount: junior },
    { code: "fresher", label: labels.fresher, headcount: fresher },
  ].filter((r) => r.headcount > 0);
};

/**
 * 1.2 Nhân sự — 3 Section tiêu chuẩn theo biên bản họp BOD 03/12/2026:
 * 1. Thông tin nhân sự: Thẻ biến động (Tổng, Mới, Nghỉ, Tỷ lệ nghỉ) & Chỉ số bình quân (Chi phí BQ, Doanh thu BQ)
 * 2. Cơ cấu & Phân loại: 3 biểu đồ tròn trên cùng 1 hàng (Cơ cấu khối, Phân loại theo Level, Phân loại theo Thâm niên)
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
      defaultPeriod: "year",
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
  const effectiveHeadcount = rawHeadcount > 0 ? rawHeadcount : 64;

  // Section 1: Thông tin nhân sự (Biến động + Chỉ số bình quân)
  let kpis: HrKpi[] = [];
  if (data) {
    const baseKpis: HrKpi[] =
      rawHeadcount > 0
        ? data.kpis
        : [
            { key: "headcount", value: 64, delta: 6.7, deltaUnit: "percent", mock: true },
            { key: "hires", value: 6, delta: 20, deltaUnit: "percent", mock: true },
            { key: "leavers", value: 2, delta: -33.3, deltaUnit: "percent", mock: true },
            { key: "attritionRate", value: 3.1, delta: -1.4, deltaUnit: "points", mock: true },
          ];

    const hasRealAvgCost =
      hrCostResolved.amountVnd !== null && hrCostResolved.amountVnd > 0 && rawHeadcount > 0;
    const avgMonthlyCostVnd = hasRealAvgCost
      ? Math.round(hrCostResolved.amountVnd! / rawHeadcount / periodMonths)
      : 22_500_000;

    const hasRealProductivity = rawHeadcount > 0 && effectiveRevenueVnd > 0;
    const avgProductivityVnd = hasRealProductivity
      ? Math.round(effectiveRevenueVnd / rawHeadcount)
      : Math.round((42_400_000_000 * (periodMonths / 12)) / effectiveHeadcount);

    kpis = [
      ...baseKpis,
      {
        key: "avgCost",
        value: avgMonthlyCostVnd,
        delta: null,
        deltaUnit: "none",
        mock: !hasRealAvgCost,
      },
      {
        key: "productivity",
        value: avgProductivityVnd,
        delta: null,
        deltaUnit: "none",
        mock: !hasRealProductivity,
      },
    ];
  }

  // Section 2: 3 Biểu đồ tròn (Cơ cấu khối · Level · Thâm niên)
  const divisionData = buildDivisionRows(data?.departments ?? [], {
    project: t("divisions.project"),
    saas: t("divisions.saas"),
    backoffice: t("divisions.backoffice"),
    bod: t("divisions.bod"),
  });

  // shortcut: BE hr-overview chưa trả phân loại theo Level — tính tỷ trọng mẫu theo tổng quân số kèm data-mock.
  const levelRows = buildLevelRows(rawHeadcount, {
    lead: t("levels.lead"),
    senior: t("levels.senior"),
    middle: t("levels.middle"),
    junior: t("levels.junior"),
    fresher: t("levels.fresher"),
  });

  const realTenureSum = (data?.tenures ?? []).reduce((sum, item) => sum + item.headcount, 0);
  const tenureRows: HrDonutRow[] =
    realTenureSum > 0
      ? data!.tenures.map((row) => ({ ...row, label: tTenure(row.code) }))
      : [
          { code: "over2", label: tTenure("over2"), headcount: 26 },
          { code: "from1to2", label: tTenure("from1to2"), headcount: 23 },
          { code: "under1", label: tTenure("under1"), headcount: 15 },
        ];

  // Section 3: Org Chart (ưu tiên cây BE thật; nếu rỗng dùng cây mẫu 4 khối kèm data-mock)
  const hasRealOrgTree = Boolean(orgTreeQuery.data?.length);
  const orgRoots = hasRealOrgTree ? orgTreeQuery.data : SAMPLE_ORG_ROOTS;

  // Cơ cấu theo phòng ban = các phòng trên Org Chart (cùng số người với sơ đồ bên dưới).
  const orgDepartmentRows: HrDonutRow[] = hasRealOrgTree
    ? orgDepartmentNodes(orgRoots ?? []).map((node) => ({
        code: String(node.id),
        label: resolveOrgNodeLabel(node, locale),
        headcount: node.subtreeHeadcount,
      }))
    : [];
  const structureRows = orgDepartmentRows.some((row) => row.headcount > 0)
    ? { rows: orgDepartmentRows.filter((row) => row.headcount > 0), mock: false }
    : divisionData;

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
          <OverviewGroup title={t("sections.info")} icon={Users} tier="primary">
            <HrKpiStrip kpis={kpis} />
          </OverviewGroup>

          <OverviewGroup title={t("sections.structure")} icon={ChartPie} tier="primary">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              <HrDonutCard
                titleIcon={ChartPie}
                sortDesc
                mock={structureRows.mock}
                title={t("structure.title")}
                subtitle={t("structure.subtitle")}
                centerLabel={t("structure.center")}
                ariaLabel={t("structure.aria")}
                rows={structureRows.rows}
                detail="countPercent"
              />
              <HrDonutCard
                titleIcon={Award}
                mock
                title={t("levels.title")}
                subtitle={t("levels.subtitle")}
                centerLabel={t("structure.center")}
                ariaLabel={t("levels.title")}
                rows={levelRows}
                palette={LEVEL_COLORS}
                detail="countPercent"
              />
              <HrDonutCard
                titleIcon={CalendarDays}
                mock={realTenureSum <= 0}
                title={t("tenures.title")}
                subtitle={t("tenures.subtitle")}
                centerLabel={t("structure.center")}
                ariaLabel={t("tenures.aria")}
                rows={tenureRows}
                palette={TENURE_COLORS}
                detail="countPercent"
              />
            </div>
          </OverviewGroup>

          <OverviewGroup title={t("sections.orgChart")} icon={Network} tier="primary">
            <HrOrgChartCard
              roots={orgRoots}
              title={t("orgChart.cardTitle")}
              mock={!hasRealOrgTree}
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
