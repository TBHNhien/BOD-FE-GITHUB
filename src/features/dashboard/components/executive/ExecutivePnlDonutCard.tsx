"use client";

import { useState } from "react";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { Scale } from "lucide-react";
import { useTranslations } from "next-intl";
import { AnimatedNumber, DonutChart, DonutLegend, SectionCard } from "@/shared/components";
import { formatBillionVnd, formatVndCurrency } from "@/shared/utils/format.utils";

export interface PnlOverviewFigures {
  revenueBillion: number;
  /** Tổng chi phí doanh nghiệp trong kỳ. */
  costBillion: number;
  taxBillion: number;
  /** LN sau thuế = Doanh thu − Chi phí − Thuế; âm khi lỗ. */
  profitAfterTaxBillion: number;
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
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const { revenueBillion, costBillion, taxBillion, profitAfterTaxBillion, mock } = figures;

  const hasData = revenueBillion > 0 || costBillion > 0;
  const share = (value: number) =>
    revenueBillion > 0 ? `${Math.round((value / revenueBillion) * 100)}%` : undefined;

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

  return (
    <SectionCard mock={mock} titleIcon={Scale} title={t("title")} className={className}>
      <div className="@container">
        <div className="grid grid-cols-1 items-center justify-items-center gap-4 sm:@min-[18rem]:grid-cols-2 sm:@min-[18rem]:justify-items-stretch sm:@min-[18rem]:gap-4">
          <div className="mx-auto w-36 max-w-40 sm:@min-[18rem]:w-full">
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent={hasData}
              ariaLabel={t("title")}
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
                      <AnimatedNumber value={revenueBillion} format={formatBillionVnd} />
                    ) : (
                      "—"
                    )}
                  </span>
                  <span className="text-muted-foreground text-xs">{t("revenue")}</span>
                </>
              }
            />
          </div>
          <DonutLegend
            className="w-full grid-cols-[minmax(0,1fr)_auto]"
            hoveredLabel={hoveredLabel}
            onHoverChange={setHoveredLabel}
            items={items.map((item) => ({
              key: item.key,
              label: item.label,
              color: item.color,
              value: hasData ? formatBillionVnd(item.value) : "—",
              share: hasData ? share(item.value) : undefined,
            }))}
          />
        </div>
      </div>
    </SectionCard>
  );
};
