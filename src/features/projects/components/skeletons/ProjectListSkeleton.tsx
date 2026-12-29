import { PageSkeleton, Skeleton, SkeletonStatus, TabsSkeleton } from "@/shared/components";

/** Khớp chế độ danh sách: lưới `ProjectCardList` + thanh `DataPagination`. */
export const ProjectCardGridSkeleton = () => (
  <SkeletonStatus label="labels.projects.loadingProjectList" className="space-y-3">
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div
          key={idx}
          className="border-border bg-card flex flex-col gap-4 rounded-2xl border p-5 shadow-2xs"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <Skeleton className="size-10 shrink-0 rounded-xl" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-5 w-44 max-w-full" />
                <Skeleton className="h-3 w-32" />
              </div>
            </div>
            <Skeleton className="size-8 shrink-0 rounded-full" />
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-3 w-20" />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <Skeleton className="h-3 w-10" />
              <Skeleton className="h-3 w-24" />
            </div>
            <Skeleton className="h-2 w-full rounded-full" />
          </div>

          <div className="border-border mt-auto grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-4">
            {Array.from({ length: 4 }).map((__, metricIdx) => (
              <div key={metricIdx} className="min-w-0 space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-20" />
              </div>
            ))}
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

/** Khớp `ProjectKanbanBoard`: 5 cột trạng thái, mỗi cột 2 thẻ cao `h-44` như lúc cột tự tải. */
export const ProjectKanbanSkeleton = () => (
  <SkeletonStatus
    label="labels.projects.loadingProjectKanbanBoard"
    className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5"
  >
    {Array.from({ length: 5 }).map((_, idx) => (
      <div key={idx} className="border-border bg-muted/30 flex flex-col rounded-2xl border p-3.5">
        <div className="mb-3 flex items-center justify-between gap-2 px-1">
          <Skeleton className="h-6 w-28 rounded-full" />
          <Skeleton className="h-5 w-7 rounded-full" />
        </div>
        <div className="space-y-3">
          <Skeleton className="h-44 rounded-xl" />
          <Skeleton className="h-44 rounded-xl" />
        </div>
      </div>
    ))}
  </SkeletonStatus>
);

/**
 * Fallback cấp route (dùng cho cả Dự án và Dự án Chuyển Đổi Số): tiêu đề + 2 nút + tab nhóm Danh mục +
 * thanh tìm/lọc/đổi chế độ xem + lưới thẻ (chế độ mặc định).
 */
export const ProjectListPageSkeleton = () => (
  <PageSkeleton actions={2}>
    <div className="space-y-5">
      <TabsSkeleton tabs={6} />
      <div className="space-y-4">
        <div className="border-border bg-card flex flex-col gap-2.5 rounded-2xl border p-3 sm:flex-row sm:items-center sm:gap-3">
          <Skeleton className="h-9 w-full rounded-full sm:w-60" />
          <div className="flex items-center justify-between gap-2 sm:contents">
            <Skeleton className="h-9 w-24 shrink-0 rounded-full" />
            <Skeleton className="h-9 w-20 shrink-0 rounded-full sm:ml-auto" />
          </div>
        </div>
        <ProjectCardGridSkeleton />
      </div>
    </div>
  </PageSkeleton>
);
