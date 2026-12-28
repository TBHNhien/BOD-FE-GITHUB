import type { ReactNode } from "react";
import { Skeleton, TabsSkeleton } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

/**
 * Khối hình dùng chung cho skeleton CRM — chỉ là hình, KHÔNG có `role="status"`;
 * skeleton từng màn bọc chúng trong một `SkeletonStatus`.
 */

export const times = (count: number) => Array.from({ length: count }, (_, idx) => idx);

/** Khớp hàng `CrmKpiCard`; `className` = lớp lưới chép nguyên từ màn thật. */
export const CrmKpiCardsSkeleton = ({ count, className }: { count: number; className: string }) => (
  <div className={className}>
    {times(count).map((idx) => (
      <div
        key={idx}
        className="bg-card border-border flex flex-col items-start rounded-2xl border px-4 py-3.5 shadow-2xs"
      >
        <Skeleton className="h-4 w-28" />
        <Skeleton className="mt-2 h-7.5 w-24" />
      </div>
    ))}
  </div>
);

/** Khớp `CrmCardHeading`: icon + tên + khách hàng. */
export const CrmCardHeadingSkeleton = () => (
  <div className="flex min-w-0 flex-1 items-start gap-3">
    <Skeleton className="mt-0.5 size-6 shrink-0" />
    <div className="min-w-0 flex-1 space-y-1">
      <Skeleton className="h-5.5 w-48 max-w-full" />
      <Skeleton className="h-4 w-36 max-w-full" />
    </div>
  </div>
);

/** Khớp `FilterToolbar` chỉ có ô tìm + nút lọc luôn hiện (không có bộ lọc inline), tuỳ chọn `ViewModeToggle`. */
export const CrmToolbarSkeleton = ({ viewToggle = false }: { viewToggle?: boolean }) => (
  <div className="border-border bg-card flex flex-col gap-2.5 rounded-2xl border p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
    <div className="flex flex-col gap-2.5 sm:flex-1 sm:flex-row sm:flex-wrap sm:items-center">
      <Skeleton className="h-9 w-full rounded-full sm:w-60" />
      <div className="flex items-center justify-between gap-2 sm:contents">
        <Skeleton className="h-9 w-24 shrink-0 rounded-full" />
        {viewToggle && <Skeleton className="h-9 w-36 shrink-0 rounded-full sm:ml-auto" />}
      </div>
    </div>
  </div>
);

/** Khớp `DataPagination`. */
export const CrmPaginationSkeleton = () => (
  <div className="border-border bg-card flex flex-col gap-3 rounded-2xl border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
    <Skeleton className="h-4 w-40" />
    <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-end sm:gap-2">
      <Skeleton className="h-8 w-28 shrink-0" />
      <div className="flex shrink-0 items-center gap-2 sm:gap-1.5">
        <Skeleton className="size-8 rounded-full sm:w-20" />
        <Skeleton className="h-8 w-12 rounded-full" />
        <Skeleton className="size-8 rounded-full sm:w-20" />
      </div>
    </div>
  </div>
);

/** Khớp `CrmKeyValueList`: mỗi dòng nhãn trái — giá trị phải, có vạch chia. */
export const CrmKeyValueRowsSkeleton = ({ rows }: { rows: number }) => (
  <div className="divide-border divide-y">
    {times(rows).map((idx) => (
      <div key={idx} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
        <Skeleton className="h-5 w-24 shrink-0" />
        <Skeleton className={cn("h-5", idx % 2 === 0 ? "w-32" : "w-24")} />
      </div>
    ))}
  </div>
);

/** Dòng liên kết trong card: tên (kèm dòng phụ khi `withSubtitle`) bên trái, số tiền + nhãn bên phải. */
export const CrmLinkRowsSkeleton = ({
  rows,
  withSubtitle = false,
}: {
  rows: number;
  withSubtitle?: boolean;
}) => (
  <div className="divide-border divide-y">
    {times(rows).map((idx) => (
      <div
        key={idx}
        className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
      >
        <div className="min-w-0 space-y-0.5">
          <Skeleton className="h-5 w-44 max-w-full" />
          {withSubtitle && <Skeleton className="h-4 w-24" />}
        </div>
        <div className="flex items-center gap-3">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      </div>
    ))}
  </div>
);

/** Khớp thân `SettingsSectionPage` của nhóm Quản Lý CRM: hàng tab (Tiềm năng / Cơ hội / Khách hàng) + nội dung. */
export const CrmSettingsSkeleton = ({ children }: { children: ReactNode }) => (
  <div className="space-y-5">
    <div className="pb-0.5">
      <TabsSkeleton tabs={4} />
    </div>
    <div className="space-y-5">{children}</div>
  </div>
);

/**
 * Khớp khung `Page` cho màn có breadcrumb và/hoặc cụm nút bọc trong một `div`
 * (nút nằm ngang cả trên mobile, header có `sm:py-2` vì dính) — `PageSkeleton` chung chưa có hai thứ này.
 */
export const CrmPageShellSkeleton = ({
  breadcrumb = false,
  withIcon = false,
  actions = 0,
  children,
}: {
  breadcrumb?: boolean;
  withIcon?: boolean;
  /** Số nút hành động xếp ngang bên phải tiêu đề. */
  actions?: number;
  children: ReactNode;
}) => (
  <div className="min-w-0 space-y-6">
    {breadcrumb && <Skeleton className="h-4 w-72 max-w-full" />}
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between",
        actions > 0 && "sm:py-2",
      )}
    >
      <div className="flex min-w-60 flex-1 items-center gap-3">
        {withIcon && <Skeleton className="size-8 shrink-0 rounded-lg" />}
        <Skeleton className="h-8 w-56 max-w-full" />
      </div>
      {actions > 0 && (
        <div className="flex flex-wrap items-center gap-2.5">
          {times(actions).map((idx) => (
            <Skeleton key={idx} className="h-9 w-28 rounded-full" />
          ))}
        </div>
      )}
    </div>
    <div className="min-w-0">{children}</div>
  </div>
);
