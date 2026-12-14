import {
  FilterToolbarSkeleton,
  PageSkeleton,
  Skeleton,
  SkeletonStatus,
  TabsSkeleton,
} from "@/shared/components";

/** Khớp thân `DataListView` của màn Lĩnh vực: lưới `IndustryCardList` + thanh `DataPagination`. */
export const IndustryListSkeleton = () => (
  <SkeletonStatus label="Đang tải danh sách lĩnh vực..." className="space-y-3">
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className="border-border bg-card flex flex-col gap-3 rounded-2xl border p-5 shadow-2xs"
        >
          <div className="flex items-start justify-between gap-3">
            <Skeleton className="h-5 w-40 max-w-full" />
            <div className="flex shrink-0 items-center gap-1">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="size-8 rounded-full" />
            </div>
          </div>
          <div className="border-border border-t pt-3">
            <Skeleton className="h-3 w-3/4" />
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

/** Fallback cấp route: khung `SettingsSectionPage` (tiêu đề + nút tạo + tab nhóm Danh mục) + bộ lọc + lưới. */
export const IndustryListPageSkeleton = () => (
  <PageSkeleton actions={1}>
    <div className="space-y-5">
      <TabsSkeleton tabs={5} />
      <div className="space-y-4">
        <FilterToolbarSkeleton filters={1} />
        <IndustryListSkeleton />
      </div>
    </div>
  </PageSkeleton>
);
