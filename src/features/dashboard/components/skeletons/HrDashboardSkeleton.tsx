import {
  DonutRingSkeleton,
  LegendSkeleton,
  OverviewGroupSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
} from "@/shared/components";

/** Khớp `HrDonutCard` (bố cục riêng): vòng `w-40` ở trên, chú giải (cả chỉ số phụ) chia 2 cột bên dưới. */
const HrDonutCardSkeleton = ({ rowsPerColumn }: { rowsPerColumn: number }) => (
  <SectionCardSkeleton className="h-full">
    <div className="@container">
      <div className="flex flex-col items-center gap-4">
        <DonutRingSkeleton />
        <div className="grid w-full grid-cols-1 gap-x-4 gap-y-2 @min-[17rem]:grid-cols-2">
          <LegendSkeleton rows={rowsPerColumn} />
          <LegendSkeleton rows={rowsPerColumn} />
        </div>
      </div>
    </div>
  </SectionCardSkeleton>
);

/** Thân màn 1.2 Nhân Sự: Cơ cấu (3 donut) + Sơ đồ tổ chức. */
export const HrDashboardSkeleton = () => (
  <SkeletonStatus label="Đang tải tổng quan nhân sự..." className="space-y-7">
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        <HrDonutCardSkeleton rowsPerColumn={2} />
        <HrDonutCardSkeleton rowsPerColumn={3} />
        <HrDonutCardSkeleton rowsPerColumn={1} />
      </div>
    </OverviewGroupSkeleton>

    <OverviewGroupSkeleton>
      <div className="bg-card border-border rounded-2xl border p-4 shadow-2xs">
        {/* Không tiêu đề (trùng tên nhóm), chỉ cụm zoom bên phải. */}
        <div className="mb-3 flex justify-end">
          <Skeleton className="h-8 w-40 rounded-full" />
        </div>
        {/* Cây tổ chức phụ thuộc dữ liệu: chỉ phác nút gốc, nút điều hành và một hàng thẻ đơn vị. */}
        <div className="flex min-h-56 flex-col items-center gap-4">
          <Skeleton className="h-8 w-40 rounded-xl" />
          <Skeleton className="h-8 w-48 max-w-full rounded-xl" />
          <div className="grid w-full max-w-2xl grid-cols-3 gap-4">
            <Skeleton className="h-20 rounded-xl" />
            <Skeleton className="h-20 rounded-xl" />
            <Skeleton className="h-20 rounded-xl" />
          </div>
        </div>
      </div>
    </OverviewGroupSkeleton>
  </SkeletonStatus>
);
