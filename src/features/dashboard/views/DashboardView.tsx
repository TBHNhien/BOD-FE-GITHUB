"use client";

import { CHART_OTHER_COLOR, CHART_PALETTE } from "@/shared/config/chart-palette";
import { useQuery } from "@tanstack/react-query";
import { ChartPie, Landmark, ReceiptText, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { companyExpenseQueries, toAmountNumber } from "@/features/company-expenses";
import { usePermissions } from "@/shared/auth/use-permissions";
import { ErrorState, OverviewGroup, Page } from "@/shared/components";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { cn } from "@/shared/utils/cn";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { ExecutiveDashboardSkeleton } from "../components/skeletons/ExecutiveDashboardSkeleton";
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
import type { ExecutiveRevenueSegmentKey } from "../types/dashboard.type";
import type { RevenueStructureItem } from "../types/executive.type";
import { clampMonth, getBusinessTodayParts } from "../utils/dashboard-period.utils";
import { deriveExecutiveFinance } from "../utils/profitability.utils";

const BILLION = 1_000_000_000;

// shortcut: Dòng tiền tạm ẩn (CHRO 05/12/2026) vì BE chưa có số thực thu/thực chi; bật lại khi BE trả dòng tiền thật.
const SHOW_CASHFLOW_SECTION: boolean = false;

/** Mỗi mảng doanh thu một màu cố định (gắn theo key, không theo thứ tự BE trả về). */
const REVENUE_SEGMENTS = {
  PROJECT: { labelKey: "revenueSources.project", color: CHART_PALETTE[0] },
  SAAS: { labelKey: "revenueSources.saas", color: CHART_PALETTE[1] },
  DIGITAL_TRANSFORMATION: {
    labelKey: "revenueSources.digitalTransformation",
    color: CHART_PALETTE[2],
  },
  TRAINING: { labelKey: "revenueSources.training", color: CHART_PALETTE[3] },
  OTHER: { labelKey: "revenueSources.other", color: CHART_OTHER_COLOR },
} as const satisfies Record<ExecutiveRevenueSegmentKey, { labelKey: string; color: string }>;

const isRevenueSegmentKey = (key: string): key is ExecutiveRevenueSegmentKey =>
  Object.hasOwn(REVENUE_SEGMENTS, key);

type CostGroup = "personnel" | "operations" | "infrastructure" | "commission" | "other";

/** 4 nhóm chi phí chuẩn họp BOD 16/12/2026: Nhân Sự · Vận Hành · Hạ Tầng · Hoa Hồng (giữ Khác nếu BE có phát sinh). */
const PRIMARY_COST_GROUPS: readonly { key: Exclude<CostGroup, "other">; color: string }[] = [
  { key: "personnel", color: CHART_PALETTE[0] },
  { key: "operations", color: CHART_PALETTE[1] },
  { key: "infrastructure", color: CHART_PALETTE[2] },
  { key: "commission", color: CHART_PALETTE[3] },
];

const COST_GROUP_COLOR: Record<CostGroup, string> = {
  personnel: CHART_PALETTE[0],
  operations: CHART_PALETTE[1],
  infrastructure: CHART_PALETTE[2],
  commission: CHART_PALETTE[3],
  other: CHART_OTHER_COLOR,
};

/** Danh mục chi phí → nhóm lớn; danh mục tự tạo không thuộc nhóm nào thì vào "Khác". */
const costGroupOf = (categoryCode: string): CostGroup => {
  switch (categoryCode.toUpperCase()) {
    case "PERSONNEL":
      return "personnel";
    case "OPERATIONS":
      return "operations";
    case "INFRASTRUCTURE_CLOUD":
    case "EQUIPMENT_IOT":
      return "infrastructure";
    case "COMMISSION":
    case "HOA_HONG":
      return "commission";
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
  const tAxis = useTranslations("common.chartAxis");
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
  const isRefreshing =
    overviewQuery.isPlaceholderData ||
    extraQuery.isPlaceholderData ||
    expenseSummary.isPlaceholderData;
  const error = overviewQuery.error ?? extraQuery.error;
  const overview = overviewQuery.data;
  const extra = extraQuery.data;

  const refetchAll = () => {
    void overviewQuery.refetch();
    void extraQuery.refetch();
  };

  // ── Section 1: 3 Biểu đồ tròn Tài chính ──
  let pnlFigures: PnlOverviewFigures | null = null;
  // Kỳ chưa có số liệu vẫn hiện đủ các mảng / nhóm với giá trị 0 (BOD 23/12).
  let revenueItems: RevenueStructureItem[] = Object.entries(REVENUE_SEGMENTS).map(
    ([key, segment]) => ({ key, label: t(segment.labelKey), valueBillion: 0, percent: 0 }),
  );
  let revenueColors: string[] = Object.values(REVENUE_SEGMENTS).map((segment) => segment.color);
  // Đang tải, lỗi hoặc không có quyền xem chi phí → chưa biết số, không ghi 0.
  const costUnavailable = !expenseSummary.isSuccess;
  let costItems: RevenueStructureItem[] = PRIMARY_COST_GROUPS.map(({ key }) => ({
    key,
    label: t(`costCategories.${key}`),
    valueBillion: 0,
    percent: 0,
  }));
  let costColors: string[] = PRIMARY_COST_GROUPS.map((g) => g.color);

  if (overview && extra) {
    const effectiveFinance = deriveExecutiveFinance(extra, realOpexVnd);

    // Gom chi phí doanh nghiệp (company-expenses) thành các nhóm lớn cho Hiệu Quả Tài Chính và Cơ cấu chi phí.
    const costTotals = new Map<CostGroup, number>();
    if (hasRealCost && realCost) {
      for (const c of realCost.byCategory) {
        const group = costGroupOf(c.categoryCode);
        costTotals.set(group, (costTotals.get(group) ?? 0) + toAmountNumber(c.totals.totalAmount));
      }
    }

    const personnelBillion = (costTotals.get("personnel") ?? 0) / BILLION;
    const operationsBillion = (costTotals.get("operations") ?? 0) / BILLION;
    const infraBillion = (costTotals.get("infrastructure") ?? 0) / BILLION;
    const commissionBillion = (costTotals.get("commission") ?? 0) / BILLION;
    const otherCostBillion = (costTotals.get("other") ?? 0) / BILLION;

    const realRevBillion = effectiveFinance.revenueVnd / BILLION;
    const realCostBillion = effectiveFinance.costVnd / BILLION;
    const hasRealPnl = realRevBillion > 0 || realCostBillion > 0;

    // Tổng chi phí doanh nghiệp = Nhân sự + Vận hành + Hạ tầng + Hoa hồng + Khác;
    // LN gộp = Doanh thu − Chi phí = Thuế + Lợi nhuận.
    const cogsBillion = hasRealCost
      ? personnelBillion + operationsBillion + infraBillion + commissionBillion + otherCostBillion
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
      costBillion: cogsBillion,
      profitAfterTaxBillion: eat,
      taxBillion: Math.max(0, tax),
      opportunityBillion:
        extra.enteredFinance.opportunityTotalVnd !== null
          ? extra.enteredFinance.opportunityTotalVnd / BILLION
          : null,
      mock: false,
    };

    // Biểu đồ 1: Doanh thu thực tế theo mảng từ BE (Dự án · MebiOS · Chuyển đổi số · Đào tạo · Khác); key lạ thì bỏ qua.
    const segmentData = overview.revenueBySegment;
    if (segmentData && segmentData.totalRevenue > 0) {
      const known = segmentData.items.filter((item) => isRevenueSegmentKey(item.key));
      revenueItems = known.map((item) => ({
        key: item.key,
        label: t(REVENUE_SEGMENTS[item.key].labelKey),
        valueBillion: item.revenue / BILLION,
        percent: Math.round(item.percentage),
      }));
      revenueColors = known.map((item) => REVENUE_SEGMENTS[item.key].color);
    }

    // Biểu đồ 2: Cơ cấu chi phí theo 4 nhóm chuẩn họp BOD 16/12 (Nhân Sự · Vận Hành · Hạ Tầng · Hoa Hồng);
    // nếu BE có phát sinh danh mục ngoài 4 nhóm thì tự cộng thêm dòng "Khác" để không làm hụt tổng chi phí.
    if (hasRealCost && realCost) {
      const totalVnd = [...costTotals.values()].reduce((sum, v) => sum + v, 0);
      const activeGroups: CostGroup[] = [
        ...PRIMARY_COST_GROUPS.map((g) => g.key),
        ...((costTotals.get("other") ?? 0) > 0 ? (["other"] as const) : []),
      ];
      costItems = activeGroups.map((key) => {
        const vnd = costTotals.get(key) ?? 0;
        return {
          key,
          label: t(`costCategories.${key}`),
          valueBillion: vnd / BILLION,
          percent: totalVnd > 0 ? Math.round((vnd / totalVnd) * 100) : 0,
        };
      });
      costColors = activeGroups.map((key) => COST_GROUP_COLOR[key]);
    }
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
      {isLoading && <ExecutiveDashboardSkeleton />}
      {!isLoading && Boolean(error) && <ErrorState error={error} onRetry={refetchAll} />}
      {!isLoading && !error && Boolean(overview) && Boolean(extra) && Boolean(pnlFigures) && (
        <div
          className={cn("space-y-7 transition-opacity duration-200", isRefreshing && "opacity-65")}
        >
          {/* Section 1: Tài chính (3 biểu đồ tròn: Doanh Thu → Chi Phí → P&L) */}
          <OverviewGroup
            title={t("groups.finance")}
            titleNote={tAxis("billionVndNote")}
            icon={Landmark}
            tier="primary"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              <StructureDonutCard
                titleIcon={ChartPie}
                title={t("revenueStructure.title")}
                centerLabel={t("revenueStructure.center")}
                items={revenueItems}
                colors={revenueColors}
                unitless
              />
              <StructureDonutCard
                titleIcon={ReceiptText}
                title={t("costStructure.title")}
                centerLabel={t("costStructure.center")}
                items={costItems}
                colors={costColors}
                unitless
                unavailable={costUnavailable}
              />
              <ExecutivePnlDonutCard figures={pnlFigures!} />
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
