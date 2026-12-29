import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { TruncatedText } from "../data-display/TruncatedText";
import { tl } from "@/shared/utils/literal.utils";

export interface DonutLegendItem {
  key: string;
  label: string;
  /** Màu ô vuông; bỏ trống = không có ô (VD dòng "Tổng") nhưng vẫn giữ thẳng cột. */
  color?: string;
  /** Icon nhỏ thay cho ô màu lát vòng (dùng cho chỉ số phụ không vẽ lên Donut). */
  icon?: ReactNode;
  /** Vẽ đường kẻ đứt mảnh phía trên dòng này để tách lát Donut và chỉ số phụ. */
  dividerBefore?: boolean;
  /** Giá trị chính, đã format (có thể tô màu riêng). */
  value: ReactNode;
  /** Formatted percentage from the API, or an explicitly documented FE fallback. */
  share?: string;
}

interface DonutLegendProps {
  items?: readonly DonutLegendItem[];
  /**
   * Chia 2 cột cố định theo nhóm ngữ nghĩa (VD trái = lát vòng, phải = chỉ số phụ / năm vs tháng).
   * Khi truyền `columnGroups`, tự động hiển thị 2 cột bất kể `columns`.
   */
  columnGroups?: readonly [readonly DonutLegendItem[], readonly DonutLegendItem[]];
  columns?: 1 | 2;
  compactSplit?: boolean;
  /** Kẻ đường nét đứt ngang ngăn giữa các dòng bên trong mỗi cột (chuẩn họp BOD 16/12). */
  rowDividers?: boolean;
  /** Bấm một dòng (VD drill-down tỉnh). */
  onItemClick?: (key: string) => void;
  /** Nhãn lát đang được rê chuột (đồng bộ 2 chiều với `DonutChart`). */
  hoveredLabel?: string | null;
  /** Callback khi rê chuột vào/ra dòng chú thích (đồng bộ với `DonutChart`). */
  onHoverChange?: (label: string | null) => void;
  className?: string;
}

interface DonutLegendColumnProps {
  items: readonly DonutLegendItem[];
  rowDividers: boolean;
  onItemClick?: (key: string) => void;
  hoveredLabel?: string | null;
  onHoverChange?: (label: string | null) => void;
  /** Kẻ thêm đường dưới dòng cuối khi cột này ngắn hơn cột bên cạnh (BOD 17/12: dưới "Hoa Hồng"). */
  trailingDividerClassName?: string;
  className?: string;
}

/** Cột ngắn hơn trong bố cục 2 cột được kẻ thêm đường dưới dòng cuối cho khớp với cột dài. */
const isShorter = (items: readonly unknown[], other: readonly unknown[]) =>
  items.length > 0 && items.length < other.length;

/**
 * Chú giải chuẩn của mọi biểu đồ tròn (họp BOD 16/12):
 * - Không cắt nhãn bằng `…` ở dòng 1 — cho phép xuống tối đa 2 dòng, căn giữa số theo chiều dọc.
 * - Đường nét đứt mảnh ngăn giữa các dòng bên trong, không kẻ khung vuông kín.
 * - Hỗ trợ highlight 2 chiều khi đồng bộ `hoveredLabel` / `onHoverChange` với `DonutChart`.
 */
const DonutLegendColumn = ({
  items,
  rowDividers,
  onItemClick,
  hoveredLabel,
  onHoverChange,
  trailingDividerClassName,
  className,
}: DonutLegendColumnProps) => (
  <ul
    className={cn(
      "grid max-w-full min-w-0 grid-cols-[minmax(0,auto)_auto] content-start items-center gap-x-2.5 gap-y-1.5 text-[11px]",
      className,
    )}
    onMouseLeave={onHoverChange ? () => onHoverChange(null) : undefined}
  >
    {items.map((item, idx) => {
      const isSlice = Boolean(item.color);
      const interactiveHover = Boolean(onHoverChange) && isSlice;
      const isHovered = isSlice && hoveredLabel === item.label;
      const isDimmed = Boolean(hoveredLabel) && isSlice && !isHovered;
      const showDivider = Boolean(item.dividerBefore) || (rowDividers && idx > 0);

      const hoverHandlers = interactiveHover
        ? {
            onMouseEnter: () => onHoverChange!(item.label),
            onMouseLeave: () => onHoverChange!(null),
          }
        : {};

      const label = (
        <>
          {item.icon ? (
            <span aria-hidden className="inline-flex size-3 shrink-0 items-center justify-center">
              {item.icon}
            </span>
          ) : (
            <span aria-hidden className="inline-flex size-3 shrink-0 items-center justify-center">
              <span
                className={cn(
                  "size-2.5 rounded-xs transition-transform duration-150",
                  isHovered && "scale-125",
                )}
                style={{ backgroundColor: item.color ?? "transparent" }}
              />
            </span>
          )}
          <TruncatedText
            text={tl(item.label)}
            lines={2}
            className={cn(
              "text-foreground leading-snug wrap-break-word transition-colors duration-150",
              isHovered && "font-semibold",
            )}
          />
        </>
      );

      return (
        <li key={item.key} className="contents">
          {showDivider && (
            <span
              aria-hidden
              className="border-border/75 col-span-2 my-0.5 border-t border-dashed"
            />
          )}
          {onItemClick ? (
            <button
              type="button"
              onClick={() => onItemClick(item.key)}
              {...hoverHandlers}
              className={cn(
                "hover:bg-muted/40 focus-visible:ring-ring -mx-1 inline-flex min-w-0 cursor-pointer items-center gap-1.5 rounded-lg px-1 py-0.5 text-left transition-opacity duration-150 outline-none focus-visible:ring-2",
                isDimmed && "opacity-40",
              )}
            >
              {label}
            </button>
          ) : (
            <span
              {...hoverHandlers}
              className={cn(
                "inline-flex min-w-0 items-center gap-1.5 py-0.5 transition-opacity duration-150",
                interactiveHover && "cursor-pointer",
                isDimmed && "opacity-40",
              )}
            >
              {label}
            </span>
          )}
          <span
            {...hoverHandlers}
            className={cn(
              "text-foreground text-right font-semibold whitespace-nowrap tabular-nums transition-opacity duration-150",
              interactiveHover && "cursor-pointer",
              isDimmed && "opacity-40",
            )}
          >
            {item.value}
            {item.share !== undefined && (
              <span className="text-muted-foreground font-medium"> ({item.share})</span>
            )}
          </span>
        </li>
      );
    })}
    {rowDividers && trailingDividerClassName !== undefined && (
      <li
        aria-hidden
        className={cn(
          "border-border/75 col-span-2 my-0.5 border-t border-dashed",
          trailingDividerClassName,
        )}
      />
    )}
  </ul>
);

