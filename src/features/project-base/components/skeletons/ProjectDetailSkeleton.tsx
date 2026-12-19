import {
  OverviewGroupSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
} from "@/shared/components";
import { ComboChartSkeleton, LegendDonutCardSkeleton } from "./PortfolioSkeletonParts";

/** Chuỗi mốc nối mũi tên (Tiến Trình / Giai Đoạn Dự Án). */
const StepChainSkeleton = ({ count }: { count: number }) => (
  <div className="@container">
    <div className="flex flex-col items-stretch gap-1.5 @min-[34rem]:flex-row">
      {Array.from({ length: count }).map((_, idx) => (
        <Skeleton key={idx} className="h-24 rounded-xl @min-[34rem]:flex-1" />
      ))}
    </div>
  </div>
);

/**
 * Khớp `ProjectPhaseArrowTimeline`: dải mũi tên giai đoạn (thu gọn `w-20`, chỉ số · đang mở giãn ra · thu gọn),
 * bên dưới là 5 thẻ mốc full chiều rộng thẻ, cuộn ngang khi thiếu chỗ; thẻ hẹp (< 40rem) xếp dọc như accordion.
 */
const PhaseArrowTimelineSkeleton = () => (
  <div className="@container space-y-5">
    <div className="flex flex-col gap-2 @min-[40rem]:flex-row">
      <Skeleton className="h-14 rounded-xl @min-[40rem]:grow" />
      <Skeleton className="h-14 rounded-xl @min-[40rem]:w-20 @min-[40rem]:shrink-0" />
      <Skeleton className="h-14 rounded-xl @min-[40rem]:w-20 @min-[40rem]:shrink-0" />
    </div>
    <div className="-mx-1 overflow-x-auto px-1 pb-1">
      <div className="flex items-stretch">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div key={idx} className="flex min-w-32 flex-1 basis-0 items-stretch">
            {idx > 0 && <div className="w-6 shrink-0" />}
            <div className="border-border flex flex-1 flex-col items-center gap-2 rounded-2xl border p-3">
              <Skeleton className="size-10 rounded-full" />
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-12 w-full rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ValueTilesSkeleton = ({ className }: { className?: string }) => (
  <div className={className}>
    {Array.from({ length: 4 }).map((_, idx) => (
      <Skeleton key={idx} className="h-14 rounded-xl" />
    ))}
  </div>
);

/**
 * Thân màn 2.2 Chi Tiết Dự Án và 4.2 Chi Tiết Chuyển Đổi Số (`ProjectDetailView`), theo biên bản BOD 16/12:
 * Project 360° · Customer 360° · Finance 360° · Contract 360.
 */
export const ProjectDetailSkeleton = () => (
  <SkeletonStatus label="Đang tải chi tiết dự án..." className="space-y-7">
    {/* Project 360°: 9 trường (2 cột) · hàng dưới 6–6 nhân sự | tiến trình */}
    <OverviewGroupSkeleton>
      <div className="space-y-5">
        <SectionCardSkeleton bodyClassName="@container">
          <div className="grid grid-cols-1 gap-x-6 @min-[40rem]:grid-cols-2">
            {Array.from({ length: 9 }).map((_, idx) => (
              <div
                key={idx}
                className="border-border flex flex-col gap-1 border-b py-2.5 @min-[24rem]:flex-row @min-[24rem]:gap-3"
              >
                <div className="flex h-5 shrink-0 items-center gap-2 @min-[24rem]:w-44">
                  <Skeleton className="size-4 shrink-0 rounded-sm" />
                  <Skeleton className="h-4 w-24" />
                </div>
                <Skeleton className="my-0.5 h-4 w-3/5" />
              </div>
            ))}
          </div>
        </SectionCardSkeleton>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <LegendDonutCardSkeleton legendRows={6} />
          {/* Tiến Trình: dải mũi tên giai đoạn, giai đoạn đang mở chứa 5 mốc */}
          <SectionCardSkeleton
            className="flex h-full min-w-0 flex-col lg:col-span-2"
            bodyClassName="flex min-h-0 flex-1 flex-col justify-center"
          >
            <PhaseArrowTimelineSkeleton />
          </SectionCardSkeleton>
        </div>
      </div>
    </OverviewGroupSkeleton>

    {/* Customer 360°: thông tin | 4 tổng | dự án của khách hàng (donut) */}
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
        <SectionCardSkeleton>
          <div className="flex items-start gap-4">
            <Skeleton className="size-14 shrink-0 rounded-2xl" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-4 w-1/2" />
              {Array.from({ length: 5 }).map((_, idx) => (
                <Skeleton key={idx} className="h-4 w-3/4" />
              ))}
            </div>
          </div>
        </SectionCardSkeleton>
        <SectionCardSkeleton>
          <ValueTilesSkeleton className="grid grid-cols-1 gap-2 sm:grid-cols-2" />
        </SectionCardSkeleton>
        <LegendDonutCardSkeleton className="lg:col-span-2 xl:col-span-1" />
      </div>
    </OverviewGroupSkeleton>

    {/* Finance 360°: tổng quan 4 số | hiệu quả (cột chồng) | cơ cấu chi phí */}
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <SectionCardSkeleton className="lg:col-span-4 xl:col-span-3">
          <ValueTilesSkeleton className="space-y-2" />
        </SectionCardSkeleton>
        <SectionCardSkeleton className="lg:col-span-8 xl:col-span-5">
          <ComboChartSkeleton series={4} />
        </SectionCardSkeleton>
        <LegendDonutCardSkeleton className="lg:col-span-12 xl:col-span-4" legendRows={6} />
      </div>
    </OverviewGroupSkeleton>

    {/* Contract 360: hồ sơ SOW | tài liệu hợp đồng · giai đoạn dự án */}
    <OverviewGroupSkeleton>
      <div className="space-y-5">
        <SectionCardSkeleton bodyClassName="@container">
          <div className="grid grid-cols-1 gap-5 @min-[48rem]:grid-cols-2 @min-[48rem]:gap-0">
            {Array.from({ length: 2 }).map((_, group) => (
              <div
                key={group}
                className={
                  group === 0
                    ? "min-w-0"
                    : "border-muted-foreground/40 min-w-0 @min-[48rem]:border-l @min-[48rem]:border-dashed"
                }
              >
                <div
                  className={
                    group === 0
                      ? "border-muted-foreground/40 border-b border-dashed pb-3 @min-[48rem]:pr-6"
                      : "border-muted-foreground/40 border-b border-dashed pb-3 @min-[48rem]:pl-6"
                  }
                >
                  <Skeleton className="h-4 w-32" />
                </div>
                <div
                  className={
                    group === 0
                      ? "space-y-3 pt-3 @min-[48rem]:pr-6"
                      : "space-y-3 pt-3 @min-[48rem]:pl-6"
                  }
                >
                  {Array.from({ length: 2 }).map((__, idx) => (
                    <div key={idx} className="flex flex-wrap items-center gap-3">
                      <div className="min-w-0 flex-1 basis-48 space-y-1.5">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-3 w-1/2" />
                      </div>
                      <Skeleton className="h-8 w-20 rounded-full" />
                      <Skeleton className="h-8 w-20 rounded-full" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SectionCardSkeleton>
        <SectionCardSkeleton>
          <StepChainSkeleton count={4} />
        </SectionCardSkeleton>
      </div>
    </OverviewGroupSkeleton>
  </SkeletonStatus>
);
