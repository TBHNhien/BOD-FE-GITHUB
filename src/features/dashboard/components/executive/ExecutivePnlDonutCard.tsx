"use client";

import { calculateDonutShare } from "@/shared/utils/donut.utils";

import { useState } from "react";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { BriefcaseBusiness, Scale } from "lucide-react";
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
              share: hasData ? calculateDonutShare(item.value, revenueBillion) : undefined,
            }))}
          />
        </div>
        <div className="border-border mt-4 flex items-center justify-between gap-3 border-t pt-3 text-xs">
          <span className="text-muted-foreground inline-flex items-center gap-1.5 font-medium">
            <BriefcaseBusiness aria-hidden className="text-success size-4 shrink-0" />
            {t("opportunity")}
          </span>
          <span className="text-foreground font-semibold tabular-nums">
            {opportunityBillion !== null ? formatBillionVnd(opportunityBillion) : "—"}
          </span>
        </div>
      </div>
    </SectionCard>
  );
};
