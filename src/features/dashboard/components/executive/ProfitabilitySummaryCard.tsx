"use client";

import { ArrowDownRight, ArrowUpRight, Landmark, Percent, Receipt, Scale } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd, formatDecimal, formatSignedPercent } from "@/shared/utils/format.utils";
import { breakLabelNote } from "@/shared/utils/label.utils";
import type { ProfitabilitySnapshot } from "../../types/executive.type";

interface ProfitabilitySummaryCardProps {
  data: ProfitabilitySnapshot;
  className?: string;
}

/** MOCK: Gross Margin, Lợi nhuận trước thuế, Lợi nhuận sau thuế — BE chưa trả chi tiết biên gộp & thuế TNDN. */
export const ProfitabilitySummaryCard = ({ data, className }: ProfitabilitySummaryCardProps) => {
  const t = useTranslations("overview.executive.profitability");
  const tKpi = useTranslations("overview.executive.kpi");
  const vsPrevious = tKpi("vsPrevious");
  const gmSign = data.grossMarginDeltaPoints >= 0 ? "+" : "−";

  const metrics = [
    {
      key: "grossMargin",
      icon: Percent,
      iconTone: "text-success",
      label: t("grossMargin"),
      value: `${formatDecimal(data.grossMarginPercent)}%`,
      deltaValue: data.grossMarginDeltaPoints,
      deltaText: `${gmSign}${formatDecimal(Math.abs(data.grossMarginDeltaPoints))} ${t("pointsUnit")} ${vsPrevious}`,
      hint: t("grossProfitHint", { value: formatBillionVnd(data.grossProfitBillion) }),
    },
    {
      key: "profitBeforeTax",
      icon: Landmark,
      iconTone: "text-chart-4",
      label: t("profitBeforeTax"),
      value: formatBillionVnd(data.profitBeforeTaxBillion),
      deltaValue: data.profitBeforeTaxDeltaPercent,
      deltaText: `${formatSignedPercent(data.profitBeforeTaxDeltaPercent)} ${vsPrevious}`,
      hint: t("ebtMarginHint", { value: formatDecimal(data.profitBeforeTaxMarginPercent) }),
    },
    {
      key: "profitAfterTax",
      icon: Receipt,
      iconTone: "text-primary",
      label: t("profitAfterTax"),
      value: formatBillionVnd(data.profitAfterTaxBillion),
      deltaValue: data.profitAfterTaxDeltaPercent,
      deltaText: `${formatSignedPercent(data.profitAfterTaxDeltaPercent)} ${vsPrevious}`,
      hint: t("taxHint", {
        rate: formatDecimal(data.taxRatePercent),
        amount: formatBillionVnd(data.taxAmountBillion),
      }),
    },
  ];

  return (
    <SectionCard mock titleIcon={Scale} title={t("title")} className={className}>
      <div className="@container">
        <div className="divide-border grid grid-cols-1 divide-y @min-[34rem]:grid-cols-3 @min-[34rem]:divide-x @min-[34rem]:divide-y-0">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            const isGood = metric.deltaValue >= 0;
            const TrendIcon = isGood ? ArrowUpRight : ArrowDownRight;
            return (
              <div
                key={metric.key}
                className="flex flex-col items-start py-3 first:pt-0 last:pb-0 @min-[34rem]:px-4 @min-[34rem]:py-0 @min-[34rem]:first:pl-0 @min-[34rem]:last:pr-0"
              >
                <div className="flex w-full items-start gap-2">
                  <Icon aria-hidden className={cn("mt-0.5 size-4 shrink-0", metric.iconTone)} />
                  <p className="text-muted-foreground min-w-0 flex-1 text-xs leading-snug font-medium whitespace-pre-line">
                    {breakLabelNote(metric.label)}
                  </p>
                </div>
                <p className="text-foreground mt-2 text-2xl leading-tight font-bold tracking-[-0.025em] tabular-nums">
                  {metric.value}
                </p>
                <p
                  className={cn(
                    "mt-1 inline-flex items-center gap-1 text-xs font-bold tabular-nums",
                    isGood ? "text-success" : "text-destructive",
                  )}
                >
                  <TrendIcon aria-hidden className="size-3.5 shrink-0" />
                  {metric.deltaText}
                </p>
                <p className="text-muted-foreground mt-0.5 text-xs tabular-nums">{metric.hint}</p>
              </div>
            );
          })}
        </div>
      </div>
    </SectionCard>
  );
};
