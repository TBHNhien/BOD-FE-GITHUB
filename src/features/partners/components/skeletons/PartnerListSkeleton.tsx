import { FilterToolbarSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";

const times = (count: number) => Array.from({ length: count }, (_, idx) => idx);

const CardsShape = () => (
  <div className="space-y-3">
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {times(6).map((idx) => (
        <div key={idx} className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-1">
              <Skeleton className="h-5 w-44 max-w-full" />
              <Skeleton className="h-3 w-24" />
            </div>
            <Skeleton className="h-6 w-24 shrink-0 rounded-full" />
          </div>

          <div className="mt-3 space-y-1.5">
            {times(2).map((line) => (
              <div key={line} className="flex items-start gap-1.5">
                <Skeleton className="mt-0.5 size-3.5 shrink-0" />
                <div className="min-w-0 flex-1 space-y-1">
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-3 w-3/5" />
                </div>
              </div>
            ))}
          </div>

          <div className="border-border mt-3 space-y-1.5 border-t pt-3">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-4 w-44 max-w-full" />
            <Skeleton className="h-4 w-28" />
          </div>
        </div>
      ))}
    </div>

    {/* Khớp `DataPagination`. */}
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
  </div>
);

/** Lưới thẻ đối tác 2 cột + phân trang — thay vùng danh sách của `DataListView` (màn thật là thẻ, không phải bảng). */
export const PartnerCardsSkeleton = () => (
  <SkeletonStatus label="labels.partners.loadingPartnerList">
    <CardsShape />
  </SkeletonStatus>
);

/** Cả thân màn Đối tác: thanh lọc (tìm + sắp xếp inline từ `lg`) → lưới thẻ → phân trang. */
export const PartnerListSkeleton = () => (
  <SkeletonStatus label="labels.partners.loadingPartnerList" className="space-y-4">
    <FilterToolbarSkeleton filters={1} />
    <CardsShape />
  </SkeletonStatus>
);
