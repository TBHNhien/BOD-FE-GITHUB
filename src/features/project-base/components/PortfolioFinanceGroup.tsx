"use client";

import {
  ChartColumnIncreasing,
  Coins,
  Layers,
  Percent,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import type { ProjectDashboardFinancialGroup } from "../types/project-dashboard.type";
import {
  formatProjectMoney,
  formatProjectPercent,
  NO_VALUE,
} from "../utils/project-dashboard.utils";

const FinanceRow = ({
  icon: Icon,
  label,
  value,
  note,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  /** Ghi chú nhỏ dưới số tiền (VD: công thức tính). */
  note?: string;
}) => (
  <div className="bg-muted/60 flex items-center gap-3 rounded-xl px-3 py-2.5">
    <Icon aria-hidden className="text-primary size-4 shrink-0" />
    <div className="min-w-0">
      <p className="text-muted-foreground text-xs leading-snug">{label}</p>
      <p className="text-foreground text-base font-bold tabular-nums">{value}</p>
      {Boolean(note) && <p className="text-muted-foreground text-xs leading-snug">{note}</p>}
    </div>
  </div>
);

/**
 * 4 số P&L danh mục lấy nguyên từ `GET /api/projects/dashboard` (`financialOverview`): FE không tính lại tổng
 * hay biên. Số chưa có hiện "—", số 0 BE trả hiện 0; kèm các cảnh báo độ đầy đủ BE trả về.
 */
export const PortfolioFinanceGroup = ({
  group,
  showCurrency,
}: {
  group: ProjectDashboardFinancialGroup;
  /** Hiện mã tiền tệ làm tiêu đề khi danh mục có nhiều loại tiền. */
  showCurrency: boolean;
}) => {
  const t = useTranslations("projectBase.portfolio.financeCard");
  const money = (value: number | null) => formatProjectMoney(value, group.currency);
  const marginCounted = group.marginProjectCount;
  const marginTotal = group.marginProjectCount + group.missingMarginProjectCount;
  const profitText =
    group.grossProfit === null && group.grossMarginPercent === null
      ? NO_VALUE
      : `${money(group.grossProfit)} (${formatProjectPercent(group.grossMarginPercent)})`;

  return (
    <div
      className={cn(
        "space-y-2.5",
        showCurrency && "border-border border-t pt-3 first:border-t-0 first:pt-0",
      )}
    >
      {showCurrency && (
        <p className="text-foreground text-xs font-bold">
          {t("currencyGroup", { currency: group.currency })}
        </p>
      )}
      <FinanceRow icon={Layers} label={t("contract")} value={money(group.totalContractValue)} />
      <FinanceRow
        icon={ChartColumnIncreasing}
        label={t("revenue")}
        value={money(group.totalRecognizedRevenue)}
      />
      <FinanceRow icon={Coins} label={t("cost")} value={money(group.totalCost)} />
      <FinanceRow
        icon={Percent}
        label={t("grossProfit")}
        value={profitText}
        note={t("grossProfitNote")}
      />

      <div className="text-muted-foreground space-y-1 pt-1 text-xs">
        {group.missingFinancialDataCount > 0 && (
          <p className="flex items-center gap-1.5">
            <TriangleAlert aria-hidden className="text-warning size-3.5 shrink-0" />
            {t("missingFinance", { count: group.missingFinancialDataCount })}
          </p>
        )}
        {group.missingMarginProjectCount > 0 && (
          <p className="flex items-center gap-1.5">
            <TriangleAlert aria-hidden className="text-warning size-3.5 shrink-0" />
            {t("marginCoverage", { counted: marginCounted, total: marginTotal })}
          </p>
        )}
        {(group.legacyFinancePhaseCount ?? 0) > 0 && (
          <p className="flex items-center gap-1.5">
            <TriangleAlert aria-hidden className="text-warning size-3.5 shrink-0" />
            {t("legacyPhases", { count: group.legacyFinancePhaseCount ?? 0 })}
          </p>
        )}
        {group.unassignedPhaseCount > 0 && (
          <p className="flex items-center gap-1.5">
            <TriangleAlert aria-hidden className="text-warning size-3.5 shrink-0" />
            {t("unassignedPhases", { count: group.unassignedPhaseCount })}
          </p>
        )}
      </div>
    </div>
  );
};
