"use client";

import { calculateDonutShare } from "@/shared/utils/donut.utils";

import { Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { AnimatedNumber } from "@/shared/components";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { LegendDonutCard } from "@/features/project-base";
import { formatNumber } from "@/shared/utils/format.utils";
import type { SaasCustomerStatusDto } from "../types/saas.type";

interface SaasCustomerStatusPanelProps {
  status: SaasCustomerStatusDto | undefined;
  className?: string;
}

/**
 * Tình Trạng Khách Hàng SaaS — biểu đồ tròn (Donut) đồng bộ với 2 biểu đồ cơ cấu trên tầng Tổng Quan
 * Dùng cùng LegendDonutCard với 2 thẻ cơ cấu: vòng trên, chú giải chung 2 cột bên dưới.
 */
export const SaasCustomerStatusPanel = ({ status, className }: SaasCustomerStatusPanelProps) => {
  const t = useTranslations("saas.customerStatus");

  const totalActive = status?.totalActive ?? status?.active;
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
    <LegendDonutCard
      title={t("title")}
      titleIcon={Users}
      ariaLabel={t("title")}
      className={className}
      legendLayout="below-split"
      rows={rows.map((item) => ({
        key: item.key,
        label: item.label,
        value: item.value,
        color: item.color,
        text: formatNumber(item.value),
        // BE chưa trả tỷ lệ trạng thái; chỉ tính khi đủ toàn bộ số đếm.
        share: hasCompleteValues ? (calculateDonutShare(item.rawValue, sliceTotal) ?? null) : null,
      }))}
      center={
        <>
          <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
            {totalActive == null ? (
              "—"
            ) : (
              <AnimatedNumber value={totalActive} format={(n) => formatNumber(Math.round(n))} />
            )}
          </span>
          <span className="text-muted-foreground text-xs">{t("centerLabel")}</span>
        </>
      }
    />
  );
};
