"use client";

import Link from "next/link";
import { CalendarDays, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge, TitlePill } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import type { AopPlan } from "../types/aop.type";
import { summarizeMonth } from "../utils/aop.utils";
import { AopAmountComparison } from "./AopAmountComparison";

export const AopMonthList = ({ plan }: { plan: AopPlan }) => {
  const t = useTranslations("aop");
  return (
    <section className="min-w-0 space-y-4" aria-label={t("monthlySummary")}>
      <TitlePill>
        <CalendarDays className="text-primary size-4 shrink-0" />
        {t("monthlySummary")}
      </TitlePill>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {plan.months.map((month) => {
          const summary = summarizeMonth(month);
          const monthLabel = t("monthLabel", { month: month.month, year: plan.year });
          let missingLabel = t("notEntered");
          if (summary.entered)
            missingLabel = summary.revenueEntered ? t("missingCost") : t("missingRevenue");
          return (
            <Link
              key={month.month}
              href={`${PATHS.OVERVIEW.AOP}?view=month&month=${month.month}`}
              aria-label={`${t("viewMonth")} · ${monthLabel}`}
              className="group focus-visible:ring-ring rounded-2xl outline-none focus-visible:ring-2"
            >
              <article
                data-mock
                className="border-border bg-card group-hover:border-primary/50 @container h-full rounded-2xl border p-5 shadow-2xs transition-colors"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="inline-flex items-center gap-2 text-sm font-semibold">
                      <CalendarDays aria-hidden className="text-primary size-4 shrink-0" />
                      {monthLabel}
                    </h3>
                    <p className="text-muted-foreground mt-1 text-xs">{t("balance")}</p>
                  </div>
                  <div className="text-right">
                    <p
                      className={cn(
                        "text-2xl font-bold tabular-nums",
                        summary.complete && summary.balance < 0
                          ? "text-destructive"
                          : "text-foreground",
                      )}
                    >
                      {summary.complete ? formatVndCurrency(summary.balance) : "—"}
                    </p>
                    {!summary.complete && (
                      <StatusBadge tone="neutral" className="mt-1">
                        {missingLabel}
                      </StatusBadge>
                    )}
                  </div>
                </div>
                <div className="mt-4">
                  <AopAmountComparison summary={summary} />
                </div>
                <div className="border-border mt-4 flex items-start gap-2 border-t pt-4">
                  <p className="text-muted-foreground min-w-0 flex-1 text-xs wrap-break-word">
                    {t("largestCost")} ·{" "}
                    <span className="text-foreground font-medium">
                      {summary.largestCost
                        ? t(`categories.${summary.largestCost.key}`)
                        : t(summary.costEntered ? "noPositiveCost" : "missingCost")}
                    </span>
                  </p>
                  {summary.largestCost && (
                    <span className="text-xs font-semibold tabular-nums">
                      {formatVndCurrency(summary.largestCost.value)}
                    </span>
                  )}
                  <ChevronRight aria-hidden className="text-primary size-3.5 shrink-0" />
                </div>
              </article>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
