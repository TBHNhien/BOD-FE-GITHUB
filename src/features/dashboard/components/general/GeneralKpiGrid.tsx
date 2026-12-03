"use client";

import {
  ChartColumnIncreasing,
  FileText,
  Layers,
  Monitor,
  Package,
  UsersRound,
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
 * 6 ô KPI một hàng (màn 1.3 Kinh doanh).
 * Kết hợp Dự án THẬT từ BE (`overview`/`portfolio`) + SaaS & doanh thu đã nhập từ Nhập số liệu;
 * chỉ số chưa có dữ liệu hiện "—" thay vì số mẫu mâu thuẫn.
 */
export const GeneralKpiGrid = ({ overview, portfolio, mock }: GeneralKpiGridProps) => {
  const t = useTranslations("overview.general.kpi");
  const beArr = portfolio.saasProducts.reduce((sum, p) => sum + p.arr, 0);
  const { financialPerformance: finance } = overview;
  const vs = t("vsPrevious");

  const saasRevenueVnd =
    beArr > 0 ? beArr : (mock.saasPillar.pnl.revenueVnd ?? mock.enteredFinance.saasVnd);
  const saasIsActual =
    beArr > 0 ||
    mock.saasPillar.portfolio.dataStatus === "actual" ||
    mock.enteredFinance.dataStatus === "actual";

  const otherRevenueVnd =
    (mock.enteredFinance.serviceVnd ?? 0) + (mock.enteredFinance.otherVnd ?? 0);
  const projectAdjVnd = mock.enteredFinance.projectAdjVnd ?? 0;
  const totalRevenueVnd = finance.revenue + projectAdjVnd + (saasRevenueVnd ?? 0) + otherRevenueVnd;

  const recurringPercent =
    saasRevenueVnd !== null && totalRevenueVnd > 0
      ? Math.round((saasRevenueVnd / totalRevenueVnd) * 1000) / 10
      : null;
  const prevSaas = mock.enteredFinance.prevSaasMrrSumVnd;
  const prevTotal = mock.enteredFinance.prevEnteredTotalVnd;
  const prevRecurringPercent =
    prevSaas !== null && prevTotal !== null && prevTotal > 0 ? (prevSaas / prevTotal) * 100 : null;
  const recurringPoints =
    recurringPercent !== null && prevRecurringPercent !== null
      ? Math.round((recurringPercent - prevRecurringPercent) * 10) / 10
      : null;

  const hasRevDelta = finance.revenueGrowthPercent !== 0;

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-6">
      <KpiTile
        iconTone="success"
        label={t("totalRevenue")}
        value={formatVndCurrency(totalRevenueVnd)}
        icon={<Layers className="size-4" />}
        delta={
          hasRevDelta ? `${formatSignedPercent(finance.revenueGrowthPercent)} ${vs}` : undefined
        }
        deltaValue={finance.revenueGrowthPercent}
      />
      <KpiTile
        iconTone="warning"
        label={t("projectRevenue")}
        value={formatVndCurrency(portfolio.summary.acceptedRevenue)}
        icon={<Package className="size-4" />}
      />
      <KpiTile
        mock={!saasIsActual}
        iconTone="info"
        label={t("saasRevenue")}
        value={saasRevenueVnd !== null ? formatVndCurrency(saasRevenueVnd) : "—"}
        icon={<Monitor className="size-4" />}
      />
      <KpiTile
        mock={mock.customers.dataStatus !== "actual"}
        iconTone="info"
        label={t("customers")}
        value={mock.customers.value !== null ? formatNumber(mock.customers.value) : "—"}
        icon={<UsersRound className="size-4" />}
        delta={
          mock.customers.deltaPercent !== null
            ? `${formatSignedPercent(mock.customers.deltaPercent)} ${vs}`
            : undefined
        }
        deltaValue={mock.customers.deltaPercent ?? 0}
      />
      <KpiTile
        iconTone="success"
        label={t("newContract")}
        value={formatVndCurrency(portfolio.summary.totalPipelineRevenue)}
        icon={<FileText className="size-4" />}
      />
      <KpiTile
        mock={mock.recurringRevenue.dataStatus !== "actual"}
        iconTone="success"
        label={t("recurring")}
        value={recurringPercent !== null ? `${formatDecimal(recurringPercent)}%` : "—"}
        icon={<ChartColumnIncreasing className="size-4" />}
        delta={
          recurringPoints !== null
            ? `${recurringPoints >= 0 ? "+" : "−"}${formatDecimal(Math.abs(recurringPoints))} ${t("pointsUnit")}`
            : undefined
        }
        deltaValue={recurringPoints ?? 0}
      />
    </div>
  );
};
