"use client";

import { useQueries, useQuery } from "@tanstack/react-query";
import { ChartPie, Landmark, ReceiptText, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  companyExpenseQueries,
  resolveExpenseCategoryColor,
  toAmountNumber,
  type CompanyExpenseRecord,
} from "@/features/company-expenses";
import { usePermissions } from "@/shared/auth/use-permissions";
import { DashboardSkeleton, ErrorState, FilterPillSelect, Page } from "@/shared/components";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { OverviewGroup } from "../components/OverviewGroupHeader";
import { AccountingDocumentsCard } from "../components/executive/AccountingDocumentsCard";
import {
  AccountingObligationsChartCard,
  type MonthlyAccountingObligation,
} from "../components/executive/AccountingObligationsChartCard";
import {
  ExecutiveCashflowBarCard,
  type MonthlyCashflowPoint,
} from "../components/executive/ExecutiveCashflowBarCard";
import {
  ExecutivePnlDonutCard,
  type PnlOverviewFigures,
} from "../components/executive/ExecutivePnlDonutCard";
import { StructureDonutCard } from "../components/executive/StructureDonutCard";
import {
  OVERVIEW_UI_PERIOD_VALUES,
  useDashboardSearchParams,
} from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { executiveExtraQuery } from "../queries/executive.queries";
import type { RevenueStructureItem } from "../types/executive.type";
import {
  clampMonth,
  getBusinessTodayParts,
  shiftMonth,
  shiftQuarter,
} from "../utils/dashboard-period.utils";
import { deriveExecutiveFinance, deriveProfitabilityFromEntry } from "../utils/profitability.utils";

const BILLION = 1_000_000_000;

const REVENUE_4_COLORS = [
  "var(--chart-4)",
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-5)",
] as const;

const COST_7_COLORS = [
  "var(--chart-1)",
  "var(--chart-4)",
  "var(--chart-2)",
  "var(--chart-5)",
  "var(--chart-3)",
  "var(--primary)",
  "var(--muted-foreground)",
] as const;

const SAMPLE_OBLIGATIONS_12M: readonly MonthlyAccountingObligation[] = [
  { label: "T1", salary: 1.32, operations: 0.34, tax: 0.28, insurance: 0.26, other: 0.14 },
  { label: "T2", salary: 1.34, operations: 0.31, tax: 0.25, insurance: 0.26, other: 0.12 },
  { label: "T3", salary: 1.38, operations: 0.36, tax: 0.39, insurance: 0.27, other: 0.16 },
  { label: "T4", salary: 1.4, operations: 0.35, tax: 0.3, insurance: 0.27, other: 0.15 },
  { label: "T5", salary: 1.42, operations: 0.37, tax: 0.31, insurance: 0.28, other: 0.14 },
  { label: "T6", salary: 1.45, operations: 0.39, tax: 0.44, insurance: 0.28, other: 0.18 },
  { label: "T7", salary: 1.46, operations: 0.36, tax: 0.32, insurance: 0.29, other: 0.15 },
  { label: "T8", salary: 1.48, operations: 0.38, tax: 0.33, insurance: 0.29, other: 0.16 },
  { label: "T9", salary: 1.5, operations: 0.41, tax: 0.46, insurance: 0.3, other: 0.19 },
  { label: "T10", salary: 1.52, operations: 0.39, tax: 0.35, insurance: 0.3, other: 0.15 },
  { label: "T11", salary: 1.54, operations: 0.4, tax: 0.36, insurance: 0.31, other: 0.17 },
  { label: "T12", salary: 1.62, operations: 0.44, tax: 0.52, insurance: 0.31, other: 0.22 },
];

