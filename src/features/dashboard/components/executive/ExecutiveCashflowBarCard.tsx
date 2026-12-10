"use client";

import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { ComboChart, SectionCard } from "@/shared/components";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import { SeriesLegend } from "./chart-parts";

export interface MonthlyCashflowPoint {
  label: string;
  cashInBillion: number;
  cashOutBillion: number;
}

/**
 * Section 3 Dòng tiền (1.1 Điều hành):
 * 1 Biểu đồ cột so sánh trực tiếp Thực thu và Thực chi theo từng tháng (không gộp Dự chi hay Công nợ).
 */
export const ExecutiveCashflowBarCard = ({
  points,
  mock = false,
}: {
  points: readonly MonthlyCashflowPoint[];
  mock?: boolean;
}) => {
  const t = useTranslations("overview.executive.cashflowSection");

  const totalIn = points.reduce((sum, p) => sum + p.cashInBillion, 0);
  const totalOut = points.reduce((sum, p) => sum + p.cashOutBillion, 0);
  const net = totalIn - totalOut;

  return (
    <SectionCard
      mock={mock}
      titleIcon={Wallet}
      title={t("title")}
      subtitle={t("subtitle")}
      headerRight={
        <div className="flex flex-wrap items-center gap-4 text-xs tabular-nums">
          <span>
            <span className="text-muted-foreground">{t("actualIn")}: </span>
            <strong className="text-success">{formatBillionVnd(totalIn)}</strong>
          </span>
          <span>
            <span className="text-muted-foreground">{t("actualOut")}: </span>
            <strong className="text-foreground">{formatBillionVnd(totalOut)}</strong>
          </span>
          <span>
            <span className="text-muted-foreground">{t("netDiff")}: </span>
            <strong className={net >= 0 ? "text-success" : "text-destructive"}>
              {net >= 0 ? "+" : ""}
              {formatBillionVnd(net)}
            </strong>
          </span>
        </div>
      }
    >
      <div className="space-y-3 pt-1.5">
        <ComboChart
          labels={points.map((p) => p.label)}
          bars={[
            {
              label: t("actualIn"),
              color: CHART_PALETTE[0],
              values: points.map((p) => p.cashInBillion),
            },
            {
              label: t("actualOut"),
              color: CHART_PALETTE[1],
              values: points.map((p) => p.cashOutBillion),
            },
          ]}
          xAxis="month"
          yAxis="billionVnd"
          ariaLabel={t("title")}
        />
        <SeriesLegend
          items={[
            { label: t("actualIn"), color: CHART_PALETTE[0] },
            { label: t("actualOut"), color: CHART_PALETTE[1] },
          ]}
        />
      </div>
    </SectionCard>
  );
};
