import {
  ChartSkeleton,
  OverviewGroupSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
} from "@/shared/components";
import { StructureDonutCardSkeleton } from "./StructureDonutCardSkeleton";

const PILLAR_ROWS = [0, 1, 2] as const;

/** Thân màn 1.3 Kinh Doanh: Doanh thu 3 mảng (3 donut) + Phân bổ khách hàng (biểu đồ đường | 3 dòng mảng). */
export const GeneralDashboardSkeleton = () => (
  <SkeletonStatus label="Đang tải tổng quan kinh doanh..." className="space-y-7">
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        <StructureDonutCardSkeleton legendLayout="below-split" rows={5} />
        <StructureDonutCardSkeleton legendLayout="below-split" rows={5} />
        <StructureDonutCardSkeleton legendLayout="below-split" rows={5} />
      </div>
    </OverviewGroupSkeleton>

    <OverviewGroupSkeleton>
      <SectionCardSkeleton headerRight>
        <div className="grid grid-cols-1 items-center gap-6 pt-1.5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          {/* Tỷ lệ đúng bằng viewBox 680×270 của biểu đồ thật để cao bằng nhau ở mọi bề rộng. */}
          <ChartSkeleton bars={12} className="aspect-[680/270] w-full" />
          <div className="divide-border divide-y">
            {PILLAR_ROWS.map((row) => (
              <div
                key={row}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-2">
                  <Skeleton className="size-2.5 shrink-0 rounded-xs" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-3 w-28" />
              </div>
            ))}
          </div>
        </div>
      </SectionCardSkeleton>
    </OverviewGroupSkeleton>
  </SkeletonStatus>
);
