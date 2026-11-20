"use client";

import { AlertTriangle } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import type { AiAlert } from "../types/ai-usage.type";
import { formatAlertTime, formatUsd, formatWholePercent } from "../utils/ai-usage.format";

export const AiAlertList = ({ alerts }: { alerts: AiAlert[] }) => {
  const t = useTranslations("ai.alerts");
  const tPlans = useTranslations("ai.plans");

  const titleOf = (alert: AiAlert) => {
    if (alert.kind === "tenantOverQuota") {
      return t("tenantOverQuota", {
        tenant: alert.tenantName ?? "",
        plan: alert.plan ? tPlans(alert.plan) : "",
      });
    }
    if (alert.kind === "productNearBudget") {
      return t("productNearBudget", {
        product: alert.productName,
        percent: formatWholePercent(alert.percent),
      });
    }
    return t("productOverBudget", { product: alert.productName });
  };

  return (
    <ul className="divide-border/70 divide-y">
      {alerts.map((alert) => {
        const isOver = alert.percent >= 100;
        const meta = [
          alert.kind === "tenantOverQuota" ? alert.productName : null,
          `${formatUsd(alert.used)} / ${formatUsd(alert.limit)} (${formatWholePercent(alert.percent)})`,
          alert.actionTaken ? t(`actions.${alert.actionTaken}`) : null,
        ]
          .filter(Boolean)
          .join(" · ");

        return (
          <li key={alert.id} className="flex items-start gap-3 py-3">
            <span
              className={cn(
                "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full",
                isOver ? "bg-destructive/10 text-destructive" : "bg-warning-soft text-warning",
              )}
            >
              <AlertTriangle className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-foreground text-sm font-semibold">{titleOf(alert)}</p>
              <p className="text-muted-foreground mt-0.5 text-xs tabular-nums">{meta}</p>
            </div>
            <span className="text-muted-foreground shrink-0 text-xs tabular-nums">
              {formatAlertTime(alert.occurredAt)}
            </span>
          </li>
        );
      })}
    </ul>
  );
};
