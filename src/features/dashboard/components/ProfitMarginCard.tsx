"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatVndCurrency } from "@/shared/utils/format.utils";
import type { ExecutiveOverviewData } from "../types/dashboard.type";

interface ProfitMarginCardProps {
  margin: ExecutiveOverviewData["profitMargin"];
}

export const ProfitMarginCard = ({ margin }: ProfitMarginCardProps) => {
  const t = useTranslations("dashboard.margin");

  const isExceeded = margin.exceedTargetPoints > 0;
  const isBelowTarget = margin.exceedTargetPoints < 0;
  const isNegativeMargin = margin.netMarginPercent < 0;
  const grossProfitTone = margin.grossProfit < 0 ? "text-destructive" : "text-foreground/85";
  const netProfitTone = margin.netProfit < 0 ? "text-destructive" : "text-primary";

  const targetComparisonText = isExceeded
    ? t("exceededPoints", { points: formatDecimal(margin.exceedTargetPoints) })
    : isBelowTarget
      ? t("belowTargetPoints", { points: formatDecimal(margin.exceedTargetPoints) })
      : t("onTarget");

  const targetComparisonTone = isExceeded
    ? "text-success"
    : isBelowTarget
      ? "text-destructive"
      : "text-muted-foreground";

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, margin.netMarginPercent));
  const strokeOffset = circumference * (1 - clamped / 100);

  const targetClamped = Math.min(100, Math.max(0, margin.annualTargetMarginPercent));
  const targetAngleRad = (targetClamped / 100) * 2 * Math.PI;
  const tickInnerR = radius - 9;
  const tickOuterR = radius + 9;
  const tickX1 = 64 + tickInnerR * Math.cos(targetAngleRad);
  const tickY1 = 64 + tickInnerR * Math.sin(targetAngleRad);
  const tickX2 = 64 + tickOuterR * Math.cos(targetAngleRad);
  const tickY2 = 64 + tickOuterR * Math.sin(targetAngleRad);

  return (
    <section className="border-border bg-card flex flex-col justify-between rounded-2xl border p-6 shadow-2xs lg:col-span-4">
      <div>
        <h2 className="text-foreground text-base font-bold tracking-tight">{t("title")}</h2>
        <p className="text-muted-foreground mt-0.5 text-xs">{t("subtitle")}</p>
      </div>

      <div className="my-6 flex items-center justify-center gap-6">
        <div className="relative flex size-36 shrink-0 items-center justify-center">
          <svg
            width={144}
            height={144}
            viewBox="0 0 128 128"
            className="size-36 -rotate-90"
            role="img"
            aria-label={t("title")}
          >
            <defs>
              <linearGradient id="marginGaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={isNegativeMargin ? "#ef4444" : "#28b87d"} />
                <stop
                  offset="100%"
                  stopColor={isNegativeMargin ? "var(--destructive)" : "var(--primary)"}
                />
              </linearGradient>
            </defs>
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              strokeWidth="12"
              className="stroke-muted"
            />
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
              stroke="url(#marginGaugeGradient)"
              className="transition-all duration-300"
            />
            <line
              x1={tickX1}
              y1={tickY1}
              x2={tickX2}
              y2={tickY2}
              strokeWidth="2"
              strokeLinecap="round"
              className="stroke-foreground/65"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span
              className={cn(
                "text-2xl font-extrabold tracking-[-0.03em] tabular-nums",
                isNegativeMargin ? "text-destructive" : "text-foreground",
              )}
            >
              {formatDecimal(margin.netMarginPercent)}%
            </span>
            <span className="text-muted-foreground text-xs">{t("netMargin")}</span>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-muted-foreground text-xs font-medium">{t("annualTarget")}</p>
          <p className="text-foreground/85 text-lg font-semibold tracking-tight tabular-nums">
            {formatDecimal(margin.annualTargetMarginPercent)}%
          </p>
          <p className={cn("text-xs font-semibold tabular-nums", targetComparisonTone)}>
            {targetComparisonText}
          </p>
        </div>
      </div>

      <div className="border-border space-y-2.5 border-t pt-4 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">{t("grossProfit")}</span>
          <span className={cn("font-medium tabular-nums", grossProfitTone)}>
            {formatVndCurrency(margin.grossProfit)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">{t("operatingCost")}</span>
          <span className="text-foreground/85 font-medium tabular-nums">
            {formatVndCurrency(margin.operatingCost)}
          </span>
        </div>
        <div className="border-border flex items-center justify-between border-t border-dashed pt-2.5 text-sm">
          <span className="text-foreground font-semibold">{t("netProfit")}</span>
          <span className={cn("font-extrabold tabular-nums", netProfitTone)}>
            {formatVndCurrency(margin.netProfit)}
          </span>
        </div>
      </div>
    </section>
  );
};
