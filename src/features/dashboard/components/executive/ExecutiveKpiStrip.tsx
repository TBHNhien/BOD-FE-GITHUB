"use client";

import {
  Coins,
  FolderKanban,
  Handshake,
  Package,
  TrendingUp,
  TriangleAlert,
  UserCheck,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { KpiTile } from "@/shared/components";
import {
  formatBillionVnd,
  formatNumber,
  formatSignedPercent,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import type { ExecutiveOverviewData, ExecutivePortfolioData } from "../../types/dashboard.type";
import type { ExecutiveExtraData } from "../../types/executive.type";

interface ExecutiveKpiStripProps {
  overview: ExecutiveOverviewData;
  portfolio: ExecutivePortfolioData;
  extra: ExecutiveExtraData;
}

const signedCount = (value: number): string =>
  `${value >= 0 ? "+" : "−"}${formatNumber(Math.abs(value))}`;

/** 8 ô KPI: 5 ô THẬT từ BE, 3 ô (Khách hàng, Nhân sự, Pipeline) là mẫu. */
export const ExecutiveKpiStrip = ({ overview, portfolio, extra }: ExecutiveKpiStripProps) => {
  const t = useTranslations("overview.executive.kpi");
  const { projectsKpi, saasProductsKpi, partnersKpi } = overview;
  const { summary, saasProducts } = portfolio;

  const attentionCount = summary.atRiskCount + summary.delayedCount;
  const totalArr = saasProducts.reduce((sum, product) => sum + product.arr, 0);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <KpiTile
        label={t("projects")}
        value={formatNumber(projectsKpi.activeCount)}
        icon={<FolderKanban className="size-5" />}
        delta={`${signedCount(projectsKpi.addedComparedToLastPeriod)} ${t("unitProjects")}`}
        deltaValue={projectsKpi.addedComparedToLastPeriod}
        hint={t("projectsOnSchedule", { count: projectsKpi.onScheduleCount })}
      />
      <KpiTile
        label={t("saas")}
        value={formatNumber(saasProductsKpi.totalCount)}
        icon={<Package className="size-5" />}
        delta={formatSignedPercent(saasProductsKpi.growthPercent)}
        deltaValue={saasProductsKpi.growthPercent}
        hint={t("saasRevenue", { count: saasProductsKpi.revenueGeneratingCount })}
      />
      <KpiTile
        label={t("partners")}
        value={formatNumber(partnersKpi.totalCount)}
        icon={<Handshake className="size-5" />}
        delta={`${signedCount(partnersKpi.addedComparedToLastPeriod)} ${t("unitPartners")}`}
        deltaValue={partnersKpi.addedComparedToLastPeriod}
        hint={t("partnersNew", { count: partnersKpi.newInPeriodCount })}
      />
      <KpiTile
        label={t("risks")}
        value={formatNumber(attentionCount)}
        icon={<TriangleAlert className="size-5" />}
        hint={t("risksHint", { count: summary.highRiskCount })}
      />
      <KpiTile
        label={t("mrr")}
        value={formatVndCurrency(totalArr / 12)}
        icon={<Coins className="size-5" />}
        hint={t("mrrHint", { value: formatVndCurrency(totalArr) })}
      />
      <KpiTile
        mock
        label={t("customers")}
        value={formatNumber(extra.customers.value)}
        icon={<Users className="size-5" />}
        delta={formatSignedPercent(extra.customers.deltaPercent)}
        deltaValue={extra.customers.deltaPercent}
      />
      <KpiTile
        mock
        label={t("headcount")}
        value={formatNumber(extra.headcount.value)}
        icon={<UserCheck className="size-5" />}
        delta={formatSignedPercent(extra.headcount.deltaPercent)}
        deltaValue={extra.headcount.deltaPercent}
      />
      <KpiTile
        mock
        label={t("pipeline")}
        value={formatBillionVnd(extra.pipelineBillion.value)}
        icon={<TrendingUp className="size-5" />}
        delta={formatSignedPercent(extra.pipelineBillion.deltaPercent)}
        deltaValue={extra.pipelineBillion.deltaPercent}
      />
    </div>
  );
};
