"use client";

import { ComboChart, SectionCard } from "@/shared/components";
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
  mock = true,
}: CashflowCardProps) => (
  <SectionCard title={title} subtitle={subtitle} mock={mock}>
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
);
