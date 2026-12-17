import { LegendDonutCardSkeleton, PortfolioPnlSkeleton } from "@/features/project-base";
import {
  CardMetricGridSkeleton,
  FilterToolbarSkeleton,
  OverviewGroupSkeleton,
  Skeleton,
  SkeletonStatus,
  TabsSkeleton,
} from "@/shared/components";

/** Khớp `SaasProductCard`: header → sparkline + tăng trưởng → 4 chỉ số tài chính → MRR. */
const ProductCardSkeleton = () => (
  <div className="border-border bg-card @container w-full space-y-3.5 rounded-2xl border p-5 shadow-2xs">
    <div className="flex items-start justify-between gap-3">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <Skeleton className="size-5 shrink-0 rounded-sm" />
        <Skeleton className="h-5 w-32 max-w-full" />
      </div>
      <Skeleton className="h-5 w-20 shrink-0 rounded-full" />
    </div>

    <div className="border-border/70 flex items-center justify-between gap-3 border-t pt-3.5">
      <Skeleton className="h-9 w-full max-w-36" />
      <div className="flex shrink-0 flex-col items-end gap-1">
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-6 w-28" />
      </div>
    </div>

    <div className="border-border space-y-2.5 border-t pt-3">
      <CardMetricGridSkeleton />
      <div className="border-border flex items-center justify-between gap-3 border-t pt-3">
        <Skeleton className="h-4 w-32 max-w-full" />
        <Skeleton className="h-5 w-20 shrink-0" />
      </div>
    </div>
  </div>
);

/**
 * Thân màn 3.1 Tổng Quan SaaS (`SaasPortfolioView`):
 * 3 donut · P&L (4 ô số và MRR trong thẻ tổng quan + biểu đồ) · thanh lọc + lưới thẻ sản phẩm.
 */
export const SaasPortfolioSkeleton = () => (
  <SkeletonStatus label="Đang tải tổng quan MebiOS..." className="space-y-7">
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
      <PortfolioPnlSkeleton rows={5} withNote lastRowWithNote chartAspectClassName="aspect-2/1" />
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
