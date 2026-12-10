"use client";

import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { Scale } from "lucide-react";
import { useTranslations } from "next-intl";
import { DonutChart, DonutLegend, SectionCard } from "@/shared/components";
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
        <div className="flex flex-col items-center justify-center gap-4 @min-[18rem]:flex-row @min-[18rem]:gap-3.5 @min-[24rem]:gap-6">
          <div className="w-36 shrink-0 @min-[18rem]:w-2/5 @min-[18rem]:max-w-40 @min-[18rem]:self-start">
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent={hasData}
              ariaLabel={t("title")}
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
                    {hasData ? formatBillionVnd(revenueBillion) : "—"}
                  </span>
                  <span className="text-muted-foreground text-xs">{t("revenue")}</span>
                </>
              }
            />
          </div>
          <DonutLegend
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
