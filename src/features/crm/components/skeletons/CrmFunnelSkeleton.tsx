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
  [0, 7],
  [9, 16],
  [18, 25],
] as const;

const FunnelShape = () => (
  <div className="space-y-5">
    <div className="mx-auto w-full max-w-xl space-y-1.5">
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
    <div className="border-border/70 grid grid-cols-3 gap-x-4 border-t pt-4">
      {times(3).map((idx) => (
        <div key={idx} className="flex min-w-0 flex-col items-center gap-1">
          <Skeleton className="h-4 w-16 max-w-full" />
          <Skeleton className="h-7 w-12" />
        </div>
      ))}
    </div>
  </div>
);

const TrendShape = () => (
  <div className="@container">
    <div className="grid grid-cols-1 items-center gap-5 @min-[36rem]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <ChartSkeleton bars={12} className="mx-auto aspect-[680/440] w-full max-w-2xl" />
      <div className="divide-border divide-y">
        {times(3).map((idx) => (
          <div
            key={idx}
            className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
          >
            <div className="flex items-center gap-2">
              <Skeleton className="size-2.5 shrink-0 rounded-xs" />
              <Skeleton className="h-4 w-20" />
            </div>
            <Skeleton className="h-4 w-16" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const DonutShape = () => (
  <div className="@container">
    <div className="flex flex-col items-center justify-center gap-4 sm:@min-[18rem]:flex-row sm:@min-[18rem]:gap-6">
      <div className="w-2/5 max-w-40 min-w-28 shrink">
        <DonutRingSkeleton className="w-full" />
      </div>
      <LegendSkeleton rows={4} className="w-auto" />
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
  <SkeletonStatus label="Đang tải biểu đồ xu hướng...">
    <TrendShape />
  </SkeletonStatus>
);

/** Thân một card donut trạng thái (`StageDonutCard`). */
export const CrmDonutSkeleton = () => (
  <SkeletonStatus label="Đang tải cơ cấu trạng thái...">
    <DonutShape />
  </SkeletonStatus>
);

/** Thân card "tiềm năng ưu tiên": danh sách dòng, không phải lưới thẻ. */
export const CrmPriorityLeadsSkeleton = () => (
  <SkeletonStatus label="Đang tải tiềm năng ưu tiên...">
    <PriorityRowsShape />
  </SkeletonStatus>
);

/** 6.1 Tổng Quan CRM: phễu (2/5) + xu hướng (3/5) → 3 donut trạng thái → danh sách tiềm năng ưu tiên. */
export const CrmFunnelSkeleton = () => (
  <SkeletonStatus label="Đang tải tổng quan khách hàng..." className="space-y-6">
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
      <SectionCardSkeleton className="h-full lg:col-span-2">
        <FunnelShape />
      </SectionCardSkeleton>
      <SectionCardSkeleton className="h-full lg:col-span-3">
        <TrendShape />
      </SectionCardSkeleton>
    </div>

    <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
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
