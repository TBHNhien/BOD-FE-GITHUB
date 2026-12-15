import { ComboChartSkeleton } from "@/features/project-base";
import {
  DonutRingSkeleton,
  LegendSkeleton,
  OverviewGroupSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
} from "@/shared/components";

/** Vòng + chú giải của các donut màn chi tiết SaaS (xếp ngang từ `23rem` bề rộng card). */
const DonutWithLegendSkeleton = ({ legendRows }: { legendRows: number }) => (
  <div className="flex flex-col items-center justify-center gap-4 @min-[23rem]:flex-row @min-[23rem]:gap-6">
    <DonutRingSkeleton className="w-36 shrink-0 @min-[23rem]:w-2/5 @min-[23rem]:max-w-40 @min-[23rem]:min-w-28 @min-[23rem]:shrink" />
    <LegendSkeleton rows={legendRows} className="w-44 max-w-full min-w-0" />
  </div>
);

/**
 * Thân màn 3.2 Chi Tiết SaaS (`SaasDetailView`):
 * Product 360° · Customer 360° · P&L · Dòng tiền & chứng từ.
 */
export const SaasDetailSkeleton = () => (
  <SkeletonStatus label="Đang tải chi tiết sản phẩm MebiOS..." className="space-y-7">
    {/* Section 1: thông tin sản phẩm | cơ cấu gói cước + phân loại theo ngành */}
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <SectionCardSkeleton className="xl:col-span-5" bodyClassName="space-y-4">
          <Skeleton className="h-16 rounded-xl" />
          <div className="divide-border divide-y">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-0.5 py-2 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
              >
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-5 w-36" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <Skeleton className="h-16 rounded-xl" />
            <Skeleton className="h-16 rounded-xl" />
          </div>
        </SectionCardSkeleton>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:col-span-7">
          {Array.from({ length: 2 }).map((_, idx) => (
            <SectionCardSkeleton
              key={idx}
              className="flex h-full flex-col"
              bodyClassName="flex min-h-0 flex-1 flex-col justify-start"
            >
              <div className="@container my-auto">
                <DonutWithLegendSkeleton legendRows={4} />
              </div>
            </SectionCardSkeleton>
          ))}
        </div>
      </div>
    </OverviewGroupSkeleton>

    {/* Section 2: 4 nhóm khách hàng | lưới thẻ Customer 360° */}
    <OverviewGroupSkeleton>
      <SectionCardSkeleton bodyClassName="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <Skeleton key={idx} className="h-21.5 rounded-xl" />
        ))}
      </SectionCardSkeleton>

      <SectionCardSkeleton bodyClassName="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="border-border bg-muted/30 flex flex-col justify-between gap-3 rounded-xl border p-4"
          >
            <div className="flex items-start justify-between gap-2.5">
              <div className="min-w-0 flex-1 space-y-1.5">
                <Skeleton className="h-4 w-40 max-w-full" />
                <Skeleton className="h-3 w-24" />
              </div>
              <Skeleton className="h-5 w-20 shrink-0 rounded-full" />
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <Skeleton className="h-12.5 rounded-lg" />
              <Skeleton className="h-12.5 rounded-lg" />
              <Skeleton className="col-span-2 h-12.5 rounded-lg sm:col-span-1" />
            </div>
            <div className="border-border/70 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-8 w-28 rounded-full" />
            </div>
          </div>
        ))}
      </SectionCardSkeleton>
    </OverviewGroupSkeleton>

    {/* Section 3: donut lãi/lỗ + biên lợi nhuận | biểu đồ 12 tháng */}
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <SectionCardSkeleton
          className="flex h-full flex-col xl:col-span-5"
          bodyClassName="flex min-h-0 flex-1 flex-col justify-start"
        >
          <div className="@container flex h-full flex-col justify-between">
            <DonutWithLegendSkeleton legendRows={3} />
            <div className="border-border mt-4 flex items-center justify-between border-t pt-3">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-5 w-12" />
            </div>
          </div>
        </SectionCardSkeleton>

        <SectionCardSkeleton className="xl:col-span-7">
          <ComboChartSkeleton />
        </SectionCardSkeleton>
      </div>
    </OverviewGroupSkeleton>

    {/* Section 4: 3 ô dòng tiền + biểu đồ | danh sách chứng từ */}
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <SectionCardSkeleton className="xl:col-span-7">
          <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <Skeleton key={idx} className="h-15.5 rounded-xl" />
            ))}
          </div>
          <ComboChartSkeleton series={2} />
        </SectionCardSkeleton>

        <SectionCardSkeleton className="xl:col-span-5" bodyClassName="divide-border divide-y">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="flex flex-wrap items-center justify-between gap-2.5 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex min-w-0 flex-1 items-start gap-2.5">
                <Skeleton className="mt-0.5 size-4 shrink-0 rounded-sm" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <Skeleton className="h-4 w-3/5" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </div>
              <Skeleton className="h-5 w-8 shrink-0 rounded-full" />
            </div>
          ))}
        </SectionCardSkeleton>
      </div>
    </OverviewGroupSkeleton>
  </SkeletonStatus>
);
