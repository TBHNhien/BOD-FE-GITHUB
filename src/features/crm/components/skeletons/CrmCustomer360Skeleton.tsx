import { SectionCardSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";
import { CrmKeyValueRowsSkeleton, CrmKpiCardsSkeleton, times } from "./CrmSkeletonParts";

/** Khách hàng 360: 4 KPI doanh thu → hàng 5 tab (xuống dòng trên mobile) → card hồ sơ (tab mặc định). */
export const CrmCustomer360Skeleton = () => (
  <SkeletonStatus label="Đang tải hồ sơ khách hàng..." className="space-y-6">
    <CrmKpiCardsSkeleton
      count={4}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    />

    <div className="flex flex-col gap-2">
      <div className="border-border bg-card inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl border p-1 shadow-2xs">
        {times(5).map((idx) => (
          <Skeleton key={idx} className="h-8 w-28 rounded-full" />
        ))}
      </div>
      <SectionCardSkeleton className="mt-6">
        <CrmKeyValueRowsSkeleton rows={11} />
      </SectionCardSkeleton>
    </div>
  </SkeletonStatus>
);
