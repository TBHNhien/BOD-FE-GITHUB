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
  formatDecimal,
  formatNumber,
  formatSignedPercent,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import type { BlockDataStatus } from "../../types/dashboard.type";
import type { HrDashboardData, HrKpi, HrKpiKey } from "../../types/hr.type";

const findHrKpi = (kpis: HrDashboardData["kpis"], key: HrKpiKey): HrKpi | undefined =>
  kpis.find((item) => item.key === key);

const signedDecimal = (value: number): string =>
  `${value >= 0 ? "+" : "−"}${formatDecimal(Math.abs(value))}`;

interface HrOverviewCardProps {
  data: HrDashboardData;
  /** Doanh thu kỳ (VND) để tính hiệu suất = doanh thu / quân số. */
  revenueVnd: number;
  className?: string;
}

/** Tái sử dụng dữ liệu màn 1.2 (`hrQueries.detail`, số thật từ BE) cho nhóm phụ "2 · Nhân sự" trên màn 1.1. */
export const HrOverviewCard = ({ data, revenueVnd, className }: HrOverviewCardProps) => {
  const t = useTranslations("overview.executive.hrSummary");

  const headcount = findHrKpi(data.kpis, "headcount");
  const hires = findHrKpi(data.kpis, "hires");
  const leavers = findHrKpi(data.kpis, "leavers");
  const attrition = findHrKpi(data.kpis, "attritionRate");
  const productivityVnd =
    headcount?.value && headcount.value > 0 && revenueVnd > 0
      ? Math.round(revenueVnd / headcount.value)
      : null;

  const stats = [
    {
      key: "headcount",
      icon: Users,
      iconTone: "text-chart-4",
      label: t("headcount"),
      value: formatNumber(headcount?.value ?? 0),
      delta: headcount?.delta ?? null,
      deltaText: headcount?.delta == null ? "—" : formatSignedPercent(headcount.delta),
      lowerIsBetter: false,
    },
    {
      key: "hires",
      icon: UserPlus,
      iconTone: "text-success",
      label: t("hires"),
      value: formatNumber(hires?.value ?? 0),
      delta: hires?.delta ?? null,
      deltaText: hires?.delta == null ? "—" : formatSignedPercent(hires.delta),
      lowerIsBetter: false,
    },
    {
      key: "leavers",
      icon: UserMinus,
      iconTone: "text-warning",
      label: t("leavers"),
      value: formatNumber(leavers?.value ?? 0),
      delta: leavers?.delta ?? null,
      deltaText: leavers?.delta == null ? "—" : formatSignedPercent(leavers.delta),
      lowerIsBetter: true,
    },
    {
      key: "attritionRate",
      icon: RefreshCw,
      iconTone: "text-primary",
      label: t("attritionRate"),
      value: `${formatDecimal(attrition?.value ?? 0)}%`,
      delta: attrition?.delta ?? null,
      deltaText:
        attrition?.delta == null ? "—" : `${signedDecimal(attrition.delta)} ${t("pointsUnit")}`,
      lowerIsBetter: true,
    },
  ];

  return (
    <SectionCard titleIcon={Users} title={t("headcountTitle")} className={className}>
      <div className="@container">
        <div className="divide-border grid grid-cols-1 divide-y @min-[20rem]:grid-cols-2 @min-[20rem]:divide-y-0">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            const isGood =
              item.delta === null || (item.lowerIsBetter ? item.delta <= 0 : item.delta >= 0);
            const TrendIcon = item.delta !== null && item.delta < 0 ? ArrowDownRight : ArrowUpRight;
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
          {t("productivity")}:{" "}
          <span className="text-foreground font-semibold tabular-nums">
            {productivityVnd !== null ? formatVndCurrency(productivityVnd) : "—"}
          </span>
        </span>
      </div>
    </SectionCard>
  );
};

interface HrCostSummaryCardProps {
  /** Tổng chi phí nhân sự kỳ (VND) theo thứ tự ưu tiên: `hr.personnelCost` → `CompanyExpense(PERSONNEL)`; null = chưa nhập. */
  amountVnd: number | null;
  /** % trên tổng chi phí doanh nghiệp kỳ; null nếu không có mẫu số. */
  shareOfTotalCostPercent: number | null;
  /** % trên tổng doanh thu kỳ; null nếu không có mẫu số. */
  shareOfRevenuePercent: number | null;
  dataStatus: BlockDataStatus;
  className?: string;
}

/** Chi phí nhân sự: ưu tiên tổng `hr.personnelCost` đã nhập trong kỳ, kế đến `CompanyExpense(PERSONNEL)`. */
export const HrCostSummaryCard = ({
  amountVnd,
  shareOfTotalCostPercent,
  shareOfRevenuePercent,
  dataStatus,
  className,
}: HrCostSummaryCardProps) => {
  const t = useTranslations("overview.executive.hrSummary");

  return (
    <SectionCard
      mock={dataStatus !== "actual"}
      titleIcon={Wallet}
      title={t("costTitle")}
      className={className}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-muted-foreground text-xs font-medium">{t("personnelCost")}</p>
          <p className="text-foreground mt-1 text-2xl leading-tight font-bold tracking-[-0.025em] tabular-nums">
            {amountVnd !== null ? formatVndCurrency(amountVnd) : "—"}
          </p>
        </div>
        <span className="text-foreground text-xs font-semibold tabular-nums">
          {shareOfTotalCostPercent !== null
            ? t("shareOfTotalCost", { value: formatDecimal(shareOfTotalCostPercent) })
            : "—"}
        </span>
      </div>

      <div className="mt-3">
        <ProgressBar
          value={Math.min(100, Math.max(0, shareOfTotalCostPercent ?? 0))}
          tone="brand"
          ariaLabel={t("progressAria")}
        />
      </div>

      <div className="border-border mt-4 flex items-center justify-between gap-2 border-t pt-3 text-xs">
        <span className="text-muted-foreground">{t("shareOfRevenue")}</span>
        <span className="text-foreground font-semibold tabular-nums">
          {shareOfRevenuePercent !== null ? `${formatDecimal(shareOfRevenuePercent)}%` : "—"}
        </span>
      </div>
    </SectionCard>
  );
};
