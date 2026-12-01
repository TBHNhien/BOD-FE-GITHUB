"use client";

import { ChartColumn, Layers, Percent, TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatSignedPercent } from "@/shared/utils/format.utils";
import type { ExecutiveOverviewData } from "../../types/dashboard.type";
import type { ExecutiveExtraData } from "../../types/executive.type";

/**
 * "Tăng trưởng so với cùng kỳ": doanh thu và lợi nhuận THẬT (`revenueGrowthPercent`, `pnlGrowthPercent`);
 * tăng trưởng chi phí và biên lợi nhuận BE chưa trả nên lấy từ mock → cả khối đánh dấu mock.
 */
export const GrowthVsPreviousCard = ({
  finance,
  growth,
  className,
}: {
  finance: ExecutiveOverviewData["financialPerformance"];
  growth: ExecutiveExtraData["growth"];
  className?: string;
}) => {
  const t = useTranslations("overview.executive.growth");

  const rows = [
    {
      key: "revenue",
      icon: Layers,
      label: t("revenue"),
      value: finance.revenueGrowthPercent,
      text: formatSignedPercent(finance.revenueGrowthPercent),
      badIfUp: false,
    },
    {
      key: "cost",
      icon: Layers,
      label: t("cost"),
      value: growth.costPercent,
      text: formatSignedPercent(growth.costPercent),
      badIfUp: true,
    },
    {
      key: "profit",
      icon: ChartColumn,
      label: t("profit"),
      value: finance.pnlGrowthPercent,
      text: formatSignedPercent(finance.pnlGrowthPercent),
      badIfUp: false,
    },
    {
      key: "margin",
      icon: Percent,
      label: t("margin"),
      value: growth.marginPoints,
      text: t("points", {
        value: `${growth.marginPoints >= 0 ? "+" : "−"}${formatDecimal(Math.abs(growth.marginPoints))}`,
      }),
      badIfUp: false,
    },
  ];

  return (
    <SectionCard mock titleIcon={TrendingUp} title={t("title")} className={className}>
      <ul className="space-y-2.5">
        {rows.map((row) => {
          const Icon = row.icon;
          const good = row.badIfUp ? row.value <= 0 : row.value >= 0;
          return (
            <li key={row.key} className="flex items-center gap-3">
              <Icon className="text-warning size-5 shrink-0" />
              <span className="text-foreground flex-1 text-sm font-medium">{row.label}</span>
              <span
                className={cn(
                  "min-w-24 rounded-lg px-3 py-1.5 text-right text-sm font-bold tabular-nums",
                  good ? "bg-success-soft text-success" : "bg-destructive/10 text-destructive",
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
