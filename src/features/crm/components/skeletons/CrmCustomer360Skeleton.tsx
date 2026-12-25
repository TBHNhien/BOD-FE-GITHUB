import { SectionCardSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";
import { CompanyContactsSkeleton } from "@/features/partners";
import { CrmKeyValueRowsSkeleton, CrmKpiCardsSkeleton, times } from "./CrmSkeletonParts";

/** Khách hàng 360: 4 KPI → 5 tab → hồ sơ công ty → danh bạ người liên hệ. */
export const CrmCustomer360Skeleton = () => (
  <SkeletonStatus label="Đang tải hồ sơ khách hàng..." className="space-y-6">
    <CrmKpiCardsSkeleton
      count={4}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    />

    <div>
      <div className="border-border bg-card inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl border p-1 shadow-2xs">
        {times(5).map((idx) => (
          <Skeleton key={idx} className="h-8 w-28 rounded-full" />
        ))}
      </div>
      <div className="mt-6 space-y-6">
        <SectionCardSkeleton>
          <CrmKeyValueRowsSkeleton rows={10} />
        </SectionCardSkeleton>
        <CompanyContactsSkeleton />
      </div>
    </div>
  </SkeletonStatus>
);
