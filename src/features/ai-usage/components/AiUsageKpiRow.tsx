"use client";

import { Activity, Boxes, CircleDollarSign, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import type { AiUsageSummary } from "../types/ai-usage.type";
import { formatPercent, formatUsd, percentChange } from "../utils/ai-usage.format";

const STABLE_SUCCESS_RATE = 98;

interface AiUsageKpiRowProps {
  summary: AiUsageSummary;
}

export const AiUsageKpiRow = ({ summary }: AiUsageKpiRowProps) => {
  const t = useTranslations("ai.kpi");
  const costChange = percentChange(summary.cost, summary.previousCost);
  const isStable = summary.successRate >= STABLE_SUCCESS_RATE;

  const items = [
    {
      key: "products",
      label: t("productsUsingAi"),
      icon: Boxes,
      iconTone: "bg-brand-soft text-primary",
      value: `${formatNumber(summary.productsUsingAi)}/${formatNumber(summary.productsTotal)}`,
      badge: null,
      badgeTone: "",
      subtext: t("productsUsingAiHint", { count: summary.productsTotal - summary.productsUsingAi }),
    },
    {
      key: "cost",
      label: t("totalCost"),
      icon: CircleDollarSign,
      iconTone: "bg-warning-soft text-warning",
      value: formatUsd(summary.cost),
      badge: costChange === null ? null : formatSignedPercent(costChange),
      // Chi phí tăng là tín hiệu xấu → đỏ; giảm → xanh.
      badgeTone:
        costChange !== null && costChange > 0
          ? "bg-destructive/10 text-destructive"
          : "bg-success-soft text-accent-foreground",
      subtext: t("vsPreviousPeriod"),
    },
    {
      key: "usage",
      label: t("usage"),
      icon: Activity,
      iconTone: "bg-accent text-accent-foreground",
      value: formatNumber(summary.requests),
      badge: null,
      badgeTone: "",
      subtext: t("usageHint", {
        tokens: formatDecimal(summary.tokensMillion),
        agents: summary.activeAgents,
      }),
    },
    {
      key: "success",
      label: t("successRate"),
      icon: ShieldCheck,
      iconTone: "bg-success-soft text-success",
      value: formatPercent(summary.successRate),
      badge: isStable ? t("stable") : t("watch"),
      badgeTone: isStable
        ? "bg-success-soft text-accent-foreground"
        : "bg-warning-soft text-warning",
      subtext: t("failedRequests", { count: formatNumber(summary.failedRequests) }),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <article
            key={item.key}
            className="border-border bg-card flex items-center gap-3.5 rounded-2xl border px-5 py-4 shadow-2xs"
          >
            <div
              className={cn(
                "flex size-11 shrink-0 items-center justify-center rounded-xl",
                item.iconTone,
              )}
            >
              <Icon className="size-5.5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className="text-muted-foreground text-xs leading-snug font-medium">
                  {item.label}
                </p>
                {Boolean(item.badge) && (
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums",
                      item.badgeTone,
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="text-foreground mt-1 text-2xl font-bold tracking-tight tabular-nums">
                {item.value}
              </div>
              <p className="text-muted-foreground mt-0.5 text-xs leading-snug tabular-nums">
                {item.subtext}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
};
