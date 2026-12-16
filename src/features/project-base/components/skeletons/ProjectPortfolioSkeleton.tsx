import { OverviewGroupSkeleton, Skeleton, SkeletonStatus, TabsSkeleton } from "@/shared/components";
import { LegendDonutCardSkeleton, PortfolioPnlSkeleton } from "./PortfolioSkeletonParts";

/** Khớp `PortfolioProjectCard` (cùng container query nên thẻ rộng tự chuyển 2 cột như thẻ thật). */
const ProjectCardSkeleton = () => (
  <div className="border-border/90 bg-card @container flex h-full flex-col rounded-xl border p-4 shadow-2xs">
    <div className="flex flex-1 flex-col @min-[48rem]:grid @min-[48rem]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] @min-[48rem]:items-center @min-[48rem]:gap-6">
      <div className="flex min-w-0 flex-col">
        <div className="grid grid-cols-2">
          <div className="border-border flex items-center border-b pr-3 pb-2.5">
            <Skeleton className="size-10 shrink-0 rounded-xl" />
          </div>
          <div className="border-border flex items-center justify-center border-b pb-2.5 pl-3">
            <Skeleton className="h-5 w-24 rounded-full" />
          </div>
          <div className="border-border min-w-0 border-r pt-2.5 pr-3">
            <Skeleton className="h-5 w-4/5" />
          </div>
          <div className="flex items-center justify-center pt-2.5 pl-3">
            <Skeleton className="h-4 w-16" />
          </div>
        </div>
        <Skeleton className="mt-2 h-4 w-40" />
        <div className="mt-3 flex items-center gap-2.5">
          <Skeleton className="h-2 flex-1 rounded-full" />
          <Skeleton className="h-4 w-9 shrink-0" />
        </div>
      </div>

      <div className="border-border mt-3 flex flex-col justify-between border-t pt-3 @min-[48rem]:mt-0 @min-[48rem]:border-t-0 @min-[48rem]:border-l @min-[48rem]:pt-0 @min-[48rem]:pl-5">
        <div className="grid grid-cols-2 gap-x-3 gap-y-2 @min-[28rem]:grid-cols-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="min-w-0 space-y-1.5">
              <Skeleton className="h-3 w-16 max-w-full" />
              <Skeleton className="h-4 w-20 max-w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/** Khay gom theo Khách hàng / Tỉnh: 3 thẻ dự án, lưới giống nhóm 3 dự án của màn thật. */
const SubGroupSkeleton = () => (
  <div className="border-border/75 bg-muted/45 space-y-3 rounded-2xl border p-3.5">
    <div className="flex items-center justify-between gap-3 px-1.5 py-1">
      <div className="flex min-w-0 items-center gap-2.5">
        <Skeleton className="size-6 shrink-0 rounded-md" />
        <Skeleton className="h-4 w-40" />
      </div>
      <Skeleton className="h-4 w-14 shrink-0" />
    </div>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      <ProjectCardSkeleton />
      <ProjectCardSkeleton />
      <div className="md:col-span-2 xl:col-span-1">
        <ProjectCardSkeleton />
      </div>
    </div>
  </div>
);

/**
 * Thân màn 2.1 Tổng Quan Dự Án và 4.1 Tổng Quan Chuyển Đổi Số (`ProjectPortfolioView`):
 * 3 donut · P&L (số liệu + biểu đồ) · danh sách dự án theo quý. `isDx` chỉ đổi độ rộng donut thứ 3.
 */
export const ProjectPortfolioSkeleton = ({ isDx = false }: { isDx?: boolean }) => (
  <SkeletonStatus label="Đang tải tổng quan dự án..." className="space-y-7">
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        <LegendDonutCardSkeleton />
        <LegendDonutCardSkeleton />
        <LegendDonutCardSkeleton className={isDx ? undefined : "md:col-span-2 xl:col-span-1"} />
      </div>
    </OverviewGroupSkeleton>

    <OverviewGroupSkeleton>
      <PortfolioPnlSkeleton rows={4} />
    </OverviewGroupSkeleton>

    <OverviewGroupSkeleton>
      {/* `SectionCardSkeleton` không nhận slot tab bên phải tiêu đề nên dựng tay cùng khung `SectionCard`. */}
      <div className="bg-card border-border rounded-2xl border p-4 shadow-2xs">
        <div className="border-border -mx-4 flex flex-wrap items-center justify-between gap-3 border-b px-4 pb-3">
          <div className="flex items-center gap-2">
            <Skeleton className="size-4 shrink-0 rounded-sm" />
            <Skeleton className="h-4 w-36" />
          </div>
          <TabsSkeleton tabs={4} />
        </div>
        <div className="mt-4 space-y-3.5">
          <Skeleton className="h-9.5 w-full rounded-l-none rounded-r-xl" />
          <SubGroupSkeleton />
          <SubGroupSkeleton />
        </div>
      </div>
    </OverviewGroupSkeleton>
  </SkeletonStatus>
);
