"use client";

import { useState, type ReactNode } from "react";
import { BarChart3, PieChart, TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  ComboChart,
  DonutChart,
  DonutLegend,
  ProgressBar,
  SeriesLegend,
  type ComboBarSeries,
  type ComboLineSeries,
  type DonutLegendItem,
  type DonutSegment,
} from "@/shared/components";
import type { ChartAxisKind } from "@/shared/components/charts/chart-axis";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { calculateDonutShare } from "@/shared/utils/donut.utils";
import { formatGenUiValue } from "./genui-format";
import type { ChartArgs, GenUiViewProps } from "./genui.schema";
import { GenUiFrame } from "./GenUiFrame";

const BILLION = 1_000_000_000;
const COMBO_TYPES = new Set(["bar", "line", "area", "combo", "lollipop"]);
const DONUT_TYPES = new Set(["pie", "donut", "treemap"]);

const colorAt = (index: number) => CHART_PALETTE[index % CHART_PALETTE.length];

const isVndChart = (args: ChartArgs) =>
  (args.format === "currency" || Boolean(args.currency)) &&
  (args.currency ?? "VND").toUpperCase() === "VND";

/** Bar, line, area and combo on the shared ComboChart. VND amounts are scaled to billions to use the `billionVnd` axis. */
const ComboBody = ({ args }: { args: ChartArgs }) => {
  const vnd = isVndChart(args);
  const scale = vnd ? BILLION : 1;
  let yAxis: ChartAxisKind = "none";
  if (vnd) yAxis = "billionVnd";
  else if (args.format === "percent") yAxis = "percent";

  const labels = args.labels ?? [];
  const toValues = (values: (number | null)[] | undefined) =>
    labels.map((_, i) => {
      const value = values?.[i];
      return value === null || value === undefined ? null : value / scale;
    });

  const bars: ComboBarSeries[] = [];
  const lines: ComboLineSeries[] = [];
  args.series.forEach((series, index) => {
    const asLine =
      args.type === "line" ||
      args.type === "area" ||
      (args.type === "combo" && series.as === "line");
    const item = { label: series.name, color: colorAt(index), values: toValues(series.values) };
    if (asLine) lines.push(item);
    else bars.push(item);
  });

  return (
    <div className="space-y-2">
      <ComboChart
        labels={labels}
        bars={bars}
        lines={lines}
        height={224}
        ariaLabel={args.title}
        xAxis="none"
        yAxis={yAxis}
        formatTick={vnd ? undefined : (value) => formatGenUiValue(value, args, true)}
      />
      {args.series.length > 1 && (
        <SeriesLegend
          items={args.series.map((series, index) => ({
            label: series.name,
            color: colorAt(index),
            shape: bars.some((b) => b.label === series.name) ? "square" : "dot",
          }))}
        />
      )}
    </div>
  );
};

const DonutBody = ({ args }: { args: ChartArgs }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const values = args.series[0]?.values ?? [];
  const segments: DonutSegment[] = (args.labels ?? [])
    .map((label, index) => ({ label, value: values[index] ?? 0, color: colorAt(index) }))
    .filter((segment) => segment.value > 0)
    .map((segment) => ({ ...segment, tooltipValue: formatGenUiValue(segment.value, args) }));
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);
  const legend: DonutLegendItem[] = segments.map((segment) => ({
    key: segment.label,
    label: segment.label,
    color: segment.color,
    share: calculateDonutShare(segment.value, total),
    value: (
      <span className="text-foreground font-semibold tabular-nums">{segment.tooltipValue}</span>
    ),
  }));

  return (
    <div className="@container">
      <div className="flex flex-col items-center justify-center gap-4 @min-[18rem]:flex-row @min-[18rem]:gap-6">
        <DonutChart
          segments={segments}
          size={160}
          thickness={32}
          fluid
          showPercent
          ariaLabel={args.title}
          hoveredLabel={hovered}
          onHoverChange={setHovered}
        />
        <DonutLegend items={legend} hoveredLabel={hovered} onHoverChange={setHovered} />
      </div>
    </div>
  );
};

