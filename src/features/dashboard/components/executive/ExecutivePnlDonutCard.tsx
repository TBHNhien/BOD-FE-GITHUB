"use client";

import { Scale } from "lucide-react";
import { useTranslations } from "next-intl";
import { DonutChart, SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd, formatDecimal } from "@/shared/utils/format.utils";

export interface PnlOverviewFigures {
  revenueBillion: number;
  totalCostBillion: number;
  profitBeforeTaxBillion: number;
  profitAfterTaxBillion: number;
  taxBillion: number;
  netMarginPercent: number;
  mock: boolean;
}

const SEGMENT_COLORS = {
  cost: "var(--chart-2)",
  netProfit: "var(--chart-1)",
  tax: "var(--chart-5)",
} as const;

/**
 * Biểu đồ tròn 1 (Section Tài chính — 1.1 Điều hành):
 * Tâm vòng neo Doanh thu (100%); 3 cung trên vòng tương ứng đúng 3 dòng có ô màu bên phải
 * (Tổng chi phí + Lợi nhuận sau thuế + Thuế TNDN = Doanh thu); phần chân hiển thị Lợi nhuận trước thuế & Biên LN ròng.
 */
export const ExecutivePnlDonutCard = ({
  figures,
  className,
}: {
  figures: PnlOverviewFigures;
  className?: string;
}) => {
  const t = useTranslations("overview.executive.pnlOverview");
  const {
    revenueBillion,
    totalCostBillion,
    profitBeforeTaxBillion,
    profitAfterTaxBillion,
    taxBillion,
    netMarginPercent,
    mock,
  } = figures;

  const hasData = revenueBillion > 0 || totalCostBillion > 0;
  const pctOfRev = (val: number) =>
    revenueBillion > 0 ? Math.max(0, Math.round((val / revenueBillion) * 100)) : 0;

  const segments = [
    {
      label: t("totalCost"),
      value: Math.max(0, totalCostBillion),
      color: SEGMENT_COLORS.cost,
    },
    {
      label: t("profitAfterTax"),
      value: Math.max(0, profitAfterTaxBillion),
      color: SEGMENT_COLORS.netProfit,
    },
    {
      label: t("tax"),
      value: Math.max(0, taxBillion),
      color: SEGMENT_COLORS.tax,
    },
  ];

  const sliceRows = [
    {
      key: "cost",
      label: t("totalCost"),
      value: formatBillionVnd(totalCostBillion),
      percent: pctOfRev(totalCostBillion),
      dotColor: SEGMENT_COLORS.cost,
    },
    {
      key: "eat",
      label: t("profitAfterTax"),
      value: formatBillionVnd(profitAfterTaxBillion),
      percent: pctOfRev(profitAfterTaxBillion),
      dotColor: SEGMENT_COLORS.netProfit,
      highlight: true,
      negative: profitAfterTaxBillion < 0,
    },
    {
      key: "tax",
      label: t("tax"),
      value: formatBillionVnd(taxBillion),
      percent: pctOfRev(taxBillion),
      dotColor: SEGMENT_COLORS.tax,
    },
  ];

  return (
    <SectionCard mock={mock} centerBody titleIcon={Scale} title={t("title")} className={className}>
      <div className="@container">
        <div className="flex flex-col items-center gap-4 @min-[18rem]:flex-row">
          <div className="w-2/5 max-w-40 min-w-28 shrink">
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent={hasData}
              ariaLabel={t("title")}
              segments={segments}
              center={
                <>
                  <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                    {hasData ? formatBillionVnd(revenueBillion) : "—"}
                  </span>
                  <span className="text-muted-foreground text-xs">{t("centerRevenue")}</span>
                </>
              }
            />
          </div>

          <div className="w-full min-w-0 flex-1">
            <ul className="space-y-2 text-xs">
              {sliceRows.map((row) => (
                <li key={row.key} className="flex items-center justify-between gap-2">
                  <span className="text-foreground inline-flex min-w-0 items-center gap-2">
                    <span
                      className="size-2.5 shrink-0 rounded-xs"
                      style={{ background: row.dotColor }}
                    />
                    <span>{row.label}</span>
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums">
                    <span
                      className={cn(
                        row.negative
                          ? "text-destructive"
                          : row.highlight
                            ? "text-success font-bold"
                            : "text-foreground",
                      )}
                    >
                      {row.value}
                    </span>{" "}
                    <span className="text-muted-foreground font-medium">({row.percent}%)</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="border-border mt-3 space-y-1.5 border-t pt-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">{t("profitBeforeTax")}</span>
                <span
                  className={cn(
                    "font-semibold tabular-nums",
                    profitBeforeTaxBillion < 0 ? "text-destructive" : "text-foreground",
                  )}
                >
                  {formatBillionVnd(profitBeforeTaxBillion)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">{t("netMarginLabel")}</span>
                <span
                  className={cn(
                    "font-bold tabular-nums",
                    netMarginPercent < 0 ? "text-destructive" : "text-success",
                  )}
                >
                  {formatDecimal(netMarginPercent)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
