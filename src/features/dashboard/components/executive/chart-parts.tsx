import { CHART_PALETTE } from "@/shared/config/chart-palette";

export const CHART_COLORS = CHART_PALETTE;

interface LineLegendProps {
  items: readonly { label: string; color: string; shape?: "square" | "dot" }[];
}

/** Chú giải đường/cột dưới biểu đồ ComboChart. */
export const SeriesLegend = ({ items }: LineLegendProps) => (
  <ul className="text-muted-foreground flex flex-nowrap items-center gap-x-4 overflow-x-auto text-[11px] font-medium whitespace-nowrap">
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
