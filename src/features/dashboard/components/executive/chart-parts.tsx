export const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
] as const;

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
