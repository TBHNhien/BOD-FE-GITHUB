import {
  ChartSkeleton,
  DonutRingSkeleton,
  LegendSkeleton,
  SectionCardSkeleton,
  Skeleton,
} from "@/shared/components";

/** Khớp `LegendDonutCard` (cùng bố cục thẻ Doanh Thu): vòng ở trên, nét liền, chú giải 2 cột bên dưới. */
export const LegendDonutCardSkeleton = ({
  className,
  legendRows = 4,
  compactLegend = false,
  legendLayout = "below-split",
}: {
  className?: string;
  legendRows?: number;
  compactLegend?: boolean;
  legendLayout?: "side" | "below-split";
}) => (
  <SectionCardSkeleton className={className}>
    <div className="@container">
      {legendLayout === "below-split" ? (
        <div className="grid grid-cols-1 items-center justify-items-center gap-4">
          <DonutRingSkeleton className="mx-auto w-40 shrink-0" />
          <div className="border-border w-full border-t pt-3">
            <LegendSkeleton rows={legendRows} columns={2} compactSplit={compactLegend} />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-center justify-items-center gap-4 sm:@min-[18rem]:grid-cols-2 sm:@min-[18rem]:justify-items-stretch sm:@min-[18rem]:gap-4">
          <DonutRingSkeleton className="mx-auto w-36 max-w-40 sm:@min-[18rem]:w-full" />
          <LegendSkeleton rows={legendRows} />
        </div>
      )}
    </div>
  </SectionCardSkeleton>
);

/** Khớp `ComboChart` (SVG viewBox 640 co theo bề rộng, trần `max-w-2xl`) + hàng chú giải bên dưới. */
export const ComboChartSkeleton = ({
  series = 3,
  aspectClassName = "aspect-[640/220]",
}: {
  series?: number;
  aspectClassName?: string;
}) => (
  <>
    <ChartSkeleton className={`mx-auto w-full max-w-2xl ${aspectClassName}`} />
    <div className="mt-2 flex justify-center gap-x-5">
      {Array.from({ length: series }).map((_, idx) => (
        <Skeleton key={idx} className="h-4 w-16" />
      ))}
    </div>
  </>
);

/** Khớp tầng P&L của màn Tổng Quan (Dự Án / Chuyển Đổi Số / SaaS): thẻ số liệu + biểu đồ theo tháng. */
export const PortfolioPnlSkeleton = ({
  rows = 4,
  withNote = false,
  lastRowWithNote = false,
  chartAspectClassName,
}: {
  rows?: number;
  withNote?: boolean;
  lastRowWithNote?: boolean;
  chartAspectClassName?: string;
}) => (
  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
    <SectionCardSkeleton className="lg:col-span-5 xl:col-span-4" bodyClassName="space-y-2.5">
      {Array.from({ length: rows }).map((_, idx) => (
        <div key={idx} className="bg-muted/60 flex items-center gap-3 rounded-xl px-3 py-2.5">
          <Skeleton className="size-4 shrink-0 rounded-sm" />
          <div className="min-w-0 space-y-2">
            <Skeleton className="h-3 w-24 max-w-full" />
            <Skeleton className="h-5 w-28 max-w-full" />
            {lastRowWithNote && idx === rows - 1 && <Skeleton className="h-3 w-24 max-w-full" />}
          </div>
        </div>
      ))}
      {withNote && <Skeleton className="h-8 w-3/4" />}
    </SectionCardSkeleton>

    <SectionCardSkeleton className="lg:col-span-7 xl:col-span-8">
      <ComboChartSkeleton aspectClassName={chartAspectClassName} />
    </SectionCardSkeleton>
  </div>
);
