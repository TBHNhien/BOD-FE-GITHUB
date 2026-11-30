"use client";

import { useTranslations } from "next-intl";
import { DonutChart, SectionCard } from "@/shared/components";
import { formatBillionVnd, formatDecimal } from "@/shared/utils/format.utils";
import type { OperationsExtraData } from "../../types/operations.type";
import { DonutLegend } from "../executive/chart-parts";

/** Dải màu theo ảnh 3-TQ: xanh đậm → xanh → xanh nhạt → vàng → cam (chỉ dùng token, xanh nhạt trộn từ token). */
const OPEX_COLORS = [
  "var(--primary)",
  "var(--chart-1)",
  "color-mix(in oklab, var(--chart-1) 55%, var(--card))",
  "var(--chart-2)",
  "var(--chart-3)",
] as const;

interface OpexStructureCardProps {
  opex: OperationsExtraData["opexStructure"];
}

/** MOCK: cơ cấu chi phí vận hành theo hạng mục chưa có trên BE. Container query: biểu đồ trái – chú giải phải khi card đủ rộng. */
export const OpexStructureCard = ({ opex }: OpexStructureCardProps) => {
  const t = useTranslations("overview.operations.opexStructure");

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")}>
      <div className="@container">
        <div className="flex flex-col items-center gap-6 @sm:flex-row">
          <DonutChart
            ariaLabel={t("title")}
            segments={opex.items.map((item, i) => ({
              label: item.label,
              value: item.valueBillion,
              color: OPEX_COLORS[i % OPEX_COLORS.length],
            }))}
            center={
              <>
                <span className="text-foreground text-2xl font-extrabold tracking-[-0.03em] tabular-nums">
                  {formatBillionVnd(opex.totalBillion)}
                </span>
                <span className="text-muted-foreground text-xs">{t("center")}</span>
              </>
            }
          />
          <DonutLegend
            items={opex.items.map((item, i) => ({
              label: item.label,
              value: `${formatDecimal(item.percent)}% (${formatBillionVnd(item.valueBillion)})`,
              color: OPEX_COLORS[i % OPEX_COLORS.length],
            }))}
          />
        </div>
      </div>
    </SectionCard>
  );
};
