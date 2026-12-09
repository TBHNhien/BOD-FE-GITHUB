"use client";

import { Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import type { SaasCustomerStatusDto } from "../types/saas.type";

type StatusTone = "active" | "new" | "renewal" | "churned";

interface StatusBarModel {
  key: StatusTone;
  shortLabel: string;
  legendLabel: string;
  value: number;
  /** Nhãn trên đầu cột (`7` / `+7`). */
  valueLabel: string;
  /** Dòng legend phụ: `100%` / `+100%` / `14,3%`. */
  shareLabel: string;
  barClass: string;
  swatchClass: string;
  barPercent: number;
}

interface SaasCustomerStatusPanelProps {
  status: SaasCustomerStatusDto | undefined;
  customerGrowthPercent?: number | null;
  className?: string;
}

const shareOf = (part: number, whole: number): number => {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 1000) / 10;
};

/**
 * Biểu đồ cột đứng tình trạng KH (mock Designer):
 * `active` · `newCustomers` · `renewalDue` · `churned` từ `portfolio.customerStatus`.
 */
export const SaasCustomerStatusPanel = ({
  status,
  customerGrowthPercent,
  className,
}: SaasCustomerStatusPanelProps) => {
  const t = useTranslations("saas.customerStatus");
  const tAxis = useTranslations("common.chartAxis");

  const active = status?.active ?? 0;
  const newCount = status?.newCustomers ?? 0;
  const renewalCount = status?.renewalDue ?? 0;
  const churnCount = status?.churned ?? 0;
  const base = active > 0 ? active : Math.max(newCount, renewalCount, churnCount, 1);
  const maxValue = Math.max(active, newCount, renewalCount, churnCount, 1);
  const hasGrowth = customerGrowthPercent != null;

  const bars: StatusBarModel[] = [
    {
      key: "active",
      shortLabel: t("short.active"),
      legendLabel: t("active"),
      value: active,
      valueLabel: formatNumber(active),
      shareLabel: `${formatDecimal(shareOf(active, base))}%`,
      barClass: "bg-success",
      swatchClass: "bg-success",
      barPercent: (active / maxValue) * 100,
    },
    {
      key: "new",
      shortLabel: t("short.new"),
      legendLabel: t("new"),
      value: newCount,
      valueLabel: `+${formatNumber(newCount)}`,
      shareLabel: hasGrowth
        ? formatSignedPercent(customerGrowthPercent)
        : `${formatDecimal(shareOf(newCount, base))}%`,
      barClass: "bg-chart-4",
      swatchClass: "bg-chart-4",
      barPercent: (newCount / maxValue) * 100,
    },
    {
      key: "renewal",
      shortLabel: t("short.renewal"),
      legendLabel: t("renewal"),
      value: renewalCount,
      valueLabel: formatNumber(renewalCount),
      shareLabel: `${formatDecimal(shareOf(renewalCount, base))}%`,
      barClass: "bg-warning",
      swatchClass: "bg-warning",
      barPercent: (renewalCount / maxValue) * 100,
    },
    {
      key: "churned",
      shortLabel: t("short.churned"),
      legendLabel: t("churned"),
      value: churnCount,
      valueLabel: formatNumber(churnCount),
      shareLabel: `${formatDecimal(shareOf(churnCount, base))}%`,
      barClass: "bg-destructive",
      swatchClass: "bg-destructive",
      barPercent: (churnCount / maxValue) * 100,
    },
  ];

  return (
    <SectionCard
      title={t("title")}
      titleIcon={Users}
      stretch
      className={cn("h-full", className)}
      headerRight={
        <p className="text-muted-foreground text-xs font-medium tabular-nums">
          {t("totalUsing", { count: formatNumber(active) })}
        </p>
      }
    >
      <div className="flex min-h-0 flex-1 flex-col gap-4">
        <p className="text-muted-foreground text-xs font-medium">{t("chartCaption")}</p>

        <div className="flex min-h-0 flex-1 gap-2">
          <div className="text-muted-foreground flex w-8 shrink-0 flex-col justify-between py-6 text-right text-xs tabular-nums">
            <span aria-hidden>{formatNumber(maxValue)}</span>
            <span className="leading-none">{tAxis("people")}</span>
            <span aria-hidden>0</span>
          </div>

          <div
            role="img"
            aria-label={t("chartCaption")}
            className="flex min-h-[11rem] min-w-0 flex-1 items-end gap-3 sm:gap-4"
          >
            {bars.map((bar) => (
              <div
                key={bar.key}
                className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5"
              >
                <span
                  className={cn(
                    "text-sm leading-none font-bold tabular-nums",
                    bar.key === "new" ? "text-chart-4" : "text-foreground",
                  )}
                >
                  {bar.valueLabel}
                </span>
                <div className="bg-muted/40 flex w-full max-w-16 flex-1 flex-col justify-end overflow-hidden rounded-t-lg sm:max-w-20">
                  <div
                    className={cn("min-h-1 w-full rounded-t-lg", bar.barClass)}
                    style={{
                      height: `${Math.min(100, Math.max(bar.value > 0 ? 8 : 0, bar.barPercent))}%`,
                    }}
                  />
                </div>
                <span className="text-muted-foreground text-center text-xs leading-snug font-medium">
                  {bar.shortLabel}
                </span>
              </div>
            ))}
          </div>
        </div>

        <ul className="flex flex-nowrap items-start justify-between gap-x-3 overflow-x-auto whitespace-nowrap">
          {bars.map((bar) => (
            <li key={bar.key} className="flex min-w-0 shrink-0 items-start gap-1.5">
              <span
                aria-hidden
                className={cn("mt-0.5 size-2.5 shrink-0 rounded-xs", bar.swatchClass)}
              />
              <div className="min-w-0 text-xs leading-snug">
                <p className="text-foreground font-medium">{bar.legendLabel}</p>
                <p className="font-semibold tabular-nums">
                  <span className="text-foreground">
                    {bar.key === "new" ? `+${formatNumber(bar.value)}` : formatNumber(bar.value)}
                  </span>{" "}
                  <span className="text-muted-foreground">({bar.shareLabel})</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </SectionCard>
  );
};