const SAMPLE_CASHFLOW_12M: readonly MonthlyCashflowPoint[] = [
  { label: "T1", cashInBillion: 2.8, cashOutBillion: 2.34 },
  { label: "T2", cashInBillion: 2.5, cashOutBillion: 2.28 },
  { label: "T3", cashInBillion: 3.4, cashOutBillion: 2.56 },
  { label: "T4", cashInBillion: 3.1, cashOutBillion: 2.47 },
  { label: "T5", cashInBillion: 3.3, cashOutBillion: 2.52 },
  { label: "T6", cashInBillion: 3.9, cashOutBillion: 2.74 },
  { label: "T7", cashInBillion: 3.2, cashOutBillion: 2.58 },
  { label: "T8", cashInBillion: 3.5, cashOutBillion: 2.64 },
  { label: "T9", cashInBillion: 4.1, cashOutBillion: 2.86 },
  { label: "T10", cashInBillion: 3.7, cashOutBillion: 2.71 },
  { label: "T11", cashInBillion: 4.0, cashOutBillion: 2.78 },
  { label: "T12", cashInBillion: 4.8, cashOutBillion: 3.11 },
];

const buildObligationsFromRecords = (
  records: readonly CompanyExpenseRecord[],
): { months: MonthlyAccountingObligation[]; hasReal: boolean } => {
  const buckets: MonthlyAccountingObligation[] = Array.from({ length: 12 }, (_, idx) => ({
    label: `T${idx + 1}`,
    salary: 0,
    operations: 0,
    tax: 0,
    insurance: 0,
    other: 0,
  }));

  let hasReal = false;
  for (const rec of records) {
    if (rec.amount === null) continue;
    const valBillion = toAmountNumber(rec.amount) / BILLION;
    if (!(valBillion > 0)) continue;
    const monthNum = Number(rec.periodStart.slice(5, 7));
    if (monthNum < 1 || monthNum > 12) continue;

    hasReal = true;
    const code = rec.categoryCode.toUpperCase();
    const name = rec.categoryName.toLowerCase();
    const row = buckets[monthNum - 1];

    if (code === "PERSONNEL" || name.includes("lương") || name.includes("nhân sự")) {
      row.salary += valBillion;
    } else if (code.includes("TAX") || name.includes("thuế")) {
      row.tax += valBillion;
    } else if (code.includes("INSURANCE") || name.includes("bhxh") || name.includes("bảo hiểm")) {
      row.insurance += valBillion;
    } else if (
      code === "OPERATIONS" ||
      code === "INFRASTRUCTURE_CLOUD" ||
      name.includes("vận hành") ||
      name.includes("văn phòng")
    ) {
      row.operations += valBillion;
    } else {
      row.other += valBillion;
    }
  }

  return { months: buckets, hasReal };
};

/**
 * 1.1 Điều hành (Tài chính – Kế toán) — 3 Section gọn theo biên bản họp BOD 03/12/2026:
 * 1. Tài chính: 3 biểu đồ tròn (Tổng quan P&L, Cơ cấu doanh thu 4 nguồn, Cơ cấu chi phí 7 nhóm)
 * 2. Kế toán: Cột chồng 5 màu 12 tháng + Danh sách file PDF BCTC (xem preview nửa màn hình)
 * 3. Dòng tiền: 1 Biểu đồ cột so sánh Thực thu & Thực chi theo tháng (không gộp Dự chi hay Công nợ)
 */
