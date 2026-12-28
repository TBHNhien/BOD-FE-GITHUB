"use client";

import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProgressBar } from "@/shared/components";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import type { summarizeMonth } from "../utils/aop.utils";

/** Two amounts use the same visual scale; this is not a completion percentage. */
export const AopAmountComparison = ({
  summary,
}: {
  summary: ReturnType<typeof summarizeMonth>;
}) => {
  const t = useTranslations("aop");
  const ceiling = Math.max(summary.revenue, summary.cost);
  const rows = [
    {
      label: t("revenue"),
      value: summary.revenue,
      entered: summary.revenueEntered,
      tone: "success" as const,
      icon: ArrowDownLeft,
      color: "text-success",
    },
    {
      label: t("cost"),
      value: summary.cost,
      entered: summary.costEntered,
      tone: "brand" as const,
      icon: ArrowUpRight,
      color: "text-brand",
    },
  ];
  return (
    <div className="space-y-3">
      {rows.map(({ label, value, entered, tone, icon: Icon, color }) => (
        <div key={label} className="space-y-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <span className="text-muted-foreground inline-flex items-center gap-2 text-xs">
              <Icon aria-hidden className={`size-4 shrink-0 ${color}`} />
              {label}
            </span>
            <span className="text-sm font-semibold tabular-nums">
              {entered ? formatVndCurrency(value) : "—"}
            </span>
          </div>
          <ProgressBar
            value={ceiling > 0 && entered ? (value / ceiling) * 100 : 0}
            tone={tone}
            ariaLabel={t("amountComparisonLabel", {
              label,
              value: entered ? formatVndCurrency(value) : t("notEntered"),
            })}
          />
        </div>
      ))}
    </div>
  );
};
