"use client";

import { ChartColumnIncreasing, Coins, Layers, RefreshCw, Target } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { formatBillionVnd, formatDecimal, formatSignedPercent } from "@/shared/utils/format.utils";
import type { ExecutiveOverviewData } from "../../types/dashboard.type";
import type { GeneralMockData } from "../../types/general.type";

/** "Hiệu quả kinh doanh": tăng trưởng doanh thu THẬT (`revenueGrowthPercent`), các chỉ số còn lại MẪU → khối đánh dấu mock. */
export const GeneralEfficiencyCard = ({
  finance,
  efficiency,
  className,
}: {
  finance: ExecutiveOverviewData["financialPerformance"];
  efficiency: GeneralMockData["efficiency"];
  className?: string;
}) => {
  const t = useTranslations("overview.general.efficiency");

  const rows = [
    {
      key: "revenue",
      icon: ChartColumnIncreasing,
      value:
        finance.revenueGrowthPercent !== 0
          ? formatSignedPercent(finance.revenueGrowthPercent)
          : "—",
    },
    {
      key: "customers",
      icon: Coins,
      value:
        efficiency.customerGrowthPercent !== null
          ? formatSignedPercent(efficiency.customerGrowthPercent)
          : "—",
    },
    {
      key: "renewal",
      icon: RefreshCw,
      value:
        efficiency.renewalRatePercent !== null
          ? `${formatDecimal(efficiency.renewalRatePercent)}%`
          : "—",
    },
    {
      key: "conversion",
      icon: Target,
      value:
        efficiency.leadConversionPercent !== null
          ? `${formatDecimal(efficiency.leadConversionPercent)}%`
          : "—",
    },
    {
      key: "avg",
      icon: Layers,
      value:
        efficiency.avgRevenuePerCustomerMillion !== null
          ? formatBillionVnd(efficiency.avgRevenuePerCustomerMillion / 1000)
          : "—",
    },
  ] as const;

  return (
    <SectionCard mock titleIcon={ChartColumnIncreasing} title={t("title")} className={className}>
      <ul className="divide-border divide-y">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <li key={row.key} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <Icon className="text-success size-5 shrink-0" />
              <span className="text-foreground min-w-0 flex-1 text-sm">{t(row.key)}</span>
              <span className="text-success text-base font-bold tabular-nums">{row.value}</span>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
};
