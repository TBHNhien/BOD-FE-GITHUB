"use client";

import { FolderKanban, Layers, Smile, UserCheck, Users, Wallet } from "lucide-react";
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

const signedCount = (value: number): string =>
  `${value >= 0 ? "+" : "−"}${formatNumber(Math.abs(value))}`;

const signedDecimal = (value: number): string =>
  `${value >= 0 ? "+" : "−"}${formatDecimal(Math.abs(value))}`;

interface GeneralKpiStripProps {
  overview: ExecutiveOverviewData;
  portfolio: ExecutivePortfolioData;
  mock: GeneralMockData;
}

/** 3 ô đầu lấy từ BE thật; 3 ô sau (khách hàng) là mock nên có viền đứt. */
export const GeneralKpiStrip = ({ overview, portfolio, mock }: GeneralKpiStripProps) => {
  const t = useTranslations("overview.general.kpi");
  const arrTotal = portfolio.saasProducts.reduce((sum, item) => sum + item.arr, 0);
  const { projectsKpi, saasProductsKpi } = overview;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <KpiTile
        label={t("totalProjects")}
        value={formatNumber(portfolio.summary.totalProjectCount)}
        icon={<Layers className="size-5" />}
        delta={signedCount(projectsKpi.addedComparedToLastPeriod)}
        deltaValue={projectsKpi.addedComparedToLastPeriod}
      />
      <KpiTile
        label={t("inProgress")}
        value={formatNumber(projectsKpi.activeCount)}
        icon={<FolderKanban className="size-5" />}
        hint={t("inProgressHint", { count: projectsKpi.onScheduleCount })}
      />
      <KpiTile
        label={t("saasArr")}
        value={formatVndCurrency(arrTotal)}
        icon={<Wallet className="size-5" />}
        delta={formatSignedPercent(saasProductsKpi.growthPercent)}
        deltaValue={saasProductsKpi.growthPercent}
      />
      <KpiTile
        mock
        label={t("customers")}
        value={formatNumber(mock.customers.value)}
        icon={<Users className="size-5" />}
        delta={signedCount(mock.customers.delta)}
        deltaValue={mock.customers.delta}
      />
      <KpiTile
        mock
        label={t("retention")}
        value={`${formatDecimal(mock.retentionPercent.value)}%`}
        icon={<UserCheck className="size-5" />}
        delta={t("points", { value: signedDecimal(mock.retentionPercent.delta) })}
        deltaValue={mock.retentionPercent.delta}
      />
      <KpiTile
        mock
        label={t("satisfaction")}
        value={`${formatDecimal(mock.satisfactionScore.value)} / 5`}
        icon={<Smile className="size-5" />}
        delta={signedDecimal(mock.satisfactionScore.delta)}
        deltaValue={mock.satisfactionScore.delta}
      />
    </div>
  );
};
