import type { ReactNode } from "react";
import { Skeleton } from "@/shared/ui/skeleton";
import { cn } from "@/shared/utils/cn";
import { CARD_METRIC_GRID_CLASS } from "../data-display/CardMetricGrid";
import { Message } from "./Message";

/**
 * Khối dựng skeleton theo ĐÚNG khung của component thật (`Page`, `OverviewGroup`, `SectionCard`, donut…).
 * Skeleton từng màn ghép từ các khối này + cùng lớp lưới responsive với màn thật, nên desktop lẫn mobile
 * đều khớp bố cục và không giật layout khi dữ liệu về. Đổi khung component thật thì sửa khối tương ứng ở đây.
 */

/** Vỏ a11y chung: một vùng `role="status"` cho cả màn, các khối bên trong chỉ là hình. */
export const SkeletonStatus = ({
  label = "labels.common.loadingData",
  className,
  children,
}: {
  label?: string;
  className?: string;
  children: ReactNode;
}) => (
  <div role="status" aria-busy="true" aria-live="polite" className={className}>
    <span className="sr-only">
      <Message id={label} />
    </span>
    {children}
  </div>
);

/** Khớp header của `Page`: icon 32px + tiêu đề `text-2xl`, nút hành động xếp dọc full-width dưới `sm`. */
export const PageHeaderSkeleton = ({
  withIcon = false,
  actions = 0,
  actionPlaceholder,
}: {
  withIcon?: boolean;
  /** Số nút hành động bên phải. */
  actions?: number;
  actionPlaceholder?: ReactNode;
}) => (
  <div
    className={cn(
      "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between",
      // `Page` thêm `sm:py-2` cho thanh hành động dính khi có nút.
      (actions > 0 || Boolean(actionPlaceholder)) && "sm:py-2",
    )}
  >
    <div className="flex min-w-60 flex-1 items-center gap-3">
      {withIcon && <Skeleton className="size-8 shrink-0 rounded-lg" />}
      <Skeleton className="h-8 w-56 max-w-full" />
    </div>
    {actionPlaceholder ??
      (actions > 0 && (
        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center">
          {Array.from({ length: actions }).map((_, idx) => (
            <Skeleton key={idx} className="h-9 w-full rounded-full sm:w-28" />
          ))}
        </div>
      ))}
  </div>
);

/** Khớp khung `Page` (`space-y-6`): header + thân màn. Dùng làm fallback cho `Suspense` / `PolicyGuard`. */
export const PageSkeleton = ({
  withIcon,
  actions,
  breadcrumb = false,
  actionPlaceholder,
  children,
}: {
  withIcon?: boolean;
  actions?: number;
  /** Màn chi tiết có dòng breadcrumb phía trên tiêu đề. */
  breadcrumb?: boolean;
  actionPlaceholder?: ReactNode;
  children: ReactNode;
}) => (
  <div className="min-w-0 space-y-6">
    {breadcrumb && <Skeleton className="h-4 w-48 max-w-full" />}
    <PageHeaderSkeleton
      withIcon={withIcon}
      actions={actions}
      actionPlaceholder={actionPlaceholder}
    />
    <div className="min-w-0">{children}</div>
  </div>
);

/** Khớp `OverviewGroup`: khung card lớn, thanh tiêu đề có viền dưới, thân `space-y-5` / `space-y-4`. */
export const OverviewGroupSkeleton = ({
  tier = "primary",
  withAction = false,
  className,
  children,
}: {
  tier?: "primary" | "secondary";
  withAction?: boolean;
  className?: string;
  children: ReactNode;
}) => {
  const gap = tier === "primary" ? "space-y-5" : "space-y-4";
  return (
    <div
      className={cn(
        "bg-card border-border rounded-2xl border px-3 pb-4 shadow-2xs sm:px-4",
        gap,
        className,
      )}
    >
      {/* mb-2!: khớp OverviewGroup thật, nội dung cách thanh tiêu đề 8px (pt-2), bỏ khoảng space-y. */}
      <div className="border-border -mx-3 mb-2! flex items-center justify-between gap-2.5 border-b px-3 py-2.5 sm:-mx-4 sm:px-4">
        <div className="flex items-center gap-2">
          <Skeleton
            className={cn("shrink-0 rounded-md", tier === "primary" ? "size-5" : "size-4")}
          />
          <Skeleton className={cn("w-40", tier === "primary" ? "h-5" : "h-4")} />
        </div>
        <div className="flex items-center gap-1.5">
          {withAction && <Skeleton className="h-8 w-24 rounded-full" />}
          <Skeleton className="size-8 rounded-full" />
        </div>
      </div>
      <div className={gap}>{children}</div>
    </div>
  );
};

/** Khớp `SectionCard`: `p-4 rounded-2xl`, tiêu đề có viền dưới, thân `mt-4`. */
export const SectionCardSkeleton = ({
  headerRight = false,
  className,
  bodyClassName,
  children,
}: {
  /** Có cụm bên phải tiêu đề (tab, bộ lọc năm, link "Xem chi tiết"). */
  headerRight?: boolean;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}) => (
  <div className={cn("bg-card border-border rounded-2xl border p-4 shadow-2xs", className)}>
    <div className="border-border -mx-4 flex flex-wrap items-center justify-between gap-3 border-b px-4 pb-3">
      <div className="flex items-center gap-2">
        <Skeleton className="size-4 shrink-0 rounded-sm" />
        <Skeleton className="h-4 w-36" />
      </div>
      {headerRight && <Skeleton className="h-4 w-20" />}
    </div>
    <div className={cn("mt-4", bodyClassName)}>{children}</div>
  </div>
);

