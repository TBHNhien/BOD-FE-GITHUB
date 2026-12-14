import { Skeleton, SkeletonStatus } from "@/shared/components";
import { CrmPaginationSkeleton, CrmToolbarSkeleton, times } from "./CrmSkeletonParts";

export const CrmClosedWonCardsSkeleton = () => (
  <SkeletonStatus label="Đang tải danh sách chốt thắng..." className="space-y-5">
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {times(6).map((idx) => (
        <div
          key={idx}
          className="border-border bg-card @container space-y-3 rounded-2xl border p-5 shadow-2xs"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-1">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-5.5 w-48 max-w-full" />
              <Skeleton className="h-4 w-40 max-w-full" />
              <Skeleton className="h-4 w-32 max-w-full" />
            </div>
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>
          <div className="border-border/70 grid grid-cols-2 gap-3 border-t pt-3 @min-[24rem]:grid-cols-3">
            {times(3).map((cell) => (
              <div key={cell} className="min-w-0 space-y-0.5">
                <Skeleton className="h-4 w-14" />
                <Skeleton className="h-5 w-20 max-w-full" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
    <CrmPaginationSkeleton />
  </SkeletonStatus>
);

export const CrmClosedWonListSkeleton = () => (
  <div className="space-y-6">
    <CrmToolbarSkeleton />
    <CrmClosedWonCardsSkeleton />
  </div>
);
