"use client";

import { useQuery } from "@tanstack/react-query";
import { ChartPie, Landmark, ReceiptText, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { companyExpenseQueries, toAmountNumber } from "@/features/company-expenses";
import { usePermissions } from "@/shared/auth/use-permissions";
import { DashboardSkeleton, ErrorState, OverviewGroup, Page } from "@/shared/components";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { AccountingDocumentsCard } from "../components/executive/AccountingDocumentsCard";
import { AccountingRevenueCostCard } from "../components/executive/AccountingRevenueCostCard";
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
  MONTH_YEAR_PERIOD_VALUES,
  useDashboardSearchParams,
} from "../hooks/useDashboardSearchParams";
import { dashboardQueries } from "../queries/dashboard.queries";
import { executiveExtraQuery } from "../queries/executive.queries";
import type { RevenueStructureItem } from "../types/executive.type";
import { clampMonth, getBusinessTodayParts } from "../utils/dashboard-period.utils";
import { deriveExecutiveFinance } from "../utils/profitability.utils";

const BILLION = 1_000_000_000;

// shortcut: Dòng tiền tạm ẩn (CHRO 05/12/2026) vì BE chưa có số thực thu/thực chi; bật lại khi BE trả dòng tiền thật.
const SHOW_CASHFLOW_SECTION: boolean = false;

const REVENUE_4_COLORS = [
  "var(--chart-1)",
  "var(--chart-4)",
  "var(--chart-2)",
  "var(--chart-5)",
] as const;

type CostGroup = "personnel" | "infrastructure" | "operations" | "other";

/** 4 nhóm chi phí chốt trong họp BOD 04/12/2026 (đồng bộ báo cáo kế toán tháng). */
const COST_GROUPS: readonly { key: CostGroup; color: string }[] = [
  { key: "personnel", color: "var(--chart-1)" },
  { key: "infrastructure", color: "var(--chart-3)" },
  { key: "operations", color: "var(--chart-5)" },
  { key: "other", color: "var(--muted-foreground)" },
];

/** Danh mục chi phí → nhóm lớn; danh mục tự tạo không thuộc nhóm nào thì vào "Khác". */
const costGroupOf = (categoryCode: string): CostGroup => {
  switch (categoryCode.toUpperCase()) {
    case "PERSONNEL":
      return "personnel";
    case "INFRASTRUCTURE_CLOUD":
    case "EQUIPMENT_IOT":
      return "infrastructure";
    case "OPERATIONS":
      return "operations";
    default:
      return "other";
  }
};

/**
 * 1.1 Điều hành — 3 Section theo biên bản họp BOD 04/12/2026 (mỗi section một khung card):
 * 1. Tài chính: 3 biểu đồ tròn (Tổng quan P&L, Cơ cấu doanh thu 4 mảng, Cơ cấu chi phí 4 nhóm)
 * 2. Kế toán: Doanh thu và Chi phí (2 cột, theo bộ lọc kỳ của trang) + Hồ sơ kế toán 3 nhóm (BCTC, BHXH, Thuế)
 * 3. Dòng tiền: biểu đồ cột Thực thu & Thực chi theo tháng (giữ như cũ — bỏ yêu cầu Chu kỳ dòng tiền)
 */
