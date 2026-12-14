import { FilterToolbarSkeleton, PageSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";

/** Khớp thân `DataListView` của Nhật ký hệ thống: lưới `AuditLogCardList` + thanh `DataPagination`. */
export const AuditLogListSkeleton = () => (
  <SkeletonStatus label="Đang tải nhật ký hệ thống..." className="space-y-3">
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div key={idx} className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-5 w-40 max-w-full" />
              <Skeleton className="h-4 w-48 max-w-full" />
              <Skeleton className="h-3 w-full" />
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="size-8 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>

    <div className="border-border bg-card flex flex-col gap-3 rounded-2xl border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <Skeleton className="h-4 w-44" />
      <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-end">
        <Skeleton className="h-8 w-28 rounded-full" />
        <div className="flex shrink-0 items-center gap-2 sm:gap-1.5">
          <Skeleton className="size-8 rounded-full sm:w-20" />
          <Skeleton className="h-8 w-12 rounded-full" />
          <Skeleton className="size-8 rounded-full sm:w-20" />
        </div>
      </div>
    </div>
  </SkeletonStatus>
);

/** Fallback cấp route: nhóm Nhật ký chỉ có một màn nên không có hàng tab, cũng không có nút hành động. */
export const AuditLogListPageSkeleton = () => (
  <PageSkeleton>
    <div className="space-y-4">
      <FilterToolbarSkeleton filters={1} />
      <AuditLogListSkeleton />
    </div>
  </PageSkeleton>
);
