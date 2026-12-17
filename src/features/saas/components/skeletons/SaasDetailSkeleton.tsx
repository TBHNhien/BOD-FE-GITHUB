import { ComboChartSkeleton, LegendDonutCardSkeleton } from "@/features/project-base";
import {
  OverviewGroupSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
  TabsSkeleton,
} from "@/shared/components";
import { DocumentGroupGrid } from "../SaasDocumentGroups";

/**
 * Thân màn 3.2 Chi Tiết SaaS (`SaasDetailView`):
 * Product 360° · Customer 360° · Finance 360° · Contract 360°.
 */
export const SaasDetailSkeleton = () => (
  <SkeletonStatus label="Đang tải chi tiết sản phẩm MebiOS..." className="space-y-7">
    {/* Section 1: thông tin sản phẩm | cơ cấu gói cước + phân loại theo ngành */}
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <SectionCardSkeleton className="xl:col-span-5" bodyClassName="space-y-4">
          <Skeleton className="h-14 rounded-xl" />
          <div className="divide-border divide-y">
            {Array.from({ length: 2 }).map((_, idx) => (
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
            <LegendDonutCardSkeleton key={idx} legendRows={4} />
          ))}
        </div>
      </div>
    </OverviewGroupSkeleton>

    {/* Section 2: 4 nhóm khách hàng | lưới thẻ Customer 360° */}
    <OverviewGroupSkeleton>
      <div className="space-y-5">
        <div className="max-w-full min-w-0 overflow-x-auto">
          <TabsSkeleton tabs={5} />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="border-border bg-card flex min-w-0 flex-col gap-4 rounded-2xl border p-5 shadow-2xs"
            >
              <div className="flex items-start gap-4">
                <Skeleton className="size-14 shrink-0 rounded-2xl" />
                <div className="min-w-0 flex-1 space-y-2">
                  <Skeleton className="h-4 w-40 max-w-full" />
                  <Skeleton className="h-5 w-20 rounded-full" />
                </div>
              </div>
              <div className="space-y-1.5">
                {Array.from({ length: 4 }).map((__, row) => (
                  <Skeleton key={row} className="h-5 w-3/4" />
                ))}
              </div>
              <div className="border-border grid grid-cols-2 gap-4 border-t pt-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </OverviewGroupSkeleton>

    {/* Section 3: tổng quan tài chính | biểu đồ 12 tháng */}
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <SectionCardSkeleton className="xl:col-span-5" bodyClassName="space-y-2.5">
          {Array.from({ length: 4 }).map((_, idx) => (
            <Skeleton key={idx} className="h-15 rounded-xl" />
          ))}
        </SectionCardSkeleton>

        <SectionCardSkeleton className="xl:col-span-7">
          <ComboChartSkeleton />
        </SectionCardSkeleton>
      </div>
    </OverviewGroupSkeleton>

    {/* Section 4: hai nhóm hồ sơ */}
    <OverviewGroupSkeleton>
      <SectionCardSkeleton>
        <DocumentGroupGrid>
          {Array.from({ length: 2 }).map((_, idx) => (
            <div key={idx} className="space-y-3">
              <Skeleton className="h-4 w-32" />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3">
                <div className="min-w-0 flex-1 basis-48 space-y-1.5">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Skeleton className="h-8 w-20 rounded-full" />
                  <Skeleton className="h-8 w-20 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </DocumentGroupGrid>
      </SectionCardSkeleton>
    </OverviewGroupSkeleton>
  </SkeletonStatus>
);
