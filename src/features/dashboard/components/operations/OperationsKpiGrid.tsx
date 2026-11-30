"use client";

import {
  ArrowLeftRight,
  Briefcase,
  ChartNoAxesColumnIncreasing,
  ClipboardList,
  Coins,
  Percent,
  ReceiptText,
  Wallet,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { KpiTile } from "@/shared/components";
import {
  formatBillionVnd,
  formatDecimal,
  formatSignedPercent,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import type { ExecutiveOverviewData } from "../../types/dashboard.type";
import type { OperationsExtraData } from "../../types/operations.type";
import { BudgetRingTile } from "./BudgetRingTile";

interface OperationsKpiGridProps {
  overview: ExecutiveOverviewData;
  extra: OperationsExtraData;
}

/** 4 ô đầu THẬT (`/dashboard/executive/overview`), 4 ô sau là MẪU (công nợ, dòng tiền, ngân sách có vòng %). */
export const OperationsKpiGrid = ({ overview, extra }: OperationsKpiGridProps) => {
  const t = useTranslations("overview.operations.kpi");
  const { financialPerformance: fin, profitMargin: margin } = overview;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <KpiTile
        label={t("revenue")}
        value={formatVndCurrency(fin.revenue)}
        icon={<Coins className="size-5" />}
        delta={formatSignedPercent(fin.revenueGrowthPercent)}
        deltaValue={fin.revenueGrowthPercent}
      />
      <KpiTile
        label={t("cost")}
        value={formatVndCurrency(fin.cost)}
        icon={<ReceiptText className="size-5" />}
        hint={t("costRatio", { value: `${formatDecimal(fin.costRatioPercent)}%` })}
      />
      <KpiTile
        label={t("profit")}
        value={formatVndCurrency(fin.pnl)}
        icon={<ChartNoAxesColumnIncreasing className="size-5" />}
        delta={formatSignedPercent(fin.pnlGrowthPercent)}
        deltaValue={fin.pnlGrowthPercent}
      />
      <KpiTile
        label={t("margin")}
        value={`${formatDecimal(margin.netMarginPercent)}%`}
        icon={<Percent className="size-5" />}
        hint={t("marginTarget", { value: `${formatDecimal(margin.annualTargetMarginPercent)}%` })}
      />
      <KpiTile
        mock
        label={t("receivable")}
        value={formatBillionVnd(extra.receivable.totalBillion)}
        icon={<Wallet className="size-5" />}
        delta={formatSignedPercent(extra.receivable.deltaPercent)}
        deltaValue={extra.receivable.deltaPercent}
        invertDelta
        hint={t("receivableHint", {
          value: formatBillionVnd(extra.receivable.inTermBillion),
          percent: formatDecimal(extra.receivable.inTermPercent),
        })}
      />
      <KpiTile
        mock
        label={t("netCashflow")}
        value={formatBillionVnd(extra.netCashflow.valueBillion)}
        icon={<ArrowLeftRight className="size-5" />}
        delta={formatSignedPercent(extra.netCashflow.deltaPercent)}
        deltaValue={extra.netCashflow.deltaPercent}
        hint={t("netCashflowHint", {
          inValue: formatBillionVnd(extra.netCashflow.inBillion),
          outValue: formatBillionVnd(extra.netCashflow.outBillion),
        })}
      />
      {/* Chi tiêu vượt ngân sách là cảnh báo (vòng vàng); doanh thu vượt ngân sách là tốt (vòng xanh). */}
      <BudgetRingTile
        label={t("opexBudget")}
        value={formatBillionVnd(extra.opexBudget.budgetBillion)}
        icon={<Briefcase className="size-5" />}
        hint={t("budgetActual", { value: formatBillionVnd(extra.opexBudget.actualBillion) })}
        percent={extra.opexBudget.usedPercent}
        percentText={`${formatDecimal(extra.opexBudget.usedPercent)}%`}
        ringColor={extra.opexBudget.usedPercent > 100 ? "var(--chart-2)" : "var(--chart-1)"}
      />
      <BudgetRingTile
        label={t("revenueBudget")}
        value={formatBillionVnd(extra.revenueBudget.budgetBillion)}
        icon={<ClipboardList className="size-5" />}
        hint={t("budgetActual", { value: formatBillionVnd(extra.revenueBudget.actualBillion) })}
        percent={extra.revenueBudget.usedPercent}
        percentText={`${formatDecimal(extra.revenueBudget.usedPercent)}%`}
        ringColor="var(--chart-1)"
      />
    </div>
  );
};
