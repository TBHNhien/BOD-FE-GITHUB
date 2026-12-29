import { PageSkeleton, Skeleton, SkeletonStatus, TabsSkeleton } from "@/shared/components";

/**
 * Khớp phần phân tích của màn Sản phẩm: 3 thẻ KPI (`ProductAnalyticsKpiCards`) → tiêu đề + lưới thẻ
 * sản phẩm (`ProductComparisonChart`) → 2 thẻ phân bổ (`ProductBreakdownGrid`).
 */
export const ProductAnalyticsSkeleton = () => (
  <SkeletonStatus label="labels.products.loadingProductAnalytics" className="space-y-6">
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div key={idx} className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="size-8 shrink-0 rounded-lg" />
          </div>
          <Skeleton className="mt-2 h-7 w-28" />
          <Skeleton className="mt-2 h-3 w-40 max-w-full" />
        </div>
      ))}
    </div>

    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div className="min-w-0 space-y-2">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-3 w-64 max-w-full" />
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          {Array.from({ length: 3 }).map((_, idx) => (
            <Skeleton key={idx} className="h-8 w-20 rounded-full" />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="border-border bg-card @container flex h-full flex-col gap-4 rounded-2xl border p-5 shadow-2xs"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-3 w-6" />
              </div>
              <Skeleton className="h-6 w-48 max-w-full" />
              <Skeleton className="h-3 w-32" />
            </div>
            <div className="grid grid-cols-1 gap-4 @min-[26rem]:grid-cols-2 @min-[26rem]:gap-0">
              {Array.from({ length: 2 }).map((__, metricIdx) => (
                <div key={metricIdx} className="min-w-0 space-y-2 @min-[26rem]:pr-4">
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-7 w-28" />
                  <Skeleton className="h-3 w-32 max-w-full" />
                </div>
              ))}
            </div>
            <div className="border-border mt-auto flex items-center justify-between gap-3 border-t pt-3">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {Array.from({ length: 2 }).map((_, idx) => (
        <div key={idx} className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="mt-2 h-3 w-56 max-w-full" />
          <div className="mt-4 space-y-2">
            {Array.from({ length: 4 }).map((__, rowIdx) => (
              <div key={rowIdx} className="space-y-1.5 px-2.5 py-2">
                <div className="flex items-center justify-between gap-2">
                  <Skeleton className="h-3 w-28" />
                  <Skeleton className="h-3 w-16" />
                </div>
                <Skeleton className="h-2 w-full rounded-full" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </SkeletonStatus>
);

/** Fallback cấp route: tiêu đề + (bộ chọn kỳ, nút tạo) + tab nhóm Danh mục + thanh tìm/lọc + phân tích. */
export const ProductListPageSkeleton = () => (
  <PageSkeleton actions={2}>
    <div className="space-y-5">
      <TabsSkeleton tabs={6} />
      <div className="space-y-6">
        {/* Thanh lọc màn này luôn là ô tìm + nút "Bộ lọc" (không có ô lọc inline). */}
        <div className="border-border bg-card flex flex-col gap-2.5 rounded-2xl border p-3 sm:flex-row sm:items-center sm:gap-3">
          <Skeleton className="h-9 w-full rounded-full sm:w-60" />
          <Skeleton className="h-9 w-24 shrink-0 rounded-full" />
        </div>
        <ProductAnalyticsSkeleton />
      </div>
    </div>
  </PageSkeleton>
);
