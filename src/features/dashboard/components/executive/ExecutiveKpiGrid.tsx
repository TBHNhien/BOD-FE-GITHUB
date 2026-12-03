"use client";

import { Banknote, ChartColumn, FileText, Layers, Percent } from "lucide-react";
import { useTranslations } from "next-intl";
import { KpiTile } from "@/shared/components";
import { formatDecimal, formatSignedPercent, formatVndCurrency } from "@/shared/utils/format.utils";
import type { ExecutiveOverviewData, ExecutivePortfolioData } from "../../types/dashboard.type";
import type { ExecutiveEffectiveFinance } from "../../utils/profitability.utils";

interface ExecutiveKpiGridProps {
  overview: ExecutiveOverviewData;
  portfolio: ExecutivePortfolioData;
  effectiveFinance: ExecutiveEffectiveFinance;
}

const formatSignedVnd = (amount: number): string => {
  if (amount === 0) return formatVndCurrency(0);
  const sign = amount > 0 ? "+" : "−";
  return `${sign}${formatVndCurrency(Math.abs(amount))}`;
};

/**
 * 6 ô KPI một hàng. Kết hợp số THẬT từ BE (`overview`/`portfolio`/`companyExpense`) và sổ tài chính/lịch thu đã nhập.
 */
export const ExecutiveKpiGrid = ({
  overview,
  portfolio,
  effectiveFinance,
}: ExecutiveKpiGridProps) => {
  const t = useTranslations("overview.executive.kpi");
  const { profitMargin } = overview;
  const vsPrevious = t("vsPrevious");
  const exceedTargetPoints =
    effectiveFinance.netMarginPercent - profitMargin.annualTargetMarginPercent;
  const marginSign = exceedTargetPoints >= 0 ? "+" : "−";

  const hasRevDelta = effectiveFinance.revenueGrowthPercent !== null;
  const hasProfitDelta = effectiveFinance.profitGrowthPercent !== null;

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-6">
      <KpiTile
        iconTone="success"
        label={t("revenue")}
        value={formatVndCurrency(effectiveFinance.revenueVnd)}
        icon={<Layers className="size-4" />}
        delta={
          hasRevDelta
            ? `${formatSignedPercent(effectiveFinance.revenueGrowthPercent)} ${vsPrevious}`
            : undefined
        }
        deltaValue={effectiveFinance.revenueGrowthPercent ?? 0}
      />
      <KpiTile
        iconTone="warning"
        label={t("cost")}
        value={formatVndCurrency(effectiveFinance.costVnd)}
        icon={<Layers className="size-4" />}
        hint={t("costRatio", { value: `${formatDecimal(effectiveFinance.costRatioPercent)}%` })}
      />
      <KpiTile
        iconTone="info"
        label={t("profit")}
        value={formatVndCurrency(effectiveFinance.profitVnd)}
        icon={<ChartColumn className="size-4" />}
        delta={
          hasProfitDelta
            ? `${formatSignedPercent(effectiveFinance.profitGrowthPercent)} ${vsPrevious}`
            : undefined
        }
        deltaValue={effectiveFinance.profitGrowthPercent ?? 0}
      />
      <KpiTile
        iconTone="success"
        label={t("margin")}
        value={`${formatDecimal(effectiveFinance.netMarginPercent)}%`}
        icon={<Percent className="size-4" />}
        delta={`${marginSign}${formatDecimal(Math.abs(exceedTargetPoints))} ${t("pointsUnit")}`}
        deltaValue={exceedTargetPoints}
        hint={t("marginTarget", {
          value: `${formatDecimal(profitMargin.annualTargetMarginPercent)}%`,
        })}
      />
      <KpiTile
        iconTone="success"
        label={t("newContract")}
        value={formatVndCurrency(portfolio.summary.totalPipelineRevenue)}
        icon={<FileText className="size-4" />}
      />
      <KpiTile
        mock={effectiveFinance.netCashflowStatus !== "actual"}
        iconTone="primary"
        label={t("netCashflow")}
        value={
          effectiveFinance.netCashflowVnd !== null
            ? formatSignedVnd(effectiveFinance.netCashflowVnd)
            : "—"
        }
        icon={<Banknote className="size-4" />}
      />
    </div>
  );
};