const FunnelBody = ({ args }: { args: ChartArgs }) => {
  const values = args.series[0]?.values ?? [];
  const max = Math.max(1, ...values.map((v) => v ?? 0));
  return (
    <ol className="space-y-2.5">
      {(args.labels ?? []).map((label, index) => {
        const value = values[index] ?? 0;
        return (
          <li key={label} className="space-y-1">
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="text-foreground font-medium">{label}</span>
              <span className="text-foreground font-semibold tabular-nums">
                {formatGenUiValue(value, args)}
              </span>
            </div>
            <ProgressBar value={(value / max) * 100} ariaLabel={label} />
          </li>
        );
      })}
    </ol>
  );
};

/** Chart kinds the BOD design system has no visual for yet are shown as a table of the same data. */
const TableBody = ({ args }: { args: ChartArgs }) => {
  const t = useTranslations("documents.ai.genui");
  const fmt = (value: number | null | undefined) =>
    value === null || value === undefined ? "—" : formatGenUiValue(value, args);

  let header: string[] = [];
  let rows: ReactNode[][] = [];
  const first = args.series[0];
  if (args.series.some((s) => s.points)) {
    header = [t("chartTable.series"), "x", "y", t("chartTable.label")];
    rows = args.series.flatMap((s) =>
      (s.points ?? []).map((p) => [s.name, p.x, fmt(p.y), p.label ?? ""]),
    );
  } else if (first?.candles) {
    header = [t("chartTable.label"), "Open", "High", "Low", "Close"];
    rows = (args.labels ?? []).map((label, i) => {
      const c = first.candles?.[i];
      return [label, fmt(c?.open), fmt(c?.high), fmt(c?.low), fmt(c?.close)];
    });
  } else if (first?.days) {
    header = [t("chartTable.date"), first.name];
    rows = first.days.map((d) => [d.date, fmt(d.value)]);
  } else if (args.series.some((s) => s.tasks)) {
    header = [
      t("chartTable.series"),
      t("chartTable.task"),
      t("chartTable.start"),
      t("chartTable.end"),
      "%",
    ];
    rows = args.series.flatMap((s) =>
      (s.tasks ?? []).map((task) => [
        s.name,
        task.name,
        task.start,
        task.end ?? "◆",
        task.progress ?? "",
      ]),
    );
  } else {
    header = [t("chartTable.label"), ...args.series.map((s) => s.name)];
    rows = (args.labels ?? []).map((label, i) => [
      label,
      ...args.series.map((s) => fmt(s.values?.[i])),
    ]);
  }

  return (
    <div className="space-y-2">
      <div className="overflow-x-auto">
        <table className="w-full min-w-max text-left text-xs">
          <thead>
            <tr className="border-border border-b">
              {header.map((cell, i) => (
                <th key={i} className="text-muted-foreground py-1.5 pr-4 font-medium">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-border divide-y">
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className="text-foreground py-1.5 pr-4 tabular-nums">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-muted-foreground text-xs">{t("chartAsTable", { type: args.type })}</p>
    </div>
  );
};

export const GenUiChartView = ({ args }: GenUiViewProps<ChartArgs>) => {
  const t = useTranslations("documents.ai.genui");
  let Icon = BarChart3;
  let body: ReactNode = <TableBody args={args} />;
  if (COMBO_TYPES.has(args.type) && args.series.every((s) => s.values)) {
    Icon = args.type === "line" || args.type === "area" ? TrendingUp : BarChart3;
    body = <ComboBody args={args} />;
  } else if (DONUT_TYPES.has(args.type)) {
    Icon = PieChart;
    body = <DonutBody args={args} />;
  } else if (args.type === "funnel") {
    body = <FunnelBody args={args} />;
  }

  const axes = [
    args.x_label && t("axisX", { label: args.x_label }),
    args.y_label && t("axisY", { label: args.y_label }),
    args.unit && !isVndChart(args) && t("unit", { unit: args.unit }),
  ].filter(Boolean);

  return (
    <GenUiFrame
      icon={Icon}
      title={args.title}
      aside={
        axes.length > 0 && <span className="text-muted-foreground text-xs">{axes.join(" · ")}</span>
      }
    >
      {body}
      {args.caption && <p className="text-muted-foreground text-xs">{args.caption}</p>}
    </GenUiFrame>
  );
};
