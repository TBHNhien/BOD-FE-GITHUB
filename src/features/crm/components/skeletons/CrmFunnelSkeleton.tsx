import {
  ChartSkeleton,
  DonutRingSkeleton,
  LegendSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
} from "@/shared/components";
import { times } from "./CrmSkeletonParts";

// Cùng số với TIER_INSETS của CrmConversionFunnel (file đó là client module nên không import hằng số sang đây được).
const TIER_INSETS = [
  [0, 6],
  [7, 13],
  [14, 20],
] as const;

const FunnelShape = () => (
  <div className="space-y-5">
    <div className="mx-auto w-full max-w-xl space-y-2">
      {TIER_INSETS.map(([top, bottom]) => (
        <Skeleton
          key={top}
          className="h-16 rounded-none"
          style={{
            clipPath: `polygon(${top}% 0, ${100 - top}% 0, ${100 - bottom}% 100%, ${bottom}% 100%)`,
          }}
        />
      ))}
    </div>
    <div className="border-border grid grid-cols-1 gap-3 border-t pt-4 sm:grid-cols-3">
      {times(3).map((idx) => (
        <div key={idx} className="flex min-w-0 flex-col items-center gap-1">
          <Skeleton className="h-4 w-20 max-w-full" />
          <Skeleton className="h-7 w-12" />
        </div>
      ))}
    </div>
  </div>
);

const TrendShape = () => (
  <div className="flex flex-col gap-4">
    <ChartSkeleton
      bars={12}
      className="mx-auto h-72.5 w-full max-w-2xl sm:aspect-[640/290] sm:h-auto"
    />
    <div className="border-border grid grid-cols-1 gap-2 border-t pt-3 sm:grid-cols-3">
      {times(3).map((idx) => (
        <div key={idx} className="flex items-center justify-between gap-2 py-1">
          <div className="flex items-center gap-1.5">
            <Skeleton className="size-2.5 shrink-0 rounded-xs" />
            <Skeleton className="h-3 w-16" />
          </div>
          <Skeleton className="h-3 w-14" />
        </div>
      ))}
    </div>
  </div>
);

const DonutShape = () => (
  <div className="flex flex-col items-center gap-4">
    <div className="mx-auto w-40 shrink-0">
      <DonutRingSkeleton className="w-full" />
    </div>
    <div className="border-border w-full border-t pt-3">
      <LegendSkeleton rows={4} columns={2} />
    </div>
  </div>
);

const PriorityRowsShape = () => (
  <div className="divide-border divide-y">
    {times(5).map((idx) => (
      <div key={idx} className="py-2 first:pt-0 last:pb-0">
        <div className="flex items-center justify-between gap-3 px-3 py-2.5">
          <div className="flex min-w-0 items-center gap-3">
            <Skeleton className="h-5 w-4 shrink-0" />
            <div className="min-w-0 space-y-0.5">
              <Skeleton className="h-5 w-40 max-w-full" />
              <Skeleton className="h-4 w-28" />
            </div>
          </div>
          <Skeleton className="h-6 w-16 shrink-0 rounded-full" />
        </div>
      </div>
    ))}
  </div>
);

/** Thân card "xu hướng theo tháng" khi 12 truy vấn tháng còn chạy. */
export const CrmTrendChartSkeleton = () => (
  <SkeletonStatus label="labels.crm.loadingTrendChart">
    <TrendShape />
  </SkeletonStatus>
);

/** Thân một card donut trạng thái (`StageDonutCard`). */
export const CrmDonutSkeleton = () => (
  <SkeletonStatus label="labels.crm.loadingStatusBreakdown">
    <DonutShape />
  </SkeletonStatus>
);

/** Thân card "tiềm năng ưu tiên": danh sách dòng, không phải lưới thẻ. */
export const CrmPriorityLeadsSkeleton = () => (
  <SkeletonStatus label="labels.crm.loadingPriorityLeads">
    <PriorityRowsShape />
  </SkeletonStatus>
);

/** 6.1 Tổng Quan CRM: phễu (2/5) + xu hướng (3/5) → 3 donut trạng thái → danh sách tiềm năng ưu tiên. */
export const CrmFunnelSkeleton = () => (
  <SkeletonStatus label="labels.crm.loadingCustomerOverview" className="space-y-6">
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
      <SectionCardSkeleton className="h-full xl:col-span-5">
        <FunnelShape />
      </SectionCardSkeleton>
      <SectionCardSkeleton className="h-full xl:col-span-7">
        <TrendShape />
      </SectionCardSkeleton>
    </div>

    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {times(3).map((idx) => (
        <SectionCardSkeleton key={idx} className="h-full">
          <DonutShape />
        </SectionCardSkeleton>
      ))}
    </div>

    <SectionCardSkeleton headerRight>
      <PriorityRowsShape />
    </SectionCardSkeleton>
  </SkeletonStatus>
);
