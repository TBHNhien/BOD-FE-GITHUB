"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ComboChart, DetailSheet, SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import { SeriesLegend } from "./chart-parts";

interface CashflowCardProps {
  title: string;
  subtitle?: string;
  labels: readonly string[];
  inflowBillion: readonly number[];
  outflowBillion: readonly number[];
  cumulativeNetBillion: readonly number[];
  legend: { inflow: string; outflow: string; net: string };
  /** Dải số tổng hợp phía trên biểu đồ (tuỳ màn). */
  summary?: readonly { label: string; value: string }[];
  /** Có truyền thì thẻ có link "Xem chi tiết" mở bảng dòng tiền từng tháng (DetailSheet). */
  detail?: { viewLabel: string; monthNetLabel: string };
  mock?: boolean;
}

export const CashflowCard = ({
  title,
  subtitle,
  labels,
  inflowBillion,
  outflowBillion,
  cumulativeNetBillion,
  legend,
  summary,
  detail,
  mock = true,
}: CashflowCardProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <SectionCard
        title={title}
        subtitle={subtitle}
        mock={mock}
        headerRight={
          detail ? (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline"
            >
              {detail.viewLabel}
              <ArrowRight className="size-3.5" />
            </button>
          ) : undefined
        }
      >
        {Boolean(summary) && (
          <dl className="border-border divide-border mb-5 grid grid-cols-2 divide-x border-y py-3 sm:grid-cols-4">
            {summary!.map((item) => (
              <div key={item.label} className="px-4 first:pl-0">
                <dt className="text-muted-foreground text-xs font-medium">{item.label}</dt>
                <dd className="text-foreground text-lg font-semibold tracking-tight tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <ComboChart
          ariaLabel={title}
          labels={labels}
          bars={[
            { label: legend.inflow, color: "var(--chart-1)", values: inflowBillion },
            { label: legend.outflow, color: "var(--chart-2)", values: outflowBillion },
          ]}
          lines={[{ label: legend.net, color: "var(--chart-3)", values: cumulativeNetBillion }]}
        />
        <div className="mt-3">
          <SeriesLegend
            items={[
              { label: legend.inflow, color: "var(--chart-1)" },
              { label: legend.outflow, color: "var(--chart-2)" },
              { label: legend.net, color: "var(--chart-3)", shape: "dot" },
            ]}
          />
        </div>
      </SectionCard>

      {Boolean(detail) && (
        <DetailSheet open={open} onOpenChange={setOpen} title={title} description={subtitle}>
          <ul className="divide-border divide-y px-6 py-2">
            {labels.map((label, i) => {
              const net = inflowBillion[i] - outflowBillion[i];
              return (
                <li key={label} className="py-3">
                  <p className="text-foreground text-sm font-bold">{label}</p>
                  <dl className="mt-1.5 grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                    <dt className="text-muted-foreground">{legend.inflow}</dt>
                    <dd className="text-foreground text-right font-semibold tabular-nums">
                      {formatBillionVnd(inflowBillion[i])}
                    </dd>
                    <dt className="text-muted-foreground">{legend.outflow}</dt>
                    <dd className="text-foreground text-right font-semibold tabular-nums">
                      {formatBillionVnd(outflowBillion[i])}
                    </dd>
                    <dt className="text-muted-foreground">{detail!.monthNetLabel}</dt>
                    <dd
                      className={cn(
                        "text-right font-semibold tabular-nums",
                        net >= 0 ? "text-success" : "text-destructive",
                      )}
                    >
                      {formatBillionVnd(net)}
                    </dd>
                    <dt className="text-muted-foreground">{legend.net}</dt>
                    <dd className="text-foreground text-right font-semibold tabular-nums">
                      {formatBillionVnd(cumulativeNetBillion[i])}
                    </dd>
                  </dl>
                </li>
              );
            })}
          </ul>
        </DetailSheet>
      )}
    </>
  );
};
