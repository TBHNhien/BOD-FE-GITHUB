"use client";

import { calculateDonutShare } from "@/shared/utils/donut.utils";

import { useState } from "react";
import { Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { AnimatedNumber, DonutChart, DonutLegend, SectionCard } from "@/shared/components";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { cn } from "@/shared/utils/cn";
import { formatNumber } from "@/shared/utils/format.utils";
import type { SaasCustomerStatusDto } from "../types/saas.type";

interface SaasCustomerStatusPanelProps {
  status: SaasCustomerStatusDto | undefined;
  className?: string;
}

/**
 * Tình Trạng Khách Hàng SaaS — biểu đồ tròn (Donut) đồng bộ với 2 biểu đồ cơ cấu trên tầng Tổng Quan
 * (chốt họp BOD 10/12/2026). Chia cột cứng 6:6 để thẳng hàng trên cả mobile lẫn desktop.
 */
export const SaasCustomerStatusPanel = ({ status, className }: SaasCustomerStatusPanelProps) => {
  const t = useTranslations("saas.customerStatus");
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  const active = status?.active ?? 0;
  const newCount = status?.newCustomers ?? 0;
  const renewalCount = status?.renewalDue ?? 0;
  const churnCount = status?.churned ?? 0;

  const rows = [
    {
      key: "active",
      label: t("short.active"),
      value: active,
      rawValue: status?.active,
      color: CHART_PALETTE[0], // xanh lá
    },
    {
      key: "new",
      label: t("short.new"),
      value: newCount,
      rawValue: status?.newCustomers,
      color: CHART_PALETTE[4], // xanh dương
    },
    {
      key: "renewal",
      label: t("short.renewal"),
      value: renewalCount,
      rawValue: status?.renewalDue,
      color: CHART_PALETTE[2], // vàng
    },
    {
      key: "churned",
      label: t("short.churned"),
      value: churnCount,
      rawValue: status?.churned,
      color: CHART_PALETTE[3], // đỏ gạch
    },
  ];

  const hasCompleteValues = rows.every((item) => typeof item.rawValue === "number");
  const sliceTotal = rows.reduce((sum, item) => sum + item.value, 0);

  return (
    <SectionCard title={t("title")} titleIcon={Users} className={cn("h-full", className)}>
      <div className="@container">
        <div className="grid grid-cols-1 items-center justify-items-center gap-4 sm:@min-[18rem]:grid-cols-2 sm:@min-[18rem]:justify-items-stretch sm:@min-[18rem]:gap-4">
          <div className="mx-auto w-36 max-w-40 sm:@min-[18rem]:w-full">
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent={sliceTotal > 0}
              ariaLabel={t("title")}
              hoveredLabel={hoveredLabel}
              onHoverChange={setHoveredLabel}
              segments={rows.map((item) => ({
                label: item.label,
                value: item.value,
                color: item.color,
                tooltipValue: formatNumber(item.value),
              }))}
              center={
                <>
                  <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                    <AnimatedNumber value={active} format={(n) => formatNumber(Math.round(n))} />
                  </span>
                  <span className="text-muted-foreground text-xs">{t("centerLabel")}</span>
                </>
              }
            />
          </div>
          <DonutLegend
            className="w-full grid-cols-[minmax(0,1fr)_auto]"
            hoveredLabel={hoveredLabel}
            onHoverChange={setHoveredLabel}
            items={rows.map((item) => ({
              key: item.key,
              label: item.label,
              color: item.color,
              value: formatNumber(item.value),
              share: hasCompleteValues ? calculateDonutShare(item.rawValue, sliceTotal) : undefined,
            }))}
          />
        </div>
      </div>
    </SectionCard>
  );
};
