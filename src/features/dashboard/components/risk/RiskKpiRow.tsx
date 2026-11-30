"use client";

import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  FilePenLine,
  Flame,
  ShieldAlert,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { KpiTile } from "@/shared/components";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { RiskOverviewData } from "../../types/risk.type";
import type { ExecutivePortfolioData } from "../../types/dashboard.type";

interface RiskKpiRowProps {
  kpis: RiskOverviewData["kpis"];
  /** Số liệu THẬT từ BE `/dashboard/executive/portfolio` (undefined khi đang tải/lỗi). */
  portfolioSummary?: ExecutivePortfolioData["summary"];
}

const signed = (value: number, formatted: string) => `${value >= 0 ? "+" : "−"}${formatted}`;

export const RiskKpiRow = ({ kpis, portfolioSummary }: RiskKpiRowProps) => {
  const t = useTranslations("overview.risk");

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <KpiTile
        mock
        icon={<ShieldAlert className="size-5" />}
        label={t("kpi.critical")}
        value={formatNumber(kpis.critical.value)}
        delta={t("kpi.vsPreviousCount", {
          value: signed(kpis.critical.delta, formatNumber(Math.abs(kpis.critical.delta))),
        })}
        deltaValue={kpis.critical.delta}
        invertDelta
      />
      <KpiTile
        mock
        icon={<AlertTriangle className="size-5" />}
        label={t("kpi.newRisks")}
        value={formatNumber(kpis.newRisks.value)}
        delta={t("kpi.vsPreviousPercent", {
          value: signed(kpis.newRisks.delta, formatNumber(Math.abs(kpis.newRisks.delta))),
        })}
        deltaValue={kpis.newRisks.delta}
        invertDelta
      />
      <KpiTile
        mock
        icon={<CalendarClock className="size-5" />}
        label={t("kpi.overdue")}
        value={formatNumber(kpis.overdue.value)}
        delta={t("kpi.vsPreviousCount", {
          value: signed(kpis.overdue.delta, formatNumber(Math.abs(kpis.overdue.delta))),
        })}
        deltaValue={kpis.overdue.delta}
        invertDelta
      />
      <KpiTile
        mock
        icon={<FilePenLine className="size-5" />}
        label={t("kpi.needDecision")}
        value={formatNumber(kpis.needDecision.value)}
        delta={t("kpi.vsPreviousCount", {
          value: signed(kpis.needDecision.delta, formatNumber(Math.abs(kpis.needDecision.delta))),
        })}
        deltaValue={kpis.needDecision.delta}
        invertDelta
      />
      <KpiTile
        mock
        icon={<CheckCircle2 className="size-5" />}
        label={t("kpi.onTimeRate")}
        value={`${formatDecimal(kpis.onTimeRate.value)}%`}
        delta={t("kpi.vsPreviousPoints", {
          value: signed(kpis.onTimeRate.delta, formatDecimal(Math.abs(kpis.onTimeRate.delta))),
        })}
        deltaValue={kpis.onTimeRate.delta}
      />
      <KpiTile
        icon={<Flame className="size-5" />}
        label={t("kpi.projectRisk")}
        value={
          portfolioSummary
            ? formatNumber(portfolioSummary.atRiskCount + portfolioSummary.delayedCount)
            : "—"
        }
        hint={
          portfolioSummary
            ? t("kpi.projectRiskHint", {
                high: formatNumber(portfolioSummary.highRiskCount),
                delayed: formatNumber(portfolioSummary.delayedCount),
              })
            : undefined
        }
      />
    </div>
  );
};