/**
 * Chú giải chuẩn toàn hệ thống (họp BOD 16/12):
 * - Dùng Container Query (`@min-[25rem]` = 400px bề rộng thực của thẻ):
 *   + Thẻ đủ rộng (≥ 400px: màn rộng, sidebar thu gọn, hoặc lưới 2 thẻ): chia 2 cột 6–6 ngăn bởi vạch đứt dọc.
 *   + Thẻ hẹp (< 400px: Mobile, iPad, hoặc lưới 3 thẻ 1280–1440px khi mở sidebar): gom về 1 cột full-width
 *     để nhãn + số + (%) luôn hiện đầy đủ, không bao giờ bị ép chữ hay mất nhãn.
 */
export const DonutLegend = ({
  items = [],
  columnGroups,
  compactSplit = false,
  columns = columnGroups ? 2 : items.length >= 6 ? 2 : 1,
  rowDividers = true,
  className,
  onItemClick,
  hoveredLabel,
  onHoverChange,
}: DonutLegendProps) => {
  const sharedProps = { rowDividers, onItemClick, hoveredLabel, onHoverChange };

  if (columnGroups) {
    const [leftItems, rightItems] = columnGroups;
    return (
      <div className="@container w-full min-w-0">
        <div className="grid w-full min-w-0 grid-cols-1 @min-[25rem]:grid-cols-2">
          <DonutLegendColumn
            {...sharedProps}
            items={leftItems}
            // Chỉ kẻ khi 2 cột nằm cạnh nhau (thẻ hẹp thì 2 nhóm xếp chồng, không cần).
            trailingDividerClassName={
              isShorter(leftItems, rightItems) ? "hidden @min-[25rem]:block" : undefined
            }
            className={cn(
              className,
              "w-full min-w-0 grid-cols-[minmax(0,1fr)_auto] @min-[25rem]:pr-4",
            )}
          />
          <DonutLegendColumn
            {...sharedProps}
            items={rightItems}
            trailingDividerClassName={
              isShorter(rightItems, leftItems) ? "hidden @min-[25rem]:block" : undefined
            }
            className={cn(
              className,
              "border-border/75 mt-2 w-full min-w-0 grid-cols-[minmax(0,1fr)_auto] border-t border-dashed pt-2 @min-[25rem]:mt-0 @min-[25rem]:border-t-0 @min-[25rem]:border-l @min-[25rem]:pt-0 @min-[25rem]:pl-4",
            )}
          />
        </div>
      </div>
    );
  }

  if (columns === 1) {
    return <DonutLegendColumn {...sharedProps} items={items} className={className} />;
  }

  return (
    <div className="@container w-full min-w-0">
      <DonutLegendColumn
        {...sharedProps}
        items={items}
        className={cn(
          className,
          "w-full min-w-0 grid-cols-[minmax(0,1fr)_auto]",
          compactSplit ? "@min-[17rem]:hidden" : "@min-[25rem]:hidden",
        )}
      />
      <div
        className={cn(
          "hidden w-full min-w-0 grid-cols-2",
          compactSplit ? "@min-[17rem]:grid" : "@min-[25rem]:grid",
        )}
      >
        <DonutLegendColumn
          {...sharedProps}
          items={items.filter((_, i) => i % 2 === 0)}
          className={cn(className, "w-full min-w-0 grid-cols-[minmax(0,1fr)_auto] pr-4")}
        />
        <DonutLegendColumn
          {...sharedProps}
          items={items.filter((_, i) => i % 2 === 1)}
          // Số mục lẻ → cột phải thiếu 1 dòng; kẻ đường dưới dòng cuối cho khớp cột trái.
          trailingDividerClassName={items.length % 2 === 1 ? "" : undefined}
          className={cn(
            className,
            "border-border w-full min-w-0 grid-cols-[minmax(0,1fr)_auto] border-l border-dashed pl-4",
          )}
        />
      </div>
    </div>
  );
};
