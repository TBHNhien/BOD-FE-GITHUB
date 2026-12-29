import {
  ChartSkeleton,
  OverviewGroupSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
} from "@/shared/components";
import { StructureDonutCardSkeleton } from "./StructureDonutCardSkeleton";

const PILLAR_ROWS = [0, 1, 2] as const;

/** Thân màn 1.3 Kinh Doanh: Doanh thu 3 mảng (3 donut) + 2 biểu đồ đường Khách hàng & Account Subsystem. */
export const GeneralDashboardSkeleton = () => (
  <SkeletonStatus label="labels.dashboard.loadingBusinessOverview" className="space-y-7">
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        <StructureDonutCardSkeleton legendLayout="below-split" rows={5} />
        <StructureDonutCardSkeleton legendLayout="below-split" rows={5} />
        <StructureDonutCardSkeleton legendLayout="below-split" rows={5} />
      </div>
    </OverviewGroupSkeleton>

    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {[0, 1].map((cardIdx) => (
          <SectionCardSkeleton key={cardIdx} headerRight className="h-full">
            <div className="flex flex-col gap-4 pt-1">
              <ChartSkeleton bars={12} className="mx-auto aspect-[640/276] w-full max-w-2xl" />
              <div className="border-border divide-border/75 divide-y divide-dashed border-t pt-3">
                {PILLAR_ROWS.map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-center gap-2">
                      <Skeleton className="size-2.5 shrink-0 rounded-xs" />
                      <Skeleton className="h-3 w-28" />
                    </div>
                    <Skeleton className="h-3 w-24" />
                  </div>
                ))}
              </div>
            </div>
          </SectionCardSkeleton>
        ))}
      </div>
    </OverviewGroupSkeleton>
  </SkeletonStatus>
);
