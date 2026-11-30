"use client";

import { useTranslations } from "next-intl";
import { ProgressBar, SectionCard, type ProgressTone } from "@/shared/components";
import { formatBillionVnd, formatDecimal } from "@/shared/utils/format.utils";
import type { OperationsExtraData } from "../../types/operations.type";

interface PlanVsActualCardProps {
  items: OperationsExtraData["planVsActual"];
}

/** MOCK: số kế hoạch (budget) chưa có trên BE. */
export const PlanVsActualCard = ({ items }: PlanVsActualCardProps) => {
  const t = useTranslations("overview.operations.planVsActual");

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")}>
      <ul className="divide-border/70 divide-y">
        {items.map((item) => {
          const percent =
            item.planBillion === 0 ? 0 : (item.actualBillion / item.planBillion) * 100;
          const overPlan = percent > 100;
          let tone: ProgressTone = "success";
          if (item.isCost) tone = overPlan ? "warning" : "success";

          return (
            <li key={item.key} className="space-y-2 py-3 first:pt-0 last:pb-0">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-foreground font-medium">{item.label}</span>
                <span className="text-muted-foreground text-xs tabular-nums">
                  <span className="text-foreground font-semibold">
                    {formatBillionVnd(item.actualBillion)}
                  </span>
                  {" / "}
                  {formatBillionVnd(item.planBillion)}
                  {" · "}
                  <span className="text-foreground font-semibold">{formatDecimal(percent)}%</span>
                </span>
              </div>
              <ProgressBar ariaLabel={item.label} value={Math.min(100, percent)} tone={tone} />
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
};