/** Chú giải kiểu `DonutLegend`: chấm màu + tên bên trái, số bên phải, vạch đứt ngang giữa từng dòng. */
const LegendSkeletonColumn = ({ rows = 4, className }: { rows?: number; className?: string }) => (
  <div className={cn("divide-border/75 w-full divide-y divide-dashed", className)}>
    {Array.from({ length: rows }).map((_, idx) => (
      <div
        key={idx}
        className="flex items-center justify-between gap-3 py-1.5 first:pt-0 last:pb-0"
      >
        <div className="flex min-w-0 items-center gap-2">
          <Skeleton className="size-2.5 shrink-0 rounded-xs" />
          <Skeleton className="h-3 w-20" />
        </div>
        <Skeleton className="h-3 w-14 shrink-0" />
      </div>
    ))}
  </div>
);

export const LegendSkeleton = ({
  rows = 4,
  columns = rows >= 6 ? 2 : 1,
  columnRows,
  compactSplit = false,
  className,
}: {
  rows?: number;
  columns?: 1 | 2;
  /** Số dòng từng cột khi chú giải chia theo nhóm ngữ nghĩa. */
  columnRows?: readonly [number, number];
  compactSplit?: boolean;
  className?: string;
}) => {
  if (columns === 1) return <LegendSkeletonColumn rows={rows} className={className} />;
  return (
    <div className="@container w-full min-w-0">
      <LegendSkeletonColumn
        rows={rows}
        className={cn(className, compactSplit ? "@min-[17rem]:hidden" : "@min-[25rem]:hidden")}
      />
      <div
        className={cn(
          "hidden w-full min-w-0 grid-cols-2",
          compactSplit ? "@min-[17rem]:grid" : "@min-[25rem]:grid",
        )}
      >
        <LegendSkeletonColumn
          rows={columnRows?.[0] ?? Math.ceil(rows / 2)}
          className={cn(className, "min-w-0 pr-4")}
        />
        <LegendSkeletonColumn
          rows={columnRows?.[1] ?? Math.floor(rows / 2)}
          className={cn(className, "border-border min-w-0 border-l border-dashed pl-4")}
        />
      </div>
    </div>
  );
};

/** Vòng donut: vành tròn rỗng tâm (không phải đĩa đặc) để giống biểu đồ thật. */
export const DonutRingSkeleton = ({ className }: { className?: string }) => (
  <div className={cn("relative aspect-square w-40 shrink-0", className)}>
    <Skeleton className="size-full rounded-full" />
    <div className="bg-card absolute inset-[19%] rounded-full" />
  </div>
);

/** Khớp bốn chỉ số tài chính trong thẻ danh mục. */
export const CardMetricGridSkeleton = () => (
  <div className={CARD_METRIC_GRID_CLASS}>
    {Array.from({ length: 4 }).map((_, index) => (
      <div key={index} className="min-w-0">
        <div className="flex items-center gap-1">
          <Skeleton className="size-3 shrink-0 rounded-xs" />
          <Skeleton className="h-3 w-16 max-w-full" />
        </div>
        <Skeleton className="mt-0.5 h-4 w-20 max-w-full" />
      </div>
    ))}
  </div>
);

const BAR_HEIGHTS = ["h-[45%]", "h-[60%]", "h-[50%]", "h-[75%]", "h-[65%]", "h-[90%]"] as const;

/** Vùng biểu đồ cột/đường: các cột cao thấp trên trục, kèm nhãn trục X. `bars` = số mốc (VD 12 tháng). */
export const ChartSkeleton = ({
  bars = 12,
  className = "h-56",
}: {
  bars?: number;
  /** Chiều cao vùng vẽ (lớp `h-*`). */
  className?: string;
}) => (
  <div className={cn("flex items-end gap-2 sm:gap-3", className)}>
    {Array.from({ length: bars }).map((_, idx) => (
      <div key={idx} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
        <Skeleton
          className={cn("w-full max-w-8 rounded-t-md", BAR_HEIGHTS[idx % BAR_HEIGHTS.length])}
        />
        <Skeleton className="h-3 w-full max-w-6" />
      </div>
    ))}
  </div>
);

/** Khớp `FilterToolbar`: ô tìm kiếm + các ô lọc inline (ẩn dưới `lg`, thay bằng nút lọc). */
export const FilterToolbarSkeleton = ({
  filters = 1,
  embedded = false,
}: {
  filters?: number;
  embedded?: boolean;
}) => (
  <div
    className={cn(
      "flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3",
      !embedded && "border-border bg-card rounded-2xl border p-3",
    )}
  >
    <Skeleton
      className={cn("h-9 w-full rounded-full sm:min-w-0 sm:flex-1", embedded && "sm:max-w-sm")}
    />
    {Array.from({ length: filters }).map((_, idx) => (
      <Skeleton key={idx} className="hidden h-9 w-44 rounded-full lg:block" />
    ))}
    {filters > 0 && <Skeleton className="h-9 w-24 shrink-0 rounded-full lg:hidden" />}
  </div>
);

/** Hàng tab dạng viên thuốc (`TabsList` / `SectionTabs`). */
export const TabsSkeleton = ({ tabs = 3 }: { tabs?: number }) => (
  <div className="border-border bg-card inline-flex max-w-full items-center gap-1 overflow-hidden rounded-xl border p-1 shadow-2xs">
    {Array.from({ length: tabs }).map((_, idx) => (
      <Skeleton key={idx} className="h-8 w-24 shrink-0 rounded-full" />
    ))}
  </div>
);