export const DashboardView = () => {
  const t = useTranslations("overview.executive");
  const tPeriod = useTranslations("dashboard");
  const { params, setParams, setPeriod, filterParams, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams({ allowedPeriods: OVERVIEW_UI_PERIOD_VALUES });

  const [overviewQuery, portfolioQuery] = useQueries({
    queries: [dashboardQueries.overview(filterParams), dashboardQueries.portfolio(filterParams)],
  });
  const extraQuery = useQuery(executiveExtraQuery(filterParams));

  const { can } = usePermissions();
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
  const yearExpenseQuery = useQuery({
    ...companyExpenseQueries.yearMonths(params.year),
    enabled: canReadExpense,
  });

  const realCost = expenseSummary.data;
  const hasRealCost =
    Boolean(realCost) &&
    realCost!.totals.totalAmount !== null &&
    toAmountNumber(realCost!.totals.totalAmount) > 0;
  const realOpexVnd = hasRealCost ? toAmountNumber(realCost!.totals.totalAmount) : null;

  const isLoading = overviewQuery.isLoading || portfolioQuery.isLoading || extraQuery.isLoading;
  const error = overviewQuery.error ?? portfolioQuery.error ?? extraQuery.error;
  const overview = overviewQuery.data;
  const extra = extraQuery.data;

  const refetchAll = () => {
    void overviewQuery.refetch();
    void portfolioQuery.refetch();
    void extraQuery.refetch();
  };

  // Nhãn "So với" theo Tháng / Quý / Năm
  let compareLabel: string;
  if (params.period === "month") {
    const prevM = shiftMonth({ year: params.year, month: activeMonth }, -1);
    compareLabel = tPeriod("monthLabel", { month: prevM.month, year: prevM.year });
  } else if (params.period === "quarter") {
    const prevQ = shiftQuarter({ year: params.year, quarter: params.quarter }, -1);
    compareLabel = tPeriod("quarterLabel", { quarter: prevQ.quarter, year: prevQ.year });
  } else {
    compareLabel = tPeriod("yearLabel", { year: params.year - 1 });
  }

  const periodScale = params.period === "month" ? 1 / 12 : params.period === "quarter" ? 0.25 : 1;

  // ── Section 1: 3 Biểu đồ tròn Tài chính ──
  let pnlFigures: PnlOverviewFigures | null = null;
  let revenueItems: RevenueStructureItem[] = [];
  let revenueMock = true;
  let costItems: RevenueStructureItem[] = [];
  let costColors: readonly string[] = COST_7_COLORS;
  let costMock = true;

  if (overview && extra) {
    const effectiveFinance = deriveExecutiveFinance(
      overview.financialPerformance,
      extra,
      realOpexVnd,
    );
    const profitability = deriveProfitabilityFromEntry(
      overview.financialPerformance.revenue,
      extra.enteredFinance,
      realOpexVnd,
    );

    const realRevBillion = effectiveFinance.revenueVnd / BILLION;
    const realCostBillion = effectiveFinance.costVnd / BILLION;
    const hasRealPnl = realRevBillion > 0 || realCostBillion > 0;

    if (hasRealPnl) {
      const ebt = profitability.profitBeforeTaxBillion ?? realRevBillion - realCostBillion;
      const tax = profitability.taxAmountBillion ?? Math.max(0, ebt * 0.2);
      const eat = profitability.profitAfterTaxBillion ?? ebt - tax;
      const netMargin = realRevBillion > 0 ? (eat / realRevBillion) * 100 : 0;
      pnlFigures = {
        revenueBillion: realRevBillion,
        totalCostBillion: realCostBillion,
        profitBeforeTaxBillion: ebt,
        profitAfterTaxBillion: eat,
        taxBillion: Math.max(0, tax),
        netMarginPercent: netMargin,
        mock: profitability.dataStatus !== "actual",
      };
    } else {
      // shortcut: BE/Nhập liệu chưa có phát sinh P&L kỳ này — hiển thị số mẫu chuẩn tỷ lệ kèm data-mock để BOD review bố cục.
      const rev = Math.round(42.4 * periodScale * 100) / 100;
      const cost = Math.round(29.6 * periodScale * 100) / 100;
      const ebt = Math.round((rev - cost) * 100) / 100;
      const tax = Math.round(ebt * 0.2 * 100) / 100;
      const eat = Math.round((ebt - tax) * 100) / 100;
      pnlFigures = {
        revenueBillion: rev,
        totalCostBillion: cost,
        profitBeforeTaxBillion: ebt,
        profitAfterTaxBillion: eat,
        taxBillion: tax,
        netMarginPercent: Math.round((eat / rev) * 1000) / 10,
        mock: true,
      };
    }

    // Biểu đồ 2: Cơ cấu doanh thu 4 nguồn (SaaS · Dự án · Chuyển đổi số · Khác)
    const ef = extra.enteredFinance;
    const projVnd = overview.financialPerformance.revenue + (ef.revenueProjectAdjVnd ?? 0);
    const saasVnd = ef.revenueSaasVnd ?? 0;
    const dxVnd = ef.revenueServiceVnd ?? 0;
    const otherVnd = ef.revenueOtherVnd ?? 0;
    const totalRevVnd = projVnd + saasVnd + dxVnd + otherVnd;

    if (totalRevVnd > 0) {
      const pct = (v: number) => Math.round((v / totalRevVnd) * 100);
      revenueItems = [
        {
          key: "saas",
          label: t("revenueSources.saas"),
          valueBillion: saasVnd / BILLION,
          percent: pct(saasVnd),
        },
        {
          key: "project",
          label: t("revenueSources.project"),
          valueBillion: projVnd / BILLION,
          percent: pct(projVnd),
        },
        {
          key: "dx",
          label: t("revenueSources.digitalTransformation"),
          valueBillion: dxVnd / BILLION,
          percent: pct(dxVnd),
        },
        {
          key: "other",
          label: t("revenueSources.other"),
          valueBillion: otherVnd / BILLION,
          percent: pct(otherVnd),
        },
      ];
      revenueMock = ef.revenueStatus !== "actual";
    } else {
      const scaleB = (v: number) => Math.round(v * periodScale * 100) / 100;
      revenueItems = [
        { key: "saas", label: t("revenueSources.saas"), valueBillion: scaleB(13.6), percent: 32 },
        {
          key: "project",
          label: t("revenueSources.project"),
          valueBillion: scaleB(16.1),
          percent: 38,
        },
        {
          key: "dx",
          label: t("revenueSources.digitalTransformation"),
          valueBillion: scaleB(9.3),
          percent: 22,
        },
        { key: "other", label: t("revenueSources.other"), valueBillion: scaleB(3.4), percent: 8 },
      ];
      revenueMock = true;
    }

    // Biểu đồ 3: Cơ cấu chi phí (7 nhóm chuẩn bảng trắng, ưu tiên số thật từ CompanyExpense nếu có)
    if (hasRealCost && realCost) {
      costItems = realCost.byCategory.map((c) => ({
        key: String(c.categoryId),
        label: c.categoryName,
        valueBillion: toAmountNumber(c.totals.totalAmount) / BILLION,
        percent: Math.round(c.sharePercent ?? 0),
      }));
      costColors = realCost.byCategory.map((c) =>
        resolveExpenseCategoryColor(c.categoryId, c.categoryCode),
      );
      costMock = false;
    } else {
      const scaleB = (v: number) => Math.round(v * periodScale * 100) / 100;
      costItems = [
        {
          key: "hr",
          label: t("costCategories.personnel"),
          valueBillion: scaleB(13.0),
          percent: 44,
        },
        { key: "office", label: t("costCategories.office"), valueBillion: scaleB(2.4), percent: 8 },
        { key: "tax", label: t("costCategories.tax"), valueBillion: scaleB(3.6), percent: 12 },
        {
          key: "insurance",
          label: t("costCategories.insurance"),
          valueBillion: scaleB(3.0),
          percent: 10,
        },
        {
          key: "ops",
          label: t("costCategories.operations"),
          valueBillion: scaleB(3.2),
          percent: 11,
        },
        {
          key: "infra",
          label: t("costCategories.infrastructure"),
          valueBillion: scaleB(2.7),
          percent: 9,
        },
        { key: "other", label: t("costCategories.other"), valueBillion: scaleB(1.7), percent: 6 },
      ];
      costColors = COST_7_COLORS;
      costMock = true;
    }
  }

  // ── Section 2: Cột chồng 5 màu 12 tháng ──
  const derivedObligations = yearExpenseQuery.data
    ? buildObligationsFromRecords(yearExpenseQuery.data)
    : { months: [], hasReal: false };
  const obligationMonths = derivedObligations.hasReal
    ? derivedObligations.months
    : SAMPLE_OBLIGATIONS_12M;

  // ── Section 3: Dòng tiền Thực thu & Thực chi theo tháng ──
  const beTrendHasFlow =
    Boolean(overview?.monthlyTrend.length) &&
    overview!.monthlyTrend.some((pt) => pt.revenue > 0 || pt.cost > 0);
  const cashflowPoints: readonly MonthlyCashflowPoint[] = beTrendHasFlow
    ? overview!.monthlyTrend.map((pt) => ({
        label: pt.label,
        cashInBillion: Math.round((pt.revenue / BILLION) * 100) / 100,
        cashOutBillion: Math.round((pt.cost / BILLION) * 100) / 100,
      }))
    : SAMPLE_CASHFLOW_12M;

  return (
    <Page
      titleIcon={OVERVIEW_ICONS.executive}
      title={t("pageTitle")}
      actions={
        <div className="flex flex-wrap items-center gap-3">
          <DashboardPeriodFilter
            variant="pill"
            hideLabel
            modes={OVERVIEW_UI_PERIOD_VALUES}
            params={params}
            canStepNext={canStepNext}
            onPeriodChange={setPeriod}
            onStep={stepPeriod}
            onSelectMonth={(year, month) => void setParams({ year, month })}
            onSelectQuarter={(year, quarter) => void setParams({ year, quarter })}
            onSelectYear={(year) => void setParams({ year })}
            onGoCurrent={goToCurrent}
          />
          <FilterPillSelect
            label={t("filters.compare")}
            value="previous"
            options={[{ value: "previous", label: compareLabel }]}
          />
        </div>
      }
    >
      {isLoading && <DashboardSkeleton />}
      {!isLoading && Boolean(error) && <ErrorState error={error} onRetry={refetchAll} />}
      {!isLoading && !error && Boolean(overview) && Boolean(extra) && Boolean(pnlFigures) && (
        <div className="space-y-7">
          {/* Section 1: Tài chính (3 biểu đồ tròn) */}
          <OverviewGroup title={t("groups.finance")} icon={Landmark} tier="primary">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              <ExecutivePnlDonutCard figures={pnlFigures!} />
              <StructureDonutCard
                titleIcon={ChartPie}
                title={t("revenueStructure.title")}
                centerLabel={t("revenueStructure.center")}
                items={revenueItems}
                colors={REVENUE_4_COLORS}
                mock={revenueMock}
              />
              <StructureDonutCard
                titleIcon={ReceiptText}
                title={t("costStructure.title")}
                centerLabel={t("costStructure.center")}
                items={costItems}
                colors={costColors}
                mock={costMock}
              />
            </div>
          </OverviewGroup>

          {/* Section 2: Kế toán (Cột chồng 5 màu 12 tháng + Danh sách file PDF BCTC) */}
          <OverviewGroup title={t("groups.accounting")} icon={ReceiptText} tier="primary">
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
              <AccountingObligationsChartCard
                months={obligationMonths}
                mock={!derivedObligations.hasReal}
              />
              <AccountingDocumentsCard year={params.year} bctc={extra!.accounting.bctc} />
            </div>
          </OverviewGroup>

          {/* Section 3: Dòng tiền (1 Biểu đồ cột Thực thu / Thực chi) */}
          <OverviewGroup title={t("groups.cashflow")} icon={Wallet} tier="primary">
            <ExecutiveCashflowBarCard points={cashflowPoints} mock={!beTrendHasFlow} />
          </OverviewGroup>
        </div>
      )}
    </Page>
  );
};
