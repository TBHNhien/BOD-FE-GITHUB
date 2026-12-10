"use client";

import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { Coins } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { formatDecimal, formatVndCurrency } from "@/shared/utils/format.utils";
import type { DashboardPeriod } from "../../types/dashboard.type";
import type {
  HrCostCategoryKey,
  HrCostRatioItem,
  HrPersonnelCostSummary,
} from "../../types/hr.type";
import { deriveHrCostMetrics } from "../../utils/hr-cost.utils";

const CATEGORY_COLORS: Record<HrCostCategoryKey, string> = {
  salary: CHART_PALETTE[0],
  bonus: CHART_PALETTE[1],
  benefits: CHART_PALETTE[2],
  trainingRecruit: CHART_PALETTE[3],
};

const ORDERED_KEYS: readonly HrCostCategoryKey[] = [
  "salary",
  "bonus",
  "benefits",
  "trainingRecruit",
];

interface HrCostBreakdownCardProps {
  entered?: HrPersonnelCostSummary;
  fallbackBePersonnelVnd: number | null;
  headcount: number;
  period: DashboardPeriod;
  ratios: readonly HrCostRatioItem[];
  className?: string;
}

/**
 * Chi phí bình quân / nhân sự và cơ cấu đãi ngộ 4 mục:
 * lấy trực tiếp từ `hr.personnelCost` đã nhập; thiếu thì fallback sang BE `PERSONNEL`, chưa có thì hiện "—".
 */
export const HrCostBreakdownCard = ({
  entered,
  fallbackBePersonnelVnd,
  headcount,
  period,
  ratios,
  className,
}: HrCostBreakdownCardProps) => {
  const t = useTranslations("overview.hr.costBreakdown");
  const derived = deriveHrCostMetrics(entered, fallbackBePersonnelVnd, headcount, period, ratios);

  const displayItems =
    derived.items !== null
      ? derived.items
      : ORDERED_KEYS.map((key) => ({
          key,
          percent: null as number | null,
          amountVnd: null as number | null,
        }));

  return (
    <SectionCard
      mock={derived.dataStatus !== "actual"}
      titleIcon={Coins}
      title={t("title")}
      className={className}
    >
      <div className="@container">
        <div className="divide-border grid grid-cols-1 divide-y @min-[22rem]:grid-cols-2 @min-[22rem]:divide-x @min-[22rem]:divide-y-0">
          <div className="flex flex-col items-start pb-3 @min-[22rem]:pr-4 @min-[22rem]:pb-0">
            <p className="text-muted-foreground text-xs font-medium">{t("perEmployeePeriod")}</p>
            <p className="text-foreground mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums">
              {derived.costPerEmployeePeriodVnd !== null
                ? formatVndCurrency(derived.costPerEmployeePeriodVnd)
                : "—"}
            </p>
          </div>
          <div className="flex flex-col items-start pt-3 @min-[22rem]:pt-0 @min-[22rem]:pl-4">
            <p className="text-muted-foreground text-xs font-medium">{t("perEmployeeMonthly")}</p>
            <p className="text-foreground mt-1 text-xl leading-tight font-bold tracking-tight tabular-nums">
              {derived.costPerEmployeeMonthlyVnd !== null
                ? formatVndCurrency(derived.costPerEmployeeMonthlyVnd)
                : "—"}
            </p>
          </div>
        </div>
      </div>

      <ul className="border-border mt-4 space-y-2.5 border-t pt-3.5">
        {displayItems.map((item) => (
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
                {item.amountVnd !== null ? (
                  <>
                    {formatVndCurrency(item.amountVnd)}{" "}
                    <span className="text-muted-foreground font-medium">
                      ({formatDecimal(item.percent ?? 0)}%)
                    </span>
                  </>
                ) : (
                  "—"
                )}
              </span>
            </div>
            <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full" aria-hidden>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.min(100, Math.max(0, item.percent ?? 0))}%`,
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
