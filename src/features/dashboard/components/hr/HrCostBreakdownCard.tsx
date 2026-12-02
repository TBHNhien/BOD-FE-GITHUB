"use client";

import { Coins } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { formatDecimal, formatVndCurrency } from "@/shared/utils/format.utils";
import type { DashboardPeriod } from "../../types/dashboard.type";
import type { HrCostCategoryKey, HrCostRatioItem } from "../../types/hr.type";
import { deriveHrCostMetrics } from "../../utils/hr-cost.utils";

const CATEGORY_COLORS: Record<HrCostCategoryKey, string> = {
  salary: "var(--chart-1)",
  bonus: "var(--chart-4)",
  benefits: "var(--chart-2)",
  trainingRecruit: "var(--chart-5)",
};

interface HrCostBreakdownCardProps {
  /** Tổng chi phí nhân sự hiện hành (VND — ưu tiên số thật từ `PERSONNEL`, fallback số mẫu). */
  effectiveCostVnd: number;
  headcount: number;
  period: DashboardPeriod;
  ratios: readonly HrCostRatioItem[];
  className?: string;
}

/**
 * MOCK (hoặc trộn thật + mẫu): chi phí bình quân / nhân sự và cơ cấu đãi ngộ suy ra từ tổng chi phí nhân sự hiện hành
 * và tổng nhân sự trên cùng màn hình để tổng các hạng mục luôn khớp 100%.
 */
export const HrCostBreakdownCard = ({
  effectiveCostVnd,
  headcount,
  period,
  ratios,
  className,
}: HrCostBreakdownCardProps) => {
  const t = useTranslations("overview.hr.costBreakdown");
  const derived = deriveHrCostMetrics(effectiveCostVnd, headcount, period, ratios);

  return (
    <SectionCard mock titleIcon={Coins} title={t("title")} className={className}>
      <div className="@container">
        <div className="divide-border grid grid-cols-1 divide-y @min-[22rem]:grid-cols-2 @min-[22rem]:divide-x @min-[22rem]:divide-y-0">
          <div className="flex flex-col items-start pb-3 @min-[22rem]:pr-4 @min-[22rem]:pb-0">
            <p className="text-muted-foreground text-xs font-medium">{t("perEmployeePeriod")}</p>
            <p className="text-foreground mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums">
              {formatVndCurrency(derived.costPerEmployeePeriodVnd)}
            </p>
          </div>
          <div className="flex flex-col items-start pt-3 @min-[22rem]:pt-0 @min-[22rem]:pl-4">
            <p className="text-muted-foreground text-xs font-medium">{t("perEmployeeMonthly")}</p>
            <p className="text-foreground mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums">
              {formatVndCurrency(derived.costPerEmployeeMonthlyVnd)}
            </p>
          </div>
        </div>
      </div>

      <ul className="border-border mt-4 space-y-2.5 border-t pt-3.5">
        {derived.items.map((item) => (
          <li key={item.key} className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-foreground inline-flex min-w-0 items-center gap-2 font-medium">
                <span
                  aria-hidden
                  className="size-2.5 shrink-0 rounded-xs"
                  style={{ backgroundColor: CATEGORY_COLORS[item.key] }}
                />
                <span>{t(`categories.${item.key}`)}</span>
              </span>
              <span className="text-foreground shrink-0 font-semibold tabular-nums">
                {formatVndCurrency(item.amountVnd)}{" "}
                <span className="text-muted-foreground font-medium">
                  ({formatDecimal(item.percent)}%)
                </span>
              </span>
            </div>
            <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full" aria-hidden>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.min(100, Math.max(0, item.percent))}%`,
                  backgroundColor: CATEGORY_COLORS[item.key],
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};
