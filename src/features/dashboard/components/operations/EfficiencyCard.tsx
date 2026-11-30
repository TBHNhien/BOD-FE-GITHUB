"use client";

import { Crown, Layers, Settings, Timer } from "lucide-react";
import { useTranslations } from "next-intl";
import { KpiTile, TitlePill } from "@/shared/components";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import type { OperationsExtraData } from "../../types/operations.type";

const ICON_MAP = {
  resourceUtilization: Settings,
  projectCompletion: Timer,
  costToRevenue: Layers,
  productivity: Crown,
} as const;

interface EfficiencyCardProps {
  items: OperationsExtraData["efficiency"];
}

/**
 * MOCK: chỉ số hiệu suất vận hành (utilization, hoàn thành dự án, năng suất) chưa có trên BE.
 * Wrapper không viền (Item-First), mỗi chỉ số là một ô KPI dạng item card mẫu.
 */
export const EfficiencyCard = ({ items }: EfficiencyCardProps) => {
  const t = useTranslations("overview.operations.efficiency");

  return (
    <section className="lg:pt-6">
      <TitlePill>{t("title")}</TitlePill>
      <p className="text-muted-foreground mt-1.5 text-xs">{t("subtitle")}</p>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = ICON_MAP[item.key];
          const valueText =
            item.unit === "percent"
              ? `${formatDecimal(item.value)}%`
              : `${formatNumber(item.value)} ${t("millionUnit")}`;

          return (
            <KpiTile
              key={item.key}
              mock
              label={t(`items.${item.key}`)}
              value={valueText}
              icon={<Icon className="size-5" />}
              delta={formatSignedPercent(item.deltaPercent)}
              deltaValue={item.deltaPercent}
              invertDelta={item.key === "costToRevenue"}
            />
          );
        })}
      </div>
    </section>
  );
};
