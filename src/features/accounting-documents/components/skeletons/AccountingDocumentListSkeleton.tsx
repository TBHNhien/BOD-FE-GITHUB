import {
  FilterToolbarSkeleton,
  PageSkeleton,
  Skeleton,
  SkeletonStatus,
  TabsSkeleton,
} from "@/shared/components";

const GRID_CLASS = "grid grid-cols-1 gap-4 lg:grid-cols-2";

/** Khớp lưới thẻ hồ sơ ở tab "Hồ sơ": icon + tên/tệp/thông tin + menu, hàng dưới là trạng thái + nút xem. */
export const AccountingDocumentGridSkeleton = () => (
  <SkeletonStatus
    label="labels.accountingDocuments.loadingAccountingRecords"
    className={GRID_CLASS}
  >
    {Array.from({ length: 6 }).map((_, idx) => (
      <div
        key={idx}
        className="bg-card border-border flex flex-col gap-3 rounded-2xl border p-5 shadow-2xs"
      >
        <div className="flex items-start gap-3">
          <Skeleton className="mt-0.5 size-4 shrink-0 rounded-sm" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
            <Skeleton className="h-3 w-2/3" />
          </div>
          <Skeleton className="size-8 shrink-0 rounded-full" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-8 w-24 rounded-full" />
        </div>
      </div>
    ))}
  </SkeletonStatus>
);

/** Khớp lưới thẻ ở tab "Danh mục": icon + tên/thứ tự + trạng thái + menu trên một hàng. */
export const AccountingCategoryGridSkeleton = () => (
  <SkeletonStatus label="labels.accountingDocuments.loadingRecordCategories" className={GRID_CLASS}>
    {Array.from({ length: 4 }).map((_, idx) => (
      <div
        key={idx}
        className="bg-card border-border flex items-start gap-3 rounded-2xl border p-5 shadow-2xs"
      >
        <Skeleton className="mt-0.5 size-4 shrink-0 rounded-sm" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-4 w-40 max-w-full" />
          <Skeleton className="h-3 w-28" />
        </div>
        <Skeleton className="h-6 w-20 shrink-0 rounded-full" />
        <Skeleton className="size-8 shrink-0 rounded-full" />
      </div>
    ))}
  </SkeletonStatus>
);

/** Fallback cấp route (tab mặc định "Hồ sơ"): tab nhóm + tab Hồ sơ/Danh mục + tab danh mục dạng gạch + bộ lọc + lưới. */
export const AccountingDocumentListPageSkeleton = () => (
  <PageSkeleton actions={2}>
    <div className="space-y-5">
      <TabsSkeleton tabs={4} />
      <TabsSkeleton tabs={2} />
      <div className="flex h-9 max-w-full items-center gap-5 overflow-hidden">
        {Array.from({ length: 4 }).map((_, idx) => (
          <Skeleton key={idx} className="h-4 w-20 shrink-0" />
        ))}
      </div>
      <div className="space-y-4">
        <FilterToolbarSkeleton filters={1} />
        <AccountingDocumentGridSkeleton />
      </div>
    </div>
  </PageSkeleton>
);
