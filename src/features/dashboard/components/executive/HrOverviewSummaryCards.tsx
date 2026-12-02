"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  RefreshCw,
  UserMinus,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { ProgressBar, SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import {
  formatBillionVnd,
  formatDecimal,
  formatNumber,
  formatSignedPercent,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import type { HrDashboardData, HrKpi, HrKpiKey } from "../../types/hr.type";

const findHrKpi = (kpis: HrDashboardData["kpis"], key: HrKpiKey): HrKpi | undefined =>
  kpis.find((item) => item.key === key);

const signedDecimal = (value: number): string =>
  `${value >= 0 ? "+" : "−"}${formatDecimal(Math.abs(value))}`;

interface HrOverviewCardProps {
  data: HrDashboardData;
  className?: string;
}

/** MOCK: tái sử dụng dữ liệu màn 1.4 (`hrQueries.detail`) cho nhóm phụ "2 · Nhân sự" trên màn 1.1. */
export const HrOverviewCard = ({ data, className }: HrOverviewCardProps) => {
  const t = useTranslations("overview.executive.hrSummary");

  const headcount = findHrKpi(data.kpis, "headcount");
  const hires = findHrKpi(data.kpis, "hires");
  const leavers = findHrKpi(data.kpis, "leavers");
  const attrition = findHrKpi(data.kpis, "attritionRate");
  const coreStaff = findHrKpi(data.kpis, "coreStaff");
  const productivity = findHrKpi(data.kpis, "productivity");

  const stats = [
    {
      key: "headcount",
      icon: Users,
      iconTone: "text-chart-4",
      label: t("headcount"),
      value: formatNumber(headcount?.value ?? 0),
      delta: headcount?.delta ?? 0,
      deltaText: formatSignedPercent(headcount?.delta ?? 0),
      lowerIsBetter: false,
    },
    {
      key: "hires",
      icon: UserPlus,
      iconTone: "text-success",
      label: t("hires"),
      value: formatNumber(hires?.value ?? 0),
      delta: hires?.delta ?? 0,
      deltaText: formatSignedPercent(hires?.delta ?? 0),
      lowerIsBetter: false,
    },
    {
      key: "leavers",
      icon: UserMinus,
      iconTone: "text-warning",
      label: t("leavers"),
      value: formatNumber(leavers?.value ?? 0),
      delta: leavers?.delta ?? 0,
      deltaText: formatSignedPercent(leavers?.delta ?? 0),
      lowerIsBetter: true,
    },
    {
      key: "attritionRate",
      icon: RefreshCw,
      iconTone: "text-primary",
      label: t("attritionRate"),
      value: `${formatDecimal(attrition?.value ?? 0)}%`,
      delta: attrition?.delta ?? 0,
      deltaText: `${signedDecimal(attrition?.delta ?? 0)} ${t("pointsUnit")}`,
      lowerIsBetter: true,
    },
  ];

  return (
    <SectionCard mock titleIcon={Users} title={t("headcountTitle")} className={className}>
      <div className="@container">
        <div className="divide-border grid grid-cols-1 divide-y @min-[20rem]:grid-cols-2 @min-[20rem]:divide-y-0">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            const isGood = item.lowerIsBetter ? item.delta <= 0 : item.delta >= 0;
            const TrendIcon = item.delta >= 0 ? ArrowUpRight : ArrowDownRight;
            const isRightCol = idx % 2 === 1;
            const isBottomRow = idx >= 2;
            return (
              <div
                key={item.key}
                className={cn(
                  "flex flex-col items-start py-3 first:pt-0 last:pb-0",
                  "@min-[20rem]:py-2.5",
                  isRightCol &&
                    "@min-[20rem]:border-border @min-[20rem]:border-l @min-[20rem]:pl-4",
                  !isRightCol && "@min-[20rem]:pr-4",
                  isBottomRow &&
                    "@min-[20rem]:border-border @min-[20rem]:border-t @min-[20rem]:pt-3",
                  !isBottomRow && "@min-[20rem]:pt-0",
                )}
              >
                <div className="flex w-full items-center gap-1.5">
                  <Icon aria-hidden className={cn("size-4 shrink-0", item.iconTone)} />
                  <span className="text-muted-foreground text-xs font-medium">{item.label}</span>
                </div>
                <p className="text-foreground mt-1.5 text-2xl leading-tight font-bold tracking-[-0.025em] tabular-nums">
                  {item.value}
                </p>
                <p
                  className={cn(
                    "mt-1 inline-flex items-center gap-0.5 text-xs font-bold tabular-nums",
                    isGood ? "text-success" : "text-destructive",
                  )}
                >
                  <TrendIcon aria-hidden className="size-3.5 shrink-0" />
                  {item.deltaText}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="border-border mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs">
        <span className="text-muted-foreground">
          {t("coreStaff")}:{" "}
          <span className="text-foreground font-semibold tabular-nums">
            {`${formatDecimal(coreStaff?.value ?? 0)}%`}
          </span>
        </span>
        <span className="text-muted-foreground">
          {t("productivity")}:{" "}
          <span className="text-foreground font-semibold tabular-nums">
            {formatVndCurrency(productivity?.value ?? 0)}
          </span>
        </span>
      </div>
    </SectionCard>
  );
};

interface HrCostSummaryCardProps {
  /** Số tiền chi phí nhân sự thật (VND) từ CompanyExpense `PERSONNEL`, nếu BE có dữ liệu. */
  realAmountVnd?: number;
  realSharePercent?: number;
  /** Tổng doanh thu thật (VND) để tính tỷ trọng trên doanh thu khi có dữ liệu thật. */
  realRevenueVnd?: number;
  /** Dữ liệu mẫu fallback từ `extra.costStructure` mục `people`. */
  fallbackBillion: number;
  fallbackSharePercent: number;
  fallbackRevenueBillion: number;
  className?: string;
}

const computeRatioPercent = (numerator: number, denominator: number): number =>
  denominator > 0 ? (numerator / denominator) * 100 : 0;

/** Chi phí nhân sự: THẬT khi có khoản `PERSONNEL` từ `companyExpenseQueries.summary`, ngược lại dùng MOCK. */
export const HrCostSummaryCard = ({
  realAmountVnd,
  realSharePercent,
  realRevenueVnd,
  fallbackBillion,
  fallbackSharePercent,
  fallbackRevenueBillion,
  className,
}: HrCostSummaryCardProps) => {
  const t = useTranslations("overview.executive.hrSummary");
  const isReal = realAmountVnd !== undefined && realSharePercent !== undefined;

  const displayAmount = isReal
    ? formatVndCurrency(realAmountVnd)
    : formatBillionVnd(fallbackBillion);
  const sharePercent = isReal ? realSharePercent : fallbackSharePercent;
  const revenueSharePercent = isReal
    ? computeRatioPercent(realAmountVnd, realRevenueVnd ?? 0)
    : computeRatioPercent(fallbackBillion, fallbackRevenueBillion);

  return (
    <SectionCard mock={!isReal} titleIcon={Wallet} title={t("costTitle")} className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-muted-foreground text-xs font-medium">{t("personnelCost")}</p>
          <p className="text-foreground mt-1 text-2xl leading-tight font-bold tracking-[-0.025em] tabular-nums">
            {displayAmount}
          </p>
        </div>
        <span className="text-foreground text-xs font-semibold tabular-nums">
          {t("shareOfTotalCost", { value: formatDecimal(sharePercent) })}
        </span>
      </div>

      <div className="mt-3">
        <ProgressBar value={sharePercent} tone="brand" ariaLabel={t("progressAria")} />
      </div>

      <div className="border-border mt-4 flex items-center justify-between gap-2 border-t pt-3 text-xs">
        <span className="text-muted-foreground">{t("shareOfRevenue")}</span>
        <span className="text-foreground font-semibold tabular-nums">
          {`${formatDecimal(revenueSharePercent)}%`}
        </span>
      </div>
    </SectionCard>
  );
};
