import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { TruncatedText } from "../data-display/TruncatedText";

export interface DonutLegendItem {
  key: string;
  label: string;
  /** Màu ô vuông; bỏ trống = không có ô (VD dòng "Tổng") nhưng vẫn giữ thẳng cột. */
  color?: string;
  /** Giá trị chính, đã format (có thể tô màu riêng). */
  value: ReactNode;
  /** Tỷ trọng, đã format kèm `%` — hiện mờ trong ngoặc sau giá trị. */
  share?: string;
}

interface DonutLegendProps {
  items: readonly DonutLegendItem[];
  /** Bấm một dòng (VD drill-down tỉnh). */
  onItemClick?: (key: string) => void;
  className?: string;
}

/**
 * Chú giải chuẩn của mọi biểu đồ tròn (Donut Legend Rule): lưới 2 cột vừa nội dung —
 * cột số đứng ngay sau nhãn dài nhất và thẳng cột, không bị đẩy ra mép card.
 */
export const DonutLegend = ({ items, onItemClick, className }: DonutLegendProps) => (
  <ul
    className={cn(
      "grid max-w-full min-w-0 grid-cols-[minmax(0,auto)_auto] gap-x-4 gap-y-2 text-xs",
      className,
    )}
  >
    {items.map((item) => {
      const cells = (
        <>
          <span className="inline-flex min-w-0 items-center gap-2">
            <span
              aria-hidden
              className="size-2.5 shrink-0 rounded-xs"
              style={{ backgroundColor: item.color ?? "transparent" }}
            />
            <TruncatedText text={item.label} lines={1} className="text-foreground" />
          </span>
          <span className="text-foreground text-right font-semibold whitespace-nowrap tabular-nums">
            {item.value}
            {item.share !== undefined && (
              <span className="text-muted-foreground font-medium"> ({item.share})</span>
            )}
          </span>
        </>
      );
      return (
        <li key={item.key} className="col-span-2 grid grid-cols-subgrid items-center">
          {onItemClick ? (
            <button
              type="button"
              onClick={() => onItemClick(item.key)}
              className="hover:bg-muted/40 focus-visible:ring-ring col-span-2 -mx-1 grid grid-cols-subgrid items-center rounded-lg px-1 py-0.5 text-left outline-none focus-visible:ring-2"
            >
              {cells}
            </button>
          ) : (
            cells
          )}
        </li>
      );
    })}
  </ul>
);
