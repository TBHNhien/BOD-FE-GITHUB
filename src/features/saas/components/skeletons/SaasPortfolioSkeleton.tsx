import { LegendDonutCardSkeleton, PortfolioPnlSkeleton } from "@/features/project-base";
import { Can } from "@/shared/auth/Can";
import {
  FilterToolbarSkeleton,
  OverviewGroupSkeleton,
  Skeleton,
  SkeletonStatus,
  TabsSkeleton,
} from "@/shared/components";

/** Khớp `SaasProductCard`: tên → lợi nhuận và chi phí → thanh đã thu. */
const ProductCardSkeleton = () => (
  <div className="border-border bg-card flex w-full flex-col gap-4 rounded-2xl border p-5 shadow-2xs">
    <div className="flex items-center gap-3">
      <Skeleton className="size-10 shrink-0 rounded-xl" />
      <Skeleton className="h-5 w-32 max-w-full" />
      <Can policy="Product.Read">
        <Skeleton className="ml-auto size-4 shrink-0 rounded-full" />
      </Can>
    </div>
    <div className="flex h-8 items-center justify-between gap-3">
      <Skeleton className="h-3 w-16" />
      <Skeleton className="h-7 w-24" />
    </div>
    <div className="space-y-2">
      <Skeleton className="h-1.5 w-full rounded-full" />
      <Skeleton className="h-4 w-36" />
    </div>
  </div>
);

/**
 * Thân màn 3.1 Tổng Quan SaaS (`SaasPortfolioView`):
 * 3 donut · P&L (4 ô số và MRR trong thẻ tổng quan + biểu đồ) · thanh lọc + lưới thẻ sản phẩm.
 */
export const SaasPortfolioSkeleton = () => (
  <SkeletonStatus label="labels.saas.loadingMebiosOverview" className="space-y-7">
    <OverviewGroupSkeleton>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        <LegendDonutCardSkeleton legendLayout="below-split" />
        <LegendDonutCardSkeleton legendLayout="below-split" />
        <LegendDonutCardSkeleton
          legendLayout="below-split"
          className="h-full md:col-span-2 xl:col-span-1"
        />
      </div>
    </OverviewGroupSkeleton>

    <OverviewGroupSkeleton>
      <PortfolioPnlSkeleton rows={5} withNote lastRowWithNote chartAspectClassName="aspect-video" />
    </OverviewGroupSkeleton>

    <OverviewGroupSkeleton>
      <div className="space-y-4">
        <div className="max-w-full overflow-x-auto">
          <TabsSkeleton tabs={4} />
        </div>
        <FilterToolbarSkeleton embedded filters={2} />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} />
          ))}
        </div>
      </div>
    </OverviewGroupSkeleton>
  </SkeletonStatus>
);
