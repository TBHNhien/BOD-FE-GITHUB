import {
  OverviewGroupSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
} from "@/shared/components";
import { ComboChartSkeleton, LegendDonutCardSkeleton } from "./PortfolioSkeletonParts";

/**
 * Thân màn 2.2 Chi Tiết Dự Án và 4.2 Chi Tiết Chuyển Đổi Số (`ProjectDetailView`):
 * Project 360° · Customer 360° · P&L · Chứng từ + Nghiệm thu & thanh toán.
 */
export const ProjectDetailSkeleton = () => (
  <SkeletonStatus label="Đang tải chi tiết dự án..." className="space-y-7">
    {/* Section 1: hồ sơ dự án (10 dòng) | cơ cấu nhân sự + sản phẩm triển khai */}
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <SectionCardSkeleton className="xl:col-span-5" bodyClassName="divide-border divide-y">
          {Array.from({ length: 9 }).map((_, idx) => (
            <div
              key={idx}
              className="flex flex-col gap-1 py-2.5 first:pt-0 sm:flex-row sm:items-start sm:gap-3"
            >
              <div className="flex h-5 shrink-0 items-center gap-2 sm:w-36">
                <Skeleton className="size-4 shrink-0 rounded-sm" />
                <Skeleton className="h-4 w-20" />
              </div>
              <div className="min-w-0 flex-1">
                <Skeleton className="my-0.5 h-4 w-3/5" />
              </div>
            </div>
          ))}
          <div className="flex flex-col gap-1.5 py-2.5 last:pb-0 sm:flex-row sm:items-center sm:gap-3">
            <div className="flex h-5 shrink-0 items-center gap-2 sm:w-36">
              <Skeleton className="size-4 shrink-0 rounded-sm" />
              <Skeleton className="h-4 w-20" />
            </div>
            <div className="min-w-0 flex-1 space-y-1.5">
              <Skeleton className="h-5 w-36 rounded-full" />
              <Skeleton className="h-2 w-full rounded-full" />
            </div>
          </div>
        </SectionCardSkeleton>

        <div className="space-y-5 xl:col-span-7">
          <LegendDonutCardSkeleton legendRows={6} />
          <SectionCardSkeleton bodyClassName="@container">
            <div className="grid grid-cols-1 gap-3 @min-[22rem]:grid-cols-2 @min-[36rem]:grid-cols-3">
              {Array.from({ length: 3 }).map((_, idx) => (
                <Skeleton key={idx} className="h-15 rounded-xl" />
              ))}
            </div>
          </SectionCardSkeleton>
        </div>
      </div>
    </OverviewGroupSkeleton>

    {/* Section 2: hồ sơ khách hàng | quan hệ hợp tác (4 ô) | danh mục dự án của khách (donut) */}
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-12">
        <SectionCardSkeleton
          className="lg:col-span-2 xl:col-span-4 2xl:col-span-5"
          bodyClassName="@container"
        >
          <div className="flex flex-col gap-4 @min-[24rem]:flex-row">
            <Skeleton className="size-16 shrink-0 rounded-2xl @min-[24rem]:size-20" />
            <div className="min-w-0 flex-1 space-y-1.5">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx} className="flex h-5 items-center gap-2">
                  <Skeleton className="size-4 shrink-0 rounded-sm" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ))}
            </div>
          </div>
        </SectionCardSkeleton>

        <SectionCardSkeleton
          className="lg:col-span-1 xl:col-span-4 2xl:col-span-3"
          bodyClassName="grid grid-cols-1 gap-2 sm:grid-cols-2"
        >
          {Array.from({ length: 4 }).map((_, idx) => (
            <Skeleton key={idx} className="h-14 rounded-xl" />
          ))}
        </SectionCardSkeleton>

        <LegendDonutCardSkeleton className="lg:col-span-1 xl:col-span-4 2xl:col-span-4" />
      </div>
    </OverviewGroupSkeleton>

    {/* Section 3: 5 chỉ số + biểu đồ lũy kế | cơ cấu chi phí (donut) */}
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <SectionCardSkeleton className="lg:col-span-7" bodyClassName="@container">
          <div className="flex flex-col gap-5 @min-[42rem]:flex-row">
            <div className="w-full shrink-0 space-y-2 @min-[42rem]:w-[17.5rem]">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Skeleton key={idx} className="h-9 rounded-xl" />
              ))}
            </div>
            <div className="min-w-0 flex-1">
              <Skeleton className="mx-auto mb-1 h-4 w-40" />
              <ComboChartSkeleton />
            </div>
          </div>
        </SectionCardSkeleton>

        <LegendDonutCardSkeleton className="lg:col-span-5" legendRows={6} />
      </div>
    </OverviewGroupSkeleton>

    {/* Section 4: chứng từ | nghiệm thu & thanh toán (4 giai đoạn) */}
    <OverviewGroupSkeleton>
      <SectionCardSkeleton bodyClassName="divide-border divide-y">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div
            key={idx}
            className="flex flex-wrap items-center justify-between gap-2.5 py-3 first:pt-0 last:pb-0"
          >
            <div className="flex min-w-0 flex-1 basis-56 items-start gap-2.5">
              <Skeleton className="mt-0.5 size-4 shrink-0 rounded-sm" />
              <div className="min-w-0 flex-1 space-y-1.5">
                <Skeleton className="h-4 w-3/5" />
                <Skeleton className="h-3 w-2/5" />
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-8 w-24 rounded-full" />
            </div>
          </div>
        ))}
      </SectionCardSkeleton>

      <SectionCardSkeleton bodyClassName="grid grid-cols-1 gap-4 overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="flex min-w-0 flex-col">
            <div className="mb-2 hidden justify-center lg:flex">
              <Skeleton className="size-6 rounded-full" />
            </div>
            <Skeleton className="h-40 rounded-xl" />
          </div>
        ))}
      </SectionCardSkeleton>
    </OverviewGroupSkeleton>
  </SkeletonStatus>
);