export const DashboardView = () => {
  const t = useTranslations("overview.executive");
  const { params, setParams, setPeriod, filterParams, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams({
      allowedPeriods: MONTH_YEAR_PERIOD_VALUES,
      defaultPeriod: "year",
    });

  // Màn 1.1 chỉ cần overview + số nhập tay; portfolio là của 1.3 Kinh Doanh.
  const overviewQuery = useQuery(dashboardQueries.overview(filterParams));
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

  const realCost = expenseSummary.data;
  const hasRealCost =
    Boolean(realCost) &&
    realCost!.totals.totalAmount !== null &&
    toAmountNumber(realCost!.totals.totalAmount) > 0;
  const realOpexVnd = hasRealCost ? toAmountNumber(realCost!.totals.totalAmount) : null;

  const isLoading = overviewQuery.isLoading || extraQuery.isLoading;
  const error = overviewQuery.error ?? extraQuery.error;
  const overview = overviewQuery.data;
  const extra = extraQuery.data;

  const refetchAll = () => {
    void overviewQuery.refetch();
    void extraQuery.refetch();
  };

  // ── Section 1: 3 Biểu đồ tròn Tài chính ──
  let pnlFigures: PnlOverviewFigures | null = null;
  let revenueItems: RevenueStructureItem[] = [];
  let revenueMock = false;
  let costItems: RevenueStructureItem[] = [];

  if (overview && extra) {
    const effectiveFinance = deriveExecutiveFinance(extra, realOpexVnd);

    // Gom chi phí doanh nghiệp (company-expenses) thành 4 nhóm để dùng chung cho cả P&L (COGS / OPEX) và Cơ cấu chi phí.
    const costTotals = new Map<CostGroup, number>();
    if (hasRealCost && realCost) {
      for (const c of realCost.byCategory) {
        const group = costGroupOf(c.categoryCode);
        costTotals.set(group, (costTotals.get(group) ?? 0) + toAmountNumber(c.totals.totalAmount));
      }
    }

    const personnelBillion = (costTotals.get("personnel") ?? 0) / BILLION;
    const infraBillion = (costTotals.get("infrastructure") ?? 0) / BILLION;
    const operationsBillion = (costTotals.get("operations") ?? 0) / BILLION;
    const otherCostBillion = (costTotals.get("other") ?? 0) / BILLION;

    const realRevBillion = effectiveFinance.revenueVnd / BILLION;
    const realCostBillion = effectiveFinance.costVnd / BILLION;
    const hasRealPnl = realRevBillion > 0 || realCostBillion > 0;

    // COGS = toàn bộ chi phí doanh nghiệp (Nhân sự + Hạ tầng & TB + Vận hành + Khác);
    // LN gộp = Doanh thu − COGS = Thuế + LN sau thuế.
    const cogsBillion = hasRealCost
      ? personnelBillion + infraBillion + operationsBillion + otherCostBillion
      : realCostBillion;
    const grossProfitBillion = hasRealPnl ? realRevBillion - cogsBillion : null;
    const ebt = grossProfitBillion ?? 0;
    const tax = hasRealPnl
      ? extra.enteredFinance.taxAmountVnd !== null
        ? extra.enteredFinance.taxAmountVnd / BILLION
        : Math.max(0, ebt * 0.2)
      : 0;
    const eat = hasRealPnl ? ebt - tax : 0;

    pnlFigures = {
      revenueBillion: realRevBillion,
      cogsBillion,
      personnelBillion,
      infraBillion,
      operationsBillion,
      otherCostBillion: hasRealCost ? otherCostBillion : realCostBillion,
      grossProfitBillion,
      profitAfterTaxBillion: eat,
      taxBillion: Math.max(0, tax),
      mock: false,
    };

    // Biểu đồ 2: Cơ cấu doanh thu 4 nguồn theo thứ tự sidebar (Dự án · Sản phẩm SaaS · Chuyển đổi số · Khác)
    const ef = extra.enteredFinance;
    // Cơ cấu chia theo các khoản ở Nhập số liệu → Tài chính (lát Dự án = Doanh thu dự án), không theo số tổng.
    const projVnd = ef.revenueProjectAdjVnd ?? 0;
    const saasVnd = ef.revenueSaasVnd ?? 0;
    const dxVnd = ef.revenueServiceVnd ?? 0;
    const otherVnd = ef.revenueOtherVnd ?? 0;
    const totalRevVnd = projVnd + saasVnd + dxVnd + otherVnd;

    if (totalRevVnd > 0) {
      const pct = (v: number) => Math.round((v / totalRevVnd) * 100);
      revenueItems = [
        {
          key: "project",
          label: t("revenueSources.project"),
          valueBillion: projVnd / BILLION,
          percent: pct(projVnd),
        },
        {
          key: "saas",
          label: t("revenueSources.saas"),
          valueBillion: saasVnd / BILLION,
          percent: pct(saasVnd),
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
      // Chỉ viền cam khi kỳ mới nhập một phần tháng.
      revenueMock = ef.revenueStatus === "partial";
    }
    // Kỳ chưa có doanh thu → danh sách rỗng, thẻ hiện "—".

    // Biểu đồ 3: Cơ cấu chi phí gom đúng 4 nhóm (Nhân sự, Hạ tầng Cloud, Vận hành, Khác) từ chi phí thật.
    if (hasRealCost && realCost) {
      const totalVnd = [...costTotals.values()].reduce((sum, v) => sum + v, 0);
      costItems = COST_GROUPS.map(({ key }) => {
        const vnd = costTotals.get(key) ?? 0;
        return {
          key,
          label: t(`costCategories.${key}`),
          valueBillion: vnd / BILLION,
          percent: totalVnd > 0 ? Math.round((vnd / totalVnd) * 100) : 0,
        };
      });
    }
    // Chưa có khoản chi nào trong kỳ (hoặc không có quyền xem chi phí) → thẻ rỗng, không bù số mẫu.
  }

  // ── Section 3: Dòng tiền Thực thu & Thực chi theo tháng — xu hướng BE thật (tháng chưa có = 0) ──
  const cashflowPoints: readonly MonthlyCashflowPoint[] = (overview?.monthlyTrend ?? []).map(
    (pt) => ({
      label: pt.label,
      cashInBillion: Math.round((pt.revenue / BILLION) * 100) / 100,
      cashOutBillion: Math.round((pt.cost / BILLION) * 100) / 100,
    }),
  );

  return (
    <Page
      titleIcon={OVERVIEW_ICONS.executive}
      title={t("pageTitle")}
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
                colors={COST_GROUPS.map((g) => g.color)}
              />
            </div>
          </OverviewGroup>

          {/* Section 2: Kế toán (Doanh thu và Chi phí 2 cột + Hồ sơ kế toán 3 nhóm) */}
          <OverviewGroup title={t("groups.accounting")} icon={ReceiptText} tier="primary">
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
              <AccountingRevenueCostCard filterParams={filterParams} />
              <AccountingDocumentsCard year={params.year} />
            </div>
          </OverviewGroup>

          {/* Section 3: Dòng tiền (Thực thu / Thực chi theo tháng) */}
          {SHOW_CASHFLOW_SECTION && (
            <OverviewGroup title={t("groups.cashflow")} icon={Wallet} tier="primary">
              <ExecutiveCashflowBarCard points={cashflowPoints} />
            </OverviewGroup>
          )}
        </div>
      )}
    </Page>
  );
};
