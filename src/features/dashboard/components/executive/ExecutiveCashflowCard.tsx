"use client";

import { ArrowLeftRight, Banknote, Landmark, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { ComboChart, SectionCard } from "@/shared/components";
import { formatBillionVnd, formatSignedPercent } from "@/shared/utils/format.utils";
import type { CashflowSnapshot } from "../../types/executive.type";
import { SeriesLegend } from "./chart-parts";
import { MiniStatRow } from "./MiniStatRow";

interface ExecutiveCashflowCardProps {
  cashflow: CashflowSnapshot;
}

/** MOCK: thu/chi/dòng tiền BE chưa có. Có 4 ô tổng hợp có delta phía trên biểu đồ (theo ảnh 1.1). */
export const ExecutiveCashflowCard = ({ cashflow }: ExecutiveCashflowCardProps) => {
  const t = useTranslations("overview.executive.cashflow");

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")}>
      <div className="space-y-4">
        <MiniStatRow
          items={[
            {
              label: t("inflow"),
              value: formatBillionVnd(cashflow.receivedBillion),
              icon: <Wallet />,
              delta: formatSignedPercent(cashflow.receivedDeltaPercent),
              deltaValue: cashflow.receivedDeltaPercent,
            },
            {
              label: t("outflow"),
              value: formatBillionVnd(cashflow.spentBillion),
              icon: <ArrowLeftRight />,
              delta: formatSignedPercent(cashflow.spentDeltaPercent),
              deltaValue: cashflow.spentDeltaPercent,
              invertDelta: true,
            },
            {
              label: t("netFlow"),
              value: formatBillionVnd(cashflow.netBillion),
              icon: <Banknote />,
              delta: formatSignedPercent(cashflow.netDeltaPercent),
              deltaValue: cashflow.netDeltaPercent,
            },
            {
              label: t("balance"),
              value: formatBillionVnd(cashflow.balanceBillion),
              icon: <Landmark />,
              delta: formatSignedPercent(cashflow.balanceDeltaPercent),
              deltaValue: cashflow.balanceDeltaPercent,
            },
          ]}
        />
        <ComboChart
          ariaLabel={t("title")}
          labels={cashflow.labels}
          bars={[
            { label: t("inflow"), color: "var(--chart-1)", values: cashflow.inflowBillion },
            { label: t("outflow"), color: "var(--chart-2)", values: cashflow.outflowBillion },
          ]}
          lines={[
            { label: t("net"), color: "var(--chart-3)", values: cashflow.cumulativeNetBillion },
          ]}
        />
        <SeriesLegend
          items={[
            { label: t("inflow"), color: "var(--chart-1)" },
            { label: t("outflow"), color: "var(--chart-2)" },
            { label: t("net"), color: "var(--chart-3)", shape: "dot" },
          ]}
        />
      </div>
    </SectionCard>
  );
};
