import { FilterToolbarSkeleton, PageSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";

/** Khớp lưới `SaasCategoryCardList` (không phân trang). */
export const SaasCategoryListSkeleton = () => (
  <SkeletonStatus
    label="Đang tải danh sách gói MebiOS..."
    className="grid grid-cols-1 gap-4 lg:grid-cols-2"
  >
    {Array.from({ length: 6 }).map((_, idx) => (
      <div
        key={idx}
        className="border-border bg-card flex flex-col gap-3 rounded-2xl border p-5 shadow-2xs"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-2">
            <Skeleton className="h-5 w-40 max-w-full" />
            <Skeleton className="h-3 w-24" />
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="size-8 rounded-full" />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="h-3 w-20" />
        </div>
        <div className="border-border border-t pt-3">
          <Skeleton className="h-3 w-3/4" />
        </div>
      </div>
    ))}
  </SkeletonStatus>
);

/** Fallback cấp route: màn này không thuộc nhóm tab nào nên chỉ có tiêu đề + nút tạo + bộ lọc + lưới. */
export const SaasCategoryListPageSkeleton = () => (
  <PageSkeleton actions={1}>
    <div className="space-y-4">
      <FilterToolbarSkeleton filters={1} />
      <SaasCategoryListSkeleton />
    </div>
  </PageSkeleton>
);
