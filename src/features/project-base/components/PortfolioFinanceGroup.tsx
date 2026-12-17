"use client";

import { ChartColumnIncreasing, Coins, Layers, Percent, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import type { ProjectDashboardFinancialGroup } from "../types/project-dashboard.type";
import {
  formatPortfolioMoney,
  formatProjectPercent,
  NO_VALUE,
} from "../utils/project-dashboard.utils";

export const PortfolioFinanceRow = ({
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
 * 4 số Hiệu Quả Tài Chính danh mục lấy nguyên từ `GET /api/projects/dashboard` (`financialOverview`): FE không
 * tính lại tổng hay biên. Thứ tự theo biên bản BOD 16/12: Tổng Giá Trị → Tổng Chi Phí → Tổng Đã Thu → Lợi Nhuận.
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
  const money = (value: number | null) => formatPortfolioMoney(value, group.currency);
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
      <PortfolioFinanceRow
        icon={Layers}
        label={t("contract")}
        value={money(group.totalContractValue)}
      />
      <PortfolioFinanceRow icon={Coins} label={t("cost")} value={money(group.totalCost)} />
      <PortfolioFinanceRow
        icon={ChartColumnIncreasing}
        label={t("revenue")}
        value={money(group.totalRecognizedRevenue)}
      />
      <PortfolioFinanceRow
        icon={Percent}
        label={t("grossProfit")}
        value={profitText}
        note={t("grossProfitNote")}
      />
    </div>
  );
};
