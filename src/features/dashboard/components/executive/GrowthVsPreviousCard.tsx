"use client";

import { ChartColumn, Layers, Percent, TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatSignedPercent } from "@/shared/utils/format.utils";
import type { ExecutiveExtraData } from "../../types/executive.type";
import type { ExecutiveEffectiveFinance } from "../../utils/profitability.utils";

/**
 * "Tăng trưởng so với cùng kỳ": doanh thu và lợi nhuận theo số hợp nhất;
 * tăng trưởng chi phí và biên lợi nhuận BE chưa trả nên lấy từ mock → khối đánh dấu mock.
 */
export const GrowthVsPreviousCard = ({
  effectiveFinance,
  growth,
  className,
}: {
  effectiveFinance: ExecutiveEffectiveFinance;
  growth: ExecutiveExtraData["growth"];
  className?: string;
}) => {
  const t = useTranslations("overview.executive.growth");

  const marginPoints = growth.marginPoints;
  const rows = [
    {
      key: "revenue",
      icon: Layers,
      label: t("revenue"),
      value: effectiveFinance.revenueGrowthPercent,
      text:
        effectiveFinance.revenueGrowthPercent !== null
          ? formatSignedPercent(effectiveFinance.revenueGrowthPercent)
          : "—",
      badIfUp: false,
    },
    {
      key: "cost",
      icon: Layers,
      label: t("cost"),
      value: growth.costPercent,
      text: growth.costPercent !== null ? formatSignedPercent(growth.costPercent) : "—",
      badIfUp: true,
    },
    {
      key: "profit",
      icon: ChartColumn,
      label: t("profit"),
      value: effectiveFinance.profitGrowthPercent,
      text:
        effectiveFinance.profitGrowthPercent !== null
          ? formatSignedPercent(effectiveFinance.profitGrowthPercent)
          : "—",
      badIfUp: false,
    },
    {
      key: "margin",
      icon: Percent,
      label: t("margin"),
      value: marginPoints,
      text:
        marginPoints !== null
          ? t("points", {
              value: `${marginPoints >= 0 ? "+" : "−"}${formatDecimal(Math.abs(marginPoints))}`,
            })
          : "—",
      badIfUp: false,
    },
  ];

  return (
    <SectionCard mock titleIcon={TrendingUp} title={t("title")} className={className}>
      <ul className="space-y-2.5">
        {rows.map((row) => {
          const Icon = row.icon;
          let pillClass = "bg-muted text-muted-foreground";
          if (row.value !== null) {
            const good = row.badIfUp ? row.value <= 0 : row.value >= 0;
            pillClass = good
              ? "bg-success-soft text-success"
              : "bg-destructive/10 text-destructive";
          }
          return (
            <li key={row.key} className="flex items-center gap-3">
              <Icon className="text-warning size-5 shrink-0" />
              <span className="text-foreground flex-1 text-sm font-medium">{row.label}</span>
              <span
                className={cn(
                  "min-w-24 rounded-lg px-3 py-1.5 text-right text-sm font-bold tabular-nums",
                  pillClass,
                )}
              >
                {row.text}
              </span>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
};
