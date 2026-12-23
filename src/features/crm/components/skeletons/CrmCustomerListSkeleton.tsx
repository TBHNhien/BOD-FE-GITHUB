import { Skeleton, SkeletonStatus } from "@/shared/components";
import {
  CrmKpiCardsSkeleton,
  CrmPaginationSkeleton,
  CrmToolbarSkeleton,
  times,
} from "./CrmSkeletonParts";

const PortfolioShape = () => (
  <div className="space-y-6">
    <CrmKpiCardsSkeleton
      count={4}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    />

    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {times(6).map((idx) => (
          <div
            key={idx}
            className="border-border bg-card @container space-y-3 rounded-2xl border p-5 shadow-2xs"
          >
            <div className="flex flex-col gap-3 @min-[28rem]:flex-row @min-[28rem]:items-start @min-[28rem]:justify-between">
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <Skeleton className="mt-0.5 size-10 shrink-0 rounded-xl" />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <Skeleton className="h-5.5 w-44 max-w-full" />
                  <Skeleton className="h-4 w-36 max-w-full" />
                </div>
              </div>
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 @min-[28rem]:flex-col @min-[28rem]:items-end">
                <Skeleton className="h-6 w-24 rounded-full" />
                <div className="flex flex-wrap justify-end gap-2">
                  <Skeleton className="h-8 w-16 rounded-full" />
                  <Skeleton className="h-8 w-16 rounded-full" />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-8 w-32" />
              </div>
              <div className="border-border/70 grid grid-cols-3 gap-3 border-t pt-3">
                {times(3).map((cell) => (
                  <div key={cell} className="min-w-0 space-y-0.5">
                    <Skeleton className="h-4 w-16 max-w-full" />
                    <Skeleton className="h-5 w-8" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <CrmPaginationSkeleton />
    </div>
  </div>
);

/** Vùng dưới thanh lọc của màn Khách hàng: 4 KPI → lưới thẻ khách hàng 2 cột → phân trang. */
export const CrmCustomerPortfolioSkeleton = () => (
  <SkeletonStatus label="Đang tải danh sách khách hàng...">
    <PortfolioShape />
  </SkeletonStatus>
);

/** Cả thân màn Khách hàng: thanh lọc → KPI → lưới thẻ → phân trang. */
export const CrmCustomerListSkeleton = () => (
  <SkeletonStatus label="Đang tải danh sách khách hàng..." className="space-y-6">
    <CrmToolbarSkeleton />
    <PortfolioShape />
  </SkeletonStatus>
);
