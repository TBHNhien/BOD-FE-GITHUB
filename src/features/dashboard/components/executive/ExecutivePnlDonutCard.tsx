"use client";

import { Scale } from "lucide-react";
import { useTranslations } from "next-intl";
import { DonutChart, DonutLegend, SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd } from "@/shared/utils/format.utils";

export interface PnlOverviewFigures {
  revenueBillion: number;
  totalCostBillion: number;
  /** Doanh thu − giá vốn; `null` khi kỳ chưa nhập giá vốn. */
  grossProfitBillion: number | null;
  profitAfterTaxBillion: number;
  taxBillion: number;
  mock: boolean;
}

const SEGMENT_COLORS = {
  cost: "var(--chart-2)",
  tax: "var(--chart-5)",
  netProfit: "var(--chart-1)",
} as const;

/**
 * Chart 1 Tài chính (họp BOD 04/12/2026): cả vòng = Doanh thu (100%), chia Chi phí · Thuế ·
 * Lợi nhuận sau thuế; chú giải ghi Chi phí, Lợi nhuận gộp, Thuế; dòng chốt đáy là Lợi nhuận sau thuế.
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
    grossProfitBillion,
    profitAfterTaxBillion,
    taxBillion,
    mock,
  } = figures;

  const hasData = revenueBillion > 0 || totalCostBillion > 0;
  const pctOfRev = (val: number) =>
    revenueBillion > 0 ? `${Math.round((val / revenueBillion) * 100)}%` : "0%";

  return (
    <SectionCard mock={mock} centerBody titleIcon={Scale} title={t("title")} className={className}>
      <div className="@container">
        <div className="flex flex-col items-center justify-center gap-4 @min-[18rem]:flex-row @min-[18rem]:gap-3.5 @min-[24rem]:gap-6">
          <div className="w-36 shrink-0 @min-[18rem]:w-2/5 @min-[18rem]:max-w-40 @min-[18rem]:min-w-28 @min-[18rem]:shrink">
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent={hasData}
              ariaLabel={t("title")}
              segments={[
                {
                  label: t("cost"),
                  value: Math.max(0, totalCostBillion),
                  color: SEGMENT_COLORS.cost,
                },
                { label: t("tax"), value: Math.max(0, taxBillion), color: SEGMENT_COLORS.tax },
                {
                  label: t("profitAfterTax"),
                  value: Math.max(0, profitAfterTaxBillion),
                  color: SEGMENT_COLORS.netProfit,
                },
              ]}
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

          <div className="min-w-0 space-y-3">
            <DonutLegend
              items={[
                {
                  key: "cost",
                  label: t("cost"),
                  color: SEGMENT_COLORS.cost,
                  value: formatBillionVnd(totalCostBillion),
                  share: pctOfRev(totalCostBillion),
                },
                {
                  // Lợi nhuận gộp là chỉ số biên, không phải một phần riêng trên vòng (ô màu để trống).
                  key: "gross",
                  label: t("grossProfit"),
                  value: grossProfitBillion !== null ? formatBillionVnd(grossProfitBillion) : "—",
                  share: grossProfitBillion !== null ? pctOfRev(grossProfitBillion) : undefined,
                },
                {
                  key: "tax",
                  label: t("tax"),
                  color: SEGMENT_COLORS.tax,
                  value: formatBillionVnd(taxBillion),
                  share: pctOfRev(taxBillion),
                },
              ]}
            />
            <div className="border-border border-t pt-2.5">
              <DonutLegend
                items={[
                  {
                    key: "eat",
                    label: t("profitAfterTax"),
                    color: SEGMENT_COLORS.netProfit,
                    value: (
                      <span
                        className={cn(
                          "font-bold",
                          profitAfterTaxBillion < 0 ? "text-destructive" : "text-success",
                        )}
                      >
                        {formatBillionVnd(profitAfterTaxBillion)}
                      </span>
                    ),
                    share: pctOfRev(profitAfterTaxBillion),
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
