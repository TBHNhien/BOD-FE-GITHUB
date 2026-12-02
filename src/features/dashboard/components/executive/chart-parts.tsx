export const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
] as const;

interface DonutLegendProps {
  items: readonly { label: string; value: string; color: string }[];
}

/** Chú giải đứng cạnh biểu đồ vòng: chấm màu + nhãn + giá trị. */
export const DonutLegend = ({ items }: DonutLegendProps) => (
  <ul className="min-w-0 flex-1 space-y-2.5 text-xs">
    {items.map((item) => (
      <li key={item.label} className="flex items-center justify-between gap-3">
        <span className="text-foreground inline-flex items-center gap-2">
          <span className="size-2.5 shrink-0 rounded-xs" style={{ background: item.color }} />
          {item.label}
        </span>
        <span className="text-foreground font-semibold tabular-nums">{item.value}</span>
      </li>
    ))}
  </ul>
);

interface LineLegendProps {
  items: readonly { label: string; color: string; shape?: "square" | "dot" }[];
}

/** Chú giải đường/cột dưới biểu đồ ComboChart. */
export const SeriesLegend = ({ items }: LineLegendProps) => (
  <ul className="text-muted-foreground flex flex-nowrap items-center gap-x-4 overflow-x-auto text-xs font-medium whitespace-nowrap">
    {items.map((item) => (
      <li key={item.label} className="inline-flex shrink-0 items-center gap-1.5">
        <span
          className={item.shape === "dot" ? "size-2.5 rounded-full" : "size-2.5 rounded-xs"}
          style={{ background: item.color }}
        />
        {item.label}
      </li>
    ))}
  </ul>
);
