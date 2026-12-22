"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  ChartColumnIncreasing,
  RefreshCw,
  Target,
  UsersRound,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import {
  formatBillionVnd,
  formatDecimal,
  formatNumber,
  formatSignedPercent,
} from "@/shared/utils/format.utils";
import type { GeneralMockData } from "../../types/general.type";

interface BusinessCustomerPulseCardProps {
  data: GeneralMockData;
  beProjectRevenueVnd?: number;
  className?: string;
}

/** Tái sử dụng dữ liệu khách hàng & hiệu quả từ màn 1.3 (`generalQueries.mock`). */
export const BusinessCustomerPulseCard = ({
  data,
  beProjectRevenueVnd = 0,
  className,
}: BusinessCustomerPulseCardProps) => {
  const t = useTranslations("overview.executive.businessSummary");
  const saasRevenueVnd = data.saasPillar.pnl.revenueVnd ?? data.enteredFinance.saasVnd;
  const totalRevenueVnd =
    beProjectRevenueVnd +
    (data.enteredFinance.projectAdjVnd ?? 0) +
    (saasRevenueVnd ?? 0) +
    (data.enteredFinance.serviceVnd ?? 0) +
    (data.enteredFinance.otherVnd ?? 0);
  const recurringPercent =
    saasRevenueVnd !== null && totalRevenueVnd > 0
      ? Math.round((saasRevenueVnd / totalRevenueVnd) * 1000) / 10
      : data.recurringRevenue.percent;

  const prevSaas = data.enteredFinance.prevSaasMrrSumVnd;
  const prevTotal = data.enteredFinance.prevEnteredTotalVnd;
  const prevRecurringPercent =
    prevSaas !== null && prevTotal !== null && prevTotal > 0 ? (prevSaas / prevTotal) * 100 : null;
  const recurringPoints =
    recurringPercent !== null && prevRecurringPercent !== null
      ? Math.round((recurringPercent - prevRecurringPercent) * 10) / 10
      : null;
  const recurringSign = (recurringPoints ?? 0) >= 0 ? "+" : "−";

  const stats = [
    {
      key: "customers",
      icon: UsersRound,
      iconTone: "text-chart-4",
      label: t("totalCustomers"),
      value: data.customers.value !== null ? formatNumber(data.customers.value) : "—",
      delta: data.customers.deltaPercent,
      deltaText:
        data.customers.deltaPercent !== null
          ? formatSignedPercent(data.customers.deltaPercent)
          : null,
    },
    {
      key: "renewal",
      icon: RefreshCw,
      iconTone: "text-success",
      label: t("renewalRate"),
      value:
        data.efficiency.renewalRatePercent !== null
          ? `${formatDecimal(data.efficiency.renewalRatePercent)}%`
          : "—",
      delta: null,
      deltaText: null,
    },
    {
      key: "recurring",
      icon: ChartColumnIncreasing,
      iconTone: "text-primary",
      label: t("recurringRevenue"),
      value: recurringPercent !== null ? `${formatDecimal(recurringPercent)}%` : "—",
      delta: recurringPoints,
      deltaText:
        recurringPoints !== null
          ? `${recurringSign}${formatDecimal(Math.abs(recurringPoints))} ${t("pointsUnit")}`
          : null,
    },
    {
      key: "conversion",
      icon: Target,
      iconTone: "text-warning",
      label: t("leadConversion"),
      value:
        data.efficiency.leadConversionPercent !== null
          ? `${formatDecimal(data.efficiency.leadConversionPercent)}%`
          : "—",
      delta: null,
      deltaText: null,
    },
  ];

  return (
    <SectionCard mock titleIcon={UsersRound} title={t("customerTitle")} className={className}>
      <div className="@container">
        <div className="divide-border grid grid-cols-1 divide-y @min-[20rem]:grid-cols-2 @min-[20rem]:divide-y-0">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            const isRightCol = idx % 2 === 1;
            const isBottomRow = idx >= 2;
            const hasDelta = item.delta !== null && Boolean(item.deltaText);
            const isGood = (item.delta ?? 0) >= 0;
            const TrendIcon = isGood ? ArrowUpRight : ArrowDownRight;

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
                {hasDelta && (
                  <p
                    className={cn(
                      "mt-1 inline-flex items-center gap-0.5 text-xs font-bold tabular-nums",
                      isGood ? "text-success" : "text-destructive",
                    )}
                  >
                    <TrendIcon aria-hidden className="size-3.5 shrink-0" />
                    {item.deltaText}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="border-border mt-4 flex items-center justify-between gap-2 border-t pt-3 text-xs">
        <span className="text-muted-foreground">{t("avgRevenue")}</span>
        <span className="text-foreground font-semibold tabular-nums">
          {data.efficiency.avgRevenuePerCustomerMillion !== null
            ? formatBillionVnd(data.efficiency.avgRevenuePerCustomerMillion / 1000)
            : "—"}
        </span>
      </div>
    </SectionCard>
  );
};
