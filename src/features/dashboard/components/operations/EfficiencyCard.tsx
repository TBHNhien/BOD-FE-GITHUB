"use client";

import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import type { OperationsExtraData } from "../../types/operations.type";

interface EfficiencyCardProps {
  items: OperationsExtraData["efficiency"];
}

/** MOCK: chỉ số hiệu suất vận hành (utilization, hoàn thành dự án, năng suất) chưa có trên BE. */
export const EfficiencyCard = ({ items }: EfficiencyCardProps) => {
  const t = useTranslations("overview.operations.efficiency");

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")}>
      <dl className="border-border divide-border/70 grid grid-cols-1 divide-y sm:grid-cols-2 sm:divide-y-0">
        {items.map((item, index) => {
          const isCostRatio = item.key === "costToRevenue";
          const isGood = isCostRatio ? item.deltaPercent <= 0 : item.deltaPercent >= 0;
          const valueText =
            item.unit === "percent"
              ? `${formatDecimal(item.value)}%`
              : `${formatNumber(item.value)} ${t("millionUnit")}`;

          return (
            <div
              key={item.key}
              className={cn(
                "py-3 sm:px-4",
                index % 2 === 0 && "sm:pl-0",
                index >= 2 && "sm:border-border sm:border-t",
                index % 2 === 1 && "sm:border-border sm:border-l",
              )}
            >
              <dt className="text-muted-foreground text-xs font-medium">
                {t(`items.${item.key}`)}
              </dt>
              <dd className="text-foreground mt-0.5 text-xl font-semibold tracking-tight tabular-nums">
                {valueText}
              </dd>
              <p
                className={cn(
                  "text-xs font-semibold tabular-nums",
                  isGood ? "text-success" : "text-destructive",
                )}
              >
                {formatSignedPercent(item.deltaPercent)}
              </p>
            </div>
          );
        })}
      </dl>
    </SectionCard>
  );
};
