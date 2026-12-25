"use client";

import { calculateDonutShare } from "@/shared/utils/donut.utils";

import { useState } from "react";
import { CHART_OTHER_COLOR, CHART_PALETTE } from "@/shared/config/chart-palette";
import { BriefcaseBusiness, Scale } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AnimatedNumber,
  DonutChart,
  DonutLegend,
  SectionCard,
  type DonutLegendItem,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatBillionValue, formatVndCurrency } from "@/shared/utils/format.utils";
import { calculatePnlBreakdown } from "../../utils/pnl-donut.utils";

export interface PnlOverviewFigures {
  revenueBillion: number;
  /** Tổng chi phí doanh nghiệp trong kỳ. */
  costBillion: number;
  /** Thuế cả kỳ do BE tính; bỏ trống thì FE tự tính 20% phần lãi. */
  taxBillion?: number;
  /** Tổng giá trị mọi Opty đang mở; chỉ để tham khảo, không phải lát của vòng. */
  opportunityBillion: number;
}

const BILLION = 1_000_000_000;

const formatSignedBillion = (value: number) =>
  `${value > 0 ? "+" : ""}${formatBillionValue(value)}`;

/** Ô màu cho dòng chú giải không có lát trên vòng (dòng có `color` sẽ bị coi là lát). */
const swatch = (color: string) => (
  <span className="size-2.5 rounded-xs" style={{ backgroundColor: color }} />
);

/**
 * Hiệu Quả Tài Chính (BOD 25/12/2026): tâm vòng luôn là Lợi nhuận sau thuế (+ xanh / − đỏ).
 * Lãi: 100% = Doanh thu (Lãi + Thuế + Chi phí). Lỗ: 100% = Doanh thu + Chi phí.
 */
export const ExecutivePnlDonutCard = ({
  figures,
  className,
}: {
  figures: PnlOverviewFigures;
  className?: string;
}) => {
  const t = useTranslations("overview.executive.pnlOverview");
  // Chú giải không kèm chữ "tỷ" (đơn vị đã ở tiêu đề nhóm, BOD 17/12); riêng tâm vòng ghi "tỷ VNĐ" theo mẫu 25/12.
  const title = t("title");
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const { revenueBillion, costBillion, taxBillion, opportunityBillion } = figures;
  const { tax, profitAfterTax, isLoss, shareBase } = calculatePnlBreakdown(
    revenueBillion,
    costBillion,
    taxBillion,
  );

  const revenue = { label: t("revenue"), value: revenueBillion, color: CHART_PALETTE[0] };
  const cost = { label: t("cost"), value: costBillion, color: CHART_PALETTE[1] };
  const taxItem = { label: isLoss ? t("taxNone") : t("tax"), value: tax, color: CHART_OTHER_COLOR };
  const profit = {
    label: t("profitAfterTax"),
    value: profitAfterTax,
    color: isLoss ? "var(--destructive)" : "var(--success)",
  };
  const slices = isLoss ? [revenue, cost] : [profit, taxItem, cost];
  const marker = (item: (typeof slices)[number]) =>
    slices.includes(item) ? { color: item.color } : { icon: swatch(item.color) };
  const profitClassName = cn(profitAfterTax > 0 && "text-success", isLoss && "text-destructive");

  const amountLegendItems: DonutLegendItem[] = [
    {
      key: "revenue",
      label: revenue.label,
      ...marker(revenue),
      value: formatBillionValue(revenue.value),
      share: calculateDonutShare(revenue.value, shareBase),
    },
    {
      key: "cost",
      label: cost.label,
      ...marker(cost),
      value: formatBillionValue(cost.value),
      share: calculateDonutShare(cost.value, shareBase),
    },
    {
      key: "tax",
      label: taxItem.label,
      ...marker(taxItem),
      value: formatBillionValue(taxItem.value),
      share: isLoss ? t("noTax") : calculateDonutShare(taxItem.value, shareBase),
    },
  ];

  const resultLegendItems: DonutLegendItem[] = [
    {
      key: "eat",
      label: profit.label,
      ...marker(profit),
      value: <span className={profitClassName}>{formatSignedBillion(profit.value)}</span>,
      share: isLoss ? t("loss") : calculateDonutShare(profit.value, shareBase),
    },
    {
      key: "opportunity",
      label: t("opportunity"),
      icon: <BriefcaseBusiness aria-hidden className="text-primary size-3" />,
      value: formatBillionValue(opportunityBillion),
    },
  ];

  return (
    <SectionCard titleIcon={Scale} title={title} className={cn("h-full", className)}>
      <div className="@container">
        <div className="grid grid-cols-1 items-center justify-items-center gap-4">
          <div className="mx-auto w-40 shrink-0">
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent={shareBase > 0}
              ariaLabel={title}
              hoveredLabel={hoveredLabel}
              onHoverChange={setHoveredLabel}
              segments={slices.map((item) => ({
                label: item.label,
                value: item.value,
                color: item.color,
                tooltipValue: formatVndCurrency(item.value * BILLION),
              }))}
              center={
                <>
                  <span
                    className={cn(
                      "text-foreground text-lg font-extrabold tracking-tight tabular-nums",
                      profitClassName,
                    )}
                  >
                    <AnimatedNumber value={profitAfterTax} format={formatSignedBillion} />
                  </span>
                  <span className="text-muted-foreground text-[clamp(0.625rem,7.2cqw,0.75rem)] leading-tight">
                    {isLoss ? t("netLoss") : t("netProfit")}
                  </span>
                  <span className="text-foreground font-semibold">{t("unit")}</span>
                </>
              }
            />
          </div>
          <div className="border-border w-full border-t pt-3">
            <DonutLegend
              hoveredLabel={hoveredLabel}
              onHoverChange={setHoveredLabel}
              columnGroups={[amountLegendItems, resultLegendItems]}
            />
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
