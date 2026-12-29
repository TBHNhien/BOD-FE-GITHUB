import {
  ChartSkeleton,
  OverviewGroupSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
} from "@/shared/components";
import { StructureDonutCardSkeleton } from "./StructureDonutCardSkeleton";

const DOC_GROUPS = [0, 1] as const;
const DOC_ROWS = [0, 1] as const;

/** Thân màn 1.1 Điều Hành: Tài chính (3 donut) + Kế toán (biểu đồ cột | hồ sơ kế toán). */
export const ExecutiveDashboardSkeleton = () => (
  <SkeletonStatus label="labels.dashboard.loadingExecutiveOverview" className="space-y-7">
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        <StructureDonutCardSkeleton rows={4} />
        <StructureDonutCardSkeleton rows={4} />
        <StructureDonutCardSkeleton rows={5} />
      </div>
    </OverviewGroupSkeleton>

    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <SectionCardSkeleton>
          <div className="space-y-3 pt-1.5">
            <ChartSkeleton bars={12} className="mx-auto h-60 max-w-2xl" />
            <div className="flex justify-center gap-4">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
        </SectionCardSkeleton>

        <SectionCardSkeleton className="h-full">
          <div className="max-h-80 space-y-4 overflow-hidden">
            {DOC_GROUPS.map((group) => (
              <div key={group} className="space-y-2">
                <div className="border-border border-b pb-1.5">
                  <Skeleton className="h-4 w-32" />
                </div>
                <div className="divide-border/60 divide-y divide-dashed">
                  {DOC_ROWS.map((row) => (
                    <div
                      key={row}
                      className="flex flex-wrap items-center justify-between gap-3 py-2 first:pt-0 last:pb-0"
                    >
                      <div className="flex min-w-0 flex-1 basis-52 items-start gap-2.5">
                        <Skeleton className="mt-0.5 size-4 shrink-0 rounded-sm" />
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <Skeleton className="h-3.5 w-3/4" />
                          <Skeleton className="h-3 w-1/2" />
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <Skeleton className="h-8 w-24 rounded-full" />
                        <Skeleton className="h-8 w-24 rounded-full" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SectionCardSkeleton>
      </div>
    </OverviewGroupSkeleton>
  </SkeletonStatus>
);
