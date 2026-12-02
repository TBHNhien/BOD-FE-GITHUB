"use client";

import { Banknote, ChartColumn, FileText, Layers, Percent } from "lucide-react";
import { useTranslations } from "next-intl";
import { KpiTile } from "@/shared/components";
import {
  formatBillionVnd,
  formatDecimal,
  formatSignedPercent,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import type { ExecutiveOverviewData, ExecutivePortfolioData } from "../../types/dashboard.type";
import type { ExecutiveExtraData } from "../../types/executive.type";

interface ExecutiveKpiGridProps {
  overview: ExecutiveOverviewData;
  portfolio: ExecutivePortfolioData;
  extra: ExecutiveExtraData;
}

/**
 * 6 ô KPI một hàng (ảnh 1-TQ-ref). THẬT: doanh thu, chi phí, lợi nhuận, biên lợi nhuận (`/dashboard/executive/overview`)
 * và giá trị HĐ ký mới (= tổng giá trị hợp đồng dự án bắt đầu trong kỳ, `/portfolio`). MẪU: dòng tiền thuần.
 */
export const ExecutiveKpiGrid = ({ overview, portfolio, extra }: ExecutiveKpiGridProps) => {
  const t = useTranslations("overview.executive.kpi");
  const { financialPerformance: finance, profitMargin } = overview;
  const vsPrevious = t("vsPrevious");
  const marginSign = profitMargin.exceedTargetPoints >= 0 ? "+" : "−";

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-6">
      <KpiTile
        iconTone="success"
        label={t("revenue")}
        value={formatVndCurrency(finance.revenue)}
        icon={<Layers className="size-4" />}
        delta={`${formatSignedPercent(finance.revenueGrowthPercent)} ${vsPrevious}`}
        deltaValue={finance.revenueGrowthPercent}
      />
      <KpiTile
        iconTone="warning"
        label={t("cost")}
        value={formatVndCurrency(finance.cost)}
        icon={<Layers className="size-4" />}
        hint={t("costRatio", { value: `${formatDecimal(finance.costRatioPercent)}%` })}
      />
      <KpiTile
        iconTone="info"
        label={t("profit")}
        value={formatVndCurrency(finance.pnl)}
        icon={<ChartColumn className="size-4" />}
        delta={`${formatSignedPercent(finance.pnlGrowthPercent)} ${vsPrevious}`}
        deltaValue={finance.pnlGrowthPercent}
      />
      <KpiTile
        iconTone="success"
        label={t("margin")}
        value={`${formatDecimal(profitMargin.netMarginPercent)}%`}
        icon={<Percent className="size-4" />}
        delta={`${marginSign}${formatDecimal(Math.abs(profitMargin.exceedTargetPoints))} ${t("pointsUnit")}`}
        deltaValue={profitMargin.exceedTargetPoints}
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
        mock
        iconTone="primary"
        label={t("netCashflow")}
        value={`+${formatBillionVnd(extra.netCashflowBillion)}`}
        icon={<Banknote className="size-4" />}
      />
    </div>
  );
};
