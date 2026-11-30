"use client";

import { useTranslations } from "next-intl";
import { EmptyState, TruncatedText } from "@/shared/components";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { ProductAiTaskBreakdown } from "@/features/products/types/product-ai-analytics.type";
import { formatAiMoney } from "@/features/products/utils/product-ai.format";
import { PercentBar } from "./ProductAiAnalyticsPrimitives";

interface ProductAiTaskListProps {
  tasks: readonly ProductAiTaskBreakdown[];
}

export const ProductAiTaskList = ({ tasks }: ProductAiTaskListProps) => {
  const t = useTranslations("products.ai.analytics.tasks");

  if (tasks.length === 0) {
    return <EmptyState title={t("empty")} />;
  }

  const sorted = [...tasks].sort((a, b) => b.totalCost - a.totalCost);

  return (
    <ul className="max-h-96 space-y-4 overflow-y-auto pr-1">
      {sorted.map((task) => (
        <li key={`${task.aiModelId}-${task.taskName}`} className="space-y-1.5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-0.5">
              <TruncatedText
                text={task.taskName}
                lines={1}
                className="text-foreground font-mono text-sm font-semibold"
              />
              <TruncatedText
                text={`${task.aiModelName} · ${task.provider}`}
                lines={1}
                className="text-muted-foreground text-xs"
              />
            </div>
            <p className="text-foreground shrink-0 text-sm font-bold tabular-nums">
              {formatAiMoney(task.totalCost, task.currency)}
            </p>
          </div>
          <PercentBar percent={task.costSharePercent} className="bg-chart-1" />
          <p className="text-muted-foreground text-xs tabular-nums">
            {t("requests", {
              count: formatNumber(task.requestCount),
              errors: formatNumber(task.errorCount),
            })}
            {" · "}
            {t("per1k", {
              value:
                task.costPer1kRequests === null
                  ? "—"
                  : formatAiMoney(task.costPer1kRequests, task.currency),
            })}
            {" · "}
            {t("share", { value: formatDecimal(task.costSharePercent) })}
          </p>
        </li>
      ))}
    </ul>
  );
};
