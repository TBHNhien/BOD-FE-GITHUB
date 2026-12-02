"use client";

import {
  ChartColumnIncreasing,
  Layers,
  Monitor,
  Package,
  UsersRound,
  FileText,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { KpiTile } from "@/shared/components";
import {
  formatDecimal,
  formatNumber,
  formatSignedPercent,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import type { ExecutiveOverviewData, ExecutivePortfolioData } from "../../types/dashboard.type";
import type { GeneralMockData } from "../../types/general.type";

interface GeneralKpiGridProps {
  overview: ExecutiveOverviewData;
  portfolio: ExecutivePortfolioData;
  mock: GeneralMockData;
}

/**
 * 6 ô KPI một hàng (ảnh 5-TQ-ref). THẬT: tổng doanh thu (kèm mức tăng), doanh thu dự án (đã nghiệm thu), doanh thu SaaS (ARR),
 * giá trị HĐ ký mới. MẪU: số khách hàng, tỷ lệ doanh thu lặp lại (BE chưa có).
 */
export const GeneralKpiGrid = ({ overview, portfolio, mock }: GeneralKpiGridProps) => {
  const t = useTranslations("overview.general.kpi");
  const arr = portfolio.saasProducts.reduce((sum, p) => sum + p.arr, 0);
  const { financialPerformance: finance } = overview;
  const vs = t("vsPrevious");
  const points = mock.recurringRevenue.deltaPoints;

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-6">
      <KpiTile
        iconTone="success"
        label={t("totalRevenue")}
        value={formatVndCurrency(finance.revenue)}
        icon={<Layers className="size-4" />}
        delta={`${formatSignedPercent(finance.revenueGrowthPercent)} ${vs}`}
        deltaValue={finance.revenueGrowthPercent}
      />
      <KpiTile
        iconTone="warning"
        label={t("projectRevenue")}
        value={formatVndCurrency(portfolio.summary.acceptedRevenue)}
        icon={<Package className="size-4" />}
      />
      <KpiTile
        iconTone="info"
        label={t("saasRevenue")}
        value={formatVndCurrency(arr)}
        icon={<Monitor className="size-4" />}
      />
      <KpiTile
        mock
        iconTone="info"
        label={t("customers")}
        value={formatNumber(mock.customers.value)}
        icon={<UsersRound className="size-4" />}
        delta={`${formatSignedPercent(mock.customers.deltaPercent)} ${vs}`}
        deltaValue={mock.customers.deltaPercent}
      />
      <KpiTile
        iconTone="success"
        label={t("newContract")}
        value={formatVndCurrency(portfolio.summary.totalPipelineRevenue)}
        icon={<FileText className="size-4" />}
      />
      <KpiTile
        mock
        iconTone="success"
        label={t("recurring")}
        value={`${formatDecimal(mock.recurringRevenue.percent)}%`}
        icon={<ChartColumnIncreasing className="size-4" />}
        delta={`${points >= 0 ? "+" : "−"}${formatDecimal(Math.abs(points))} ${t("pointsUnit")}`}
        deltaValue={points}
      />
    </div>
  );
};
