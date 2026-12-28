import { Skeleton, SkeletonStatus } from "@/shared/components";
import {
  CrmCardHeadingSkeleton,
  CrmPaginationSkeleton,
  CrmToolbarSkeleton,
  times,
} from "./CrmSkeletonParts";

export const CrmClosedWonCardsSkeleton = () => (
  <SkeletonStatus label="Đang tải danh sách chốt thắng..." className="space-y-5">
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {times(6).map((idx) => (
        <div
          key={idx}
          className="border-border bg-card border-t-brand/50 @container flex flex-col gap-3.5 rounded-2xl border border-t-2 p-5 shadow-2xs"
        >
          <div className="flex flex-col gap-2 @min-[28rem]:flex-row @min-[28rem]:items-start @min-[28rem]:justify-between @min-[28rem]:gap-3">
            <CrmCardHeadingSkeleton />
            <div className="flex shrink-0 flex-col gap-0.5 @min-[28rem]:items-end">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-6 w-24" />
            </div>
          </div>
          <div className="border-border/70 mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-3">
            <div className="flex items-center gap-2">
              <Skeleton className="size-7 rounded-full" />
              <Skeleton className="h-4 w-28" />
            </div>
            <div className="flex items-center gap-3">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-5.5 w-18 rounded-full" />
              <Skeleton className="h-4 w-16" />
            </div>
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
