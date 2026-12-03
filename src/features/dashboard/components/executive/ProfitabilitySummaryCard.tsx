"use client";

import { ArrowDownRight, ArrowUpRight, Landmark, Percent, Receipt, Scale } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import {
  formatBillionVnd,
  formatDecimal,
  formatSignedPercent,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import { breakLabelNote } from "@/shared/utils/label.utils";
import type { ProfitabilitySnapshot } from "../../types/executive.type";

interface ProfitabilitySummaryCardProps {
  data: ProfitabilitySnapshot;
  className?: string;
}

/** Biên gộp & Lợi nhuận trước / sau thuế — viền liền khi đã nhập đủ tháng kỳ (`dataStatus === "actual"`), chưa nhập hiện "—". */
export const ProfitabilitySummaryCard = ({ data, className }: ProfitabilitySummaryCardProps) => {
  const t = useTranslations("overview.executive.profitability");
  const tKpi = useTranslations("overview.executive.kpi");
  const vsPrevious = tKpi("vsPrevious");

  const gmDelta = data.grossMarginDeltaPoints;
  const gmSign = (gmDelta ?? 0) >= 0 ? "+" : "−";

  const formatProfitBillion = (billion: number): string =>
    Math.abs(billion) < 1 ? formatVndCurrency(billion * 1e9) : formatBillionVnd(billion);

  const metrics = [
    {
      key: "grossMargin",
      icon: Percent,
      iconTone: "text-success",
      label: t("grossMargin"),
      value: data.grossMarginPercent !== null ? `${formatDecimal(data.grossMarginPercent)}%` : "—",
      deltaValue: gmDelta,
      deltaText:
        gmDelta !== null
          ? `${gmSign}${formatDecimal(Math.abs(gmDelta))} ${t("pointsUnit")} ${vsPrevious}`
          : null,
      hint:
        data.grossProfitBillion !== null
          ? t("grossProfitHint", { value: formatProfitBillion(data.grossProfitBillion) })
          : "—",
    },
    {
      key: "profitBeforeTax",
      icon: Landmark,
      iconTone: "text-chart-4",
      label: t("profitBeforeTax"),
      value:
        data.profitBeforeTaxBillion !== null
          ? formatProfitBillion(data.profitBeforeTaxBillion)
          : "—",
      deltaValue: data.profitBeforeTaxDeltaPercent,
      deltaText:
        data.profitBeforeTaxDeltaPercent !== null
          ? `${formatSignedPercent(data.profitBeforeTaxDeltaPercent)} ${vsPrevious}`
          : null,
      hint:
        data.profitBeforeTaxMarginPercent !== null
          ? t("ebtMarginHint", { value: formatDecimal(data.profitBeforeTaxMarginPercent) })
          : "—",
    },
    {
      key: "profitAfterTax",
      icon: Receipt,
      iconTone: "text-primary",
      label: t("profitAfterTax"),
      value:
        data.profitAfterTaxBillion !== null ? formatProfitBillion(data.profitAfterTaxBillion) : "—",
      deltaValue: data.profitAfterTaxDeltaPercent,
      deltaText:
        data.profitAfterTaxDeltaPercent !== null
          ? `${formatSignedPercent(data.profitAfterTaxDeltaPercent)} ${vsPrevious}`
          : null,
      hint:
        data.taxRatePercent !== null && data.taxAmountBillion !== null
          ? t("taxHint", {
              rate: formatDecimal(data.taxRatePercent),
              amount: formatProfitBillion(data.taxAmountBillion),
            })
          : "—",
    },
  ];

  return (
    <SectionCard
      mock={data.dataStatus !== "actual"}
      titleIcon={Scale}
      title={t("title")}
      className={className}
    >
      <div className="@container">
        <div className="divide-border grid grid-cols-1 divide-y @min-[34rem]:grid-cols-3 @min-[34rem]:divide-x @min-[34rem]:divide-y-0">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            const hasDelta = metric.deltaValue !== null && metric.deltaText !== null;
            const isGood = (metric.deltaValue ?? 0) >= 0;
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
                {hasDelta && (
                  <p
                    className={cn(
                      "mt-1 inline-flex items-center gap-1 text-xs font-bold tabular-nums",
                      isGood ? "text-success" : "text-destructive",
                    )}
                  >
                    <TrendIcon aria-hidden className="size-3.5 shrink-0" />
                    {metric.deltaText}
                  </p>
                )}
                <p className="text-muted-foreground mt-0.5 text-xs tabular-nums">{metric.hint}</p>
              </div>
            );
          })}
        </div>
      </div>
    </SectionCard>
  );
};
