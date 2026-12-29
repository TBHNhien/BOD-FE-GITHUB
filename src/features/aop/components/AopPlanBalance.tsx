"use client";

import { ChartNoAxesCombined, Scale, TrendingUp, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { KpiTile, OverviewGroup } from "@/shared/components";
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
  if (balanceKnown && balance > 0) balanceTone = "text-success";
  if (balanceKnown && balance < 0) balanceTone = "text-destructive";
  const metrics = [
    {
      label: toTitleCase(t("cost")),
      value: costValue,
      isMissing: !summary.hasExpenseData,
      icon: Wallet,
      tone: "text-brand",
      valueTone: "text-foreground",
    },

    {
      label: toTitleCase(t("revenue")),
      value: revenueValue,
      isMissing: !summary.hasRevenueData,
      icon: TrendingUp,
      tone: "text-success",
      valueTone: "text-foreground",
    },
    {
      label: t("profit"),
      value: balanceKnown ? formatVndCurrency(balance) : t("notEntered"),
      icon: Scale,
      tone: balanceTone,
      valueTone: balanceTone,
      isMissing: !balanceKnown,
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
        <div className="mx-auto grid w-full max-w-4xl grid-cols-1 items-stretch gap-4 @min-[40rem]:grid-cols-3">
          {metrics.map(({ label, value, icon: Icon, tone, valueTone, isMissing }) => (
            <KpiTile
              key={label}
              label={label}
              value={value}
              icon={<Icon aria-hidden className={tone} />}
              align="center"
              className="min-w-0"
              valueClassName={cn(
                "min-h-8",
                isMissing ? "text-muted-foreground text-xs font-medium" : valueTone,
              )}
            />
          ))}
        </div>
      </div>
    </OverviewGroup>
  );
};
