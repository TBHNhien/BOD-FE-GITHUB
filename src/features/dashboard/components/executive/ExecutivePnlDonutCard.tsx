"use client";

import { calculateDonutShare } from "@/shared/utils/donut.utils";

import { useState } from "react";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { BriefcaseBusiness, CircleDollarSign, Scale } from "lucide-react";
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

export interface PnlOverviewFigures {
  revenueBillion: number;
  /** Tổng chi phí doanh nghiệp trong kỳ. */
  costBillion: number;
  taxBillion: number;
  /** LN sau thuế = Doanh thu − Chi phí − Thuế; âm khi lỗ. */
  profitAfterTaxBillion: number;
  /** Tổng cơ hội nhập tay của kỳ (không phải lát của vòng P&L); `null` = cả kỳ chưa nhập. */
  opportunityBillion: number | null;
  mock: boolean;
}

const BILLION = 1_000_000_000;

/**
 * P&L (lời lỗ) — một vòng duy nhất theo chỉ đạo BOD: tâm vòng = Doanh thu,
 * ba lát Chi phí + Thuế + LN sau thuế = 100% Doanh thu.
 * Bố cục giống `StructureDonutCard` để ba thẻ cùng hàng đều nhau.
 */
export const ExecutivePnlDonutCard = ({
  figures,
  className,
}: {
  figures: PnlOverviewFigures;
  className?: string;
}) => {
  const t = useTranslations("overview.executive.pnlOverview");
  // Đơn vị ghi một lần ở tiêu đề nhóm "Tài Chính (đơn vị: tỷ VNĐ)" nên số trong thẻ không kèm chữ "tỷ" (BOD 17/12).
  const title = t("title");
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const {
    revenueBillion,
    costBillion,
    taxBillion,
    profitAfterTaxBillion,
    opportunityBillion,
    mock,
  } = figures;

  const hasData = revenueBillion > 0 || costBillion > 0;

  const items = [
    { key: "cost", label: t("cost"), value: costBillion, color: CHART_PALETTE[1] },
    { key: "tax", label: t("tax"), value: taxBillion, color: CHART_PALETTE[2] },
    {
      key: "eat",
      label: t("profitAfterTax"),
      value: profitAfterTaxBillion,
      color: CHART_PALETTE[0],
    },
  ];

  const sliceLegendItems: DonutLegendItem[] = items.map((item) => ({
    key: item.key,
    label: item.label,
    color: item.color,
    value: hasData ? formatBillionValue(item.value) : "—",
    share: hasData ? calculateDonutShare(item.value, revenueBillion) : undefined,
  }));

  const summaryLegendItems: DonutLegendItem[] = [
    {
      key: "revenue",
      label: t("revenue"),
      icon: <CircleDollarSign aria-hidden className="text-success size-3" />,
      value: hasData ? formatBillionValue(revenueBillion) : "—",
    },
    {
      key: "opportunity",
      label: t("opportunity"),
      icon: <BriefcaseBusiness aria-hidden className="text-primary size-3" />,
      value: opportunityBillion !== null ? formatBillionValue(opportunityBillion) : "—",
    },
  ];

  return (
    <SectionCard mock={mock} titleIcon={Scale} title={title} className={cn("h-full", className)}>
      <div className="@container">
        <div className="grid grid-cols-1 items-center justify-items-center gap-4">
          <div className="mx-auto w-40 shrink-0">
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent={hasData}
              ariaLabel={title}
              hoveredLabel={hoveredLabel}
              onHoverChange={setHoveredLabel}
              // Lỗ (LN âm) không vẽ được thành lát — vòng chỉ còn Chi phí + Thuế, số âm vẫn hiện ở chú giải.
              segments={items.map((item) => ({
                label: item.label,
                value: Math.max(0, item.value),
                color: item.color,
                tooltipValue: formatVndCurrency(item.value * BILLION),
              }))}
              center={
                <>
                  <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                    {hasData ? (
                      <AnimatedNumber value={revenueBillion} format={formatBillionValue} />
                    ) : (
                      "—"
                    )}
                  </span>
                  <span className="text-muted-foreground text-xs">{t("revenue")}</span>
                </>
              }
            />
          </div>
          <div className="border-border w-full border-t pt-3">
            <DonutLegend
              hoveredLabel={hoveredLabel}
              onHoverChange={setHoveredLabel}
              columnGroups={[sliceLegendItems, summaryLegendItems]}
            />
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
