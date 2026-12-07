"use client";

import { ChartColumnIncreasing, Coins, Layers, Percent, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { formatDecimal, formatVndCurrency } from "@/shared/utils/format.utils";

const NO_VALUE = "—";

const FinanceRow = ({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) => (
  <div className="bg-muted/60 flex items-center gap-3 rounded-xl px-3 py-2.5">
    <Icon aria-hidden className="text-primary size-4 shrink-0" />
    <div className="min-w-0">
      <p className="text-muted-foreground text-xs leading-snug">{label}</p>
      <p className="text-foreground text-base font-bold tabular-nums">{value}</p>
    </div>
  </div>
);

interface GovDxFinanceSummaryProps {
  contractValue: number;
  revenue: number;
  cost: number;
}

/** 4 dòng P&L danh mục CDSO — pattern giống PortfolioFinanceGroup, không import project-base. */
export const GovDxFinanceSummary = ({ contractValue, revenue, cost }: GovDxFinanceSummaryProps) => {
  const t = useTranslations("govDx.financeCard");
  const grossProfit = revenue - cost;
  const marginPercent = revenue > 0 ? (grossProfit / revenue) * 100 : null;
  const profitText =
    marginPercent === null
      ? formatVndCurrency(grossProfit)
      : `${formatVndCurrency(grossProfit)} (${formatDecimal(marginPercent)}%)`;

  return (
    <div className="space-y-2.5">
      <FinanceRow icon={Layers} label={t("contract")} value={formatVndCurrency(contractValue)} />
      <FinanceRow
        icon={ChartColumnIncreasing}
        label={t("revenue")}
        value={formatVndCurrency(revenue)}
      />
      <FinanceRow icon={Coins} label={t("cost")} value={formatVndCurrency(cost)} />
      <FinanceRow
        icon={Percent}
        label={t("grossProfit")}
        value={Number.isFinite(grossProfit) ? profitText : NO_VALUE}
      />
    </div>
  );
};
