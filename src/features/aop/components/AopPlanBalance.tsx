"use client";

import { ChartNoAxesCombined, TrendingUp, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { OverviewGroup } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { toTitleCase } from "@/shared/utils/label.utils";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import type { AopReportResponse } from "../types/aop-api.type";

export const AopPlanBalance = ({ report }: { report: AopReportResponse }) => {
  const t = useTranslations("aop");
  const month = report.month ?? undefined;
  const summary = report.summary;
  const balance = Number(summary.plannedBalanceVnd ?? 0);
  const balanceKnown = summary.isBalanceAvailable;
  const revenueValue = summary.hasRevenueData
    ? formatVndCurrency(Number(summary.expectedRevenueVnd))
    : t("notEntered");
  const costValue = summary.hasExpenseData
    ? formatVndCurrency(Number(summary.plannedExpenseVnd))
    : t("notEntered");
  let balanceTone = "text-foreground";
  let headline = t("balanceHeadlineUnknown");
  if (balanceKnown) {
    headline = t("balanceHeadlineEven");
    if (balance > 0) {
      balanceTone = "text-success";
      headline = t("balanceHeadlineSurplus");
    }
    if (balance < 0) {
      balanceTone = "text-destructive";
      headline = t("balanceHeadlineDeficit");
    }
  }
  const metrics = [
    {
      label: toTitleCase(t("revenue")),
      value: revenueValue,
      icon: TrendingUp,
      tone: "text-success",
    },
    {
      label: toTitleCase(t("totalCost")),
      value: costValue,
      icon: Wallet,
      tone: "text-brand",
    },
  ];
  return (
    <OverviewGroup
      title={
        month === undefined
          ? t("planBalance")
          : `${t("planBalance")} · ${t("monthTitle", { month })}`
      }
      icon={ChartNoAxesCombined}
    >
      <div className="@container">
        <div className="grid grid-cols-1 items-start gap-5 @min-[40rem]:grid-cols-2">
          <div className="flex flex-col items-start gap-2 @min-[40rem]:flex-row @min-[40rem]:flex-wrap @min-[40rem]:items-baseline @min-[40rem]:gap-x-4">
            <p className="text-lg leading-snug font-semibold">{headline}</p>
            <p
              className={cn(
                "tracking-hero text-3xl leading-tight font-extrabold tabular-nums",
                balanceTone,
              )}
            >
              {balanceKnown ? formatVndCurrency(Math.abs(balance)) : "—"}
            </p>
          </div>
          <dl className="grid max-w-xl grid-cols-1 items-start gap-4 @min-[18rem]:grid-cols-2 @min-[40rem]:max-w-none">
            {metrics.map(({ label, value, icon: Icon, tone }) => (
              <div key={label} className="min-w-0">
                <dt className="text-muted-foreground inline-flex items-start gap-2 text-xs font-medium">
                  <Icon aria-hidden className={cn("size-4 shrink-0", tone)} />
                  {label}
                </dt>
                <dd className="mt-1 text-sm font-semibold tabular-nums @min-[40rem]:text-lg">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </OverviewGroup>
  );
};
