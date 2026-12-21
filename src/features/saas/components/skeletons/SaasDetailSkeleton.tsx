import { ComboChartSkeleton, LegendDonutCardSkeleton } from "@/features/project-base";
import {
  OverviewGroupSkeleton,
  PageSkeleton,
  SectionCardSkeleton,
  Skeleton,
  SkeletonStatus,
  TabsSkeleton,
} from "@/shared/components";
import { SaasContractDocumentsSkeleton } from "./SaasContractDocumentsSkeleton";
import { SaasProductPackagesSkeleton } from "./SaasProductPackagesSkeleton";

export const SaasProduct360Skeleton = ({ showPackages }: { showPackages: boolean }) => (
  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-12">
    <SectionCardSkeleton
      className="md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-0 xl:col-span-5"
      bodyClassName="space-y-4"
    >
      <Skeleton className="h-14 rounded-xl" />
      {showPackages && <SaasProductPackagesSkeleton />}
    </SectionCardSkeleton>

    <div className="contents xl:col-span-7 xl:row-span-2 xl:grid xl:grid-cols-2 xl:grid-rows-subgrid xl:gap-x-5">
      <LegendDonutCardSkeleton
        className="md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-0"
        legendRows={4}
        compactLegend
      />
      <LegendDonutCardSkeleton
        className="md:col-span-2 md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-0 xl:col-span-1"
        legendRows={4}
        compactLegend
      />
    </div>
  </div>
);

/**
 * Thân màn 3.2 Chi Tiết SaaS (`SaasDetailView`):
 * Product 360° · Customer 360° · Finance 360° · Contract 360°.
 */
export const SaasDetailSkeleton = ({ showPackages = true }: { showPackages?: boolean }) => (
  <SkeletonStatus label="Đang tải chi tiết sản phẩm MebiOS..." className="space-y-7">
    <OverviewGroupSkeleton>
      <SaasProduct360Skeleton showPackages={showPackages} />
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
          <ComboChartSkeleton aspectClassName="aspect-video" />
        </SectionCardSkeleton>
      </div>
    </OverviewGroupSkeleton>

    {/* Section 4: Tài Liệu Sản Phẩm | Hợp đồng mẫu */}
    <OverviewGroupSkeleton>
      <SaasContractDocumentsSkeleton />
    </OverviewGroupSkeleton>
  </SkeletonStatus>
);

export const SaasDetailPageSkeleton = () => (
  <PageSkeleton
    breadcrumb
    withIcon
    actionPlaceholder={
      <div className="flex w-full max-w-full min-w-0 flex-wrap items-center gap-2 lg:w-auto">
        <div className="flex max-w-full min-w-0 items-center gap-1.5">
          <Skeleton className="h-10 w-56 min-w-0 rounded-full" />
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <Skeleton className="size-10 shrink-0 rounded-full" />
        </div>
        <Skeleton className="h-10 w-56 max-w-full rounded-full" />
      </div>
    }
  >
    <SaasDetailSkeleton />
  </PageSkeleton>
);
