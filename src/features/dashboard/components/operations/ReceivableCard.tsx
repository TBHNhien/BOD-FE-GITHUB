"use client";

import { useTranslations } from "next-intl";
import { DonutChart, SectionCard } from "@/shared/components";
import { formatBillionVnd, formatDecimal } from "@/shared/utils/format.utils";
import type { OperationsExtraData } from "../../types/operations.type";
import { DonutLegend } from "../executive/chart-parts";

const TONE_COLOR = {
  success: "var(--chart-1)",
  warning: "var(--chart-2)",
  brand: "var(--chart-3)",
  danger: "var(--destructive)",
} as const;

interface ReceivableCardProps {
  receivable: OperationsExtraData["receivable"];
  aging: OperationsExtraData["receivableAging"];
}

/** MOCK: công nợ phải thu & tuổi nợ chưa có trên BE. Container query: biểu đồ trái – chú giải phải khi card đủ rộng. */
export const ReceivableCard = ({ receivable, aging }: ReceivableCardProps) => {
  const t = useTranslations("overview.operations.receivable");

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")}>
      <div className="@container">
        <div className="flex flex-col items-center gap-6 @sm:flex-row">
          <DonutChart
            ariaLabel={t("title")}
            segments={aging.map((bucket) => ({
              label: bucket.label,
              value: bucket.valueBillion,
              color: TONE_COLOR[bucket.tone],
            }))}
            center={
              <>
                <span className="text-foreground text-2xl font-extrabold tracking-[-0.03em] tabular-nums">
                  {formatBillionVnd(receivable.totalBillion)}
                </span>
                <span className="text-muted-foreground text-xs">{t("center")}</span>
              </>
            }
          />
          <DonutLegend
            items={aging.map((bucket) => ({
              label: bucket.label,
              value: `${formatBillionVnd(bucket.valueBillion)} (${formatDecimal(bucket.percent)}%)`,
              color: TONE_COLOR[bucket.tone],
            }))}
          />
        </div>
      </div>
    </SectionCard>
  );
};
