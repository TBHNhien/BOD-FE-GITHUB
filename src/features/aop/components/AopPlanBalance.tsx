"use client";

import { ChartNoAxesCombined, TrendingUp, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import type { AopPlan } from "../types/aop.type";
import { summarizeMonth, summarizePlan } from "../utils/aop.utils";

export const AopPlanBalance = ({ plan, month }: { plan: AopPlan; month?: number }) => {
  const t = useTranslations("aop");
  const summary = summarizePlan(plan, month);
  const detail = month === undefined ? undefined : plan.months.find((item) => item.month === month);
  const monthSummary = detail ? summarizeMonth(detail) : undefined;
  const balanceKnown = !monthSummary || monthSummary.complete;
  const revenueValue =
    !monthSummary || monthSummary.revenueEntered ? formatVndCurrency(summary.revenue) : "—";
  const costValue =
    !monthSummary || monthSummary.costEntered ? formatVndCurrency(summary.cost) : "—";
  let balanceTone = "text-foreground";
  let headline = t("balanceHeadlineUnknown");
  if (balanceKnown) {
    headline = t("balanceHeadlineEven");
    if (summary.balance > 0) {
      balanceTone = "text-success";
      headline = t("balanceHeadlineSurplus");
    }
    if (summary.balance < 0) {
      balanceTone = "text-destructive";
      headline = t("balanceHeadlineDeficit");
    }
  }
  const metrics = [
    {
      label: t("revenue"),
      value: revenueValue,
      icon: TrendingUp,
      tone: "text-success",
      hint: detail ? t("revenueLineCount", { count: detail.revenues.length }) : undefined,
    },
    {
      label: t("totalCost"),
      value: costValue,
      icon: Wallet,
      tone: "text-brand",
      hint: monthSummary
        ? t("costCategoryCount", {
            count: monthSummary.categories.filter((item) => item.entered).length,
          })
        : undefined,
    },
  ];
  return (
    <SectionCard
      mock
      highlightMock={false}
      title={t("planBalance")}
      titleIcon={ChartNoAxesCombined}
      className="@container"
    >
      <div className="grid grid-cols-1 items-start gap-5 @min-[40rem]:grid-cols-2">
        <div className="flex flex-col items-start gap-2 @min-[40rem]:flex-row @min-[40rem]:flex-wrap @min-[40rem]:items-baseline @min-[40rem]:gap-x-4">
          <p className="text-lg leading-snug font-semibold">{headline}</p>
          <p
            className={cn(
              "tracking-hero text-3xl leading-tight font-extrabold tabular-nums",
              balanceTone,
            )}
          >
            {balanceKnown ? formatVndCurrency(Math.abs(summary.balance)) : "—"}
          </p>
        </div>
        <dl className="grid max-w-xl grid-cols-1 items-start gap-4 @min-[18rem]:grid-cols-2 @min-[40rem]:max-w-none">
          {metrics.map(({ label, value, icon: Icon, tone, hint }) => (
            <div key={label} className="min-w-0">
              <dt className="text-muted-foreground inline-flex items-start gap-2 text-xs font-medium">
                <Icon aria-hidden className={cn("size-4 shrink-0", tone)} />
                {label}
              </dt>
              <dd className="mt-1 text-sm font-semibold tabular-nums @min-[40rem]:text-lg">
                {value}
              </dd>
              {Boolean(hint) && <dd className="text-muted-foreground mt-1 text-xs">{hint}</dd>}
            </div>
          ))}
        </dl>
      </div>
    </SectionCard>
  );
};
