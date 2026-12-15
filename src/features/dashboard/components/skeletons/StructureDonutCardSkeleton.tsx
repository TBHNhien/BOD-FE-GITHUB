import {
  DonutRingSkeleton,
  LegendSkeleton,
  SectionCardSkeleton,
  Skeleton,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";

/**
 * Khớp `StructureDonutCard` / `ExecutivePnlDonutCard`: vòng + chú giải 6:6 từ `sm`, xếp dọc dưới `sm`.
 * `legendLayout="below-split"`: vòng ở trên, chú giải 2 cột bên dưới (màn 1.3 Kinh Doanh).
 * `footerRow`: dòng Tổng cơ hội dưới vòng của `ExecutivePnlDonutCard`.
 */
export const StructureDonutCardSkeleton = ({
  rows = 4,
  splitDivider = false,
  footerRow = false,
  legendLayout = "side",
}: {
  rows?: number;
  splitDivider?: boolean;
  footerRow?: boolean;
  legendLayout?: "side" | "below-split";
}) => (
  <SectionCardSkeleton>
    <div className="@container">
      {legendLayout === "below-split" ? (
        <div className="grid grid-cols-1 items-center justify-items-center gap-4">
          <div className="mx-auto w-36 max-w-40">
            <DonutRingSkeleton className="w-full" />
          </div>
          <div className="grid w-full grid-cols-1 @min-[17rem]:grid-cols-2">
            <LegendSkeleton rows={Math.ceil(rows / 2)} className="@min-[17rem]:pr-4" />
            <LegendSkeleton
              rows={Math.floor(rows / 2)}
              className="border-border mt-2.5 @min-[17rem]:mt-0 @min-[17rem]:border-l @min-[17rem]:border-dashed @min-[17rem]:pl-4"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-center justify-items-center gap-4 sm:@min-[18rem]:grid-cols-2 sm:@min-[18rem]:justify-items-stretch sm:@min-[18rem]:gap-4">
          <div className="mx-auto w-36 max-w-40 sm:@min-[18rem]:w-full">
            <DonutRingSkeleton className="w-full" />
          </div>
          <div
            className={cn(
              "flex w-full min-w-0 items-center",
              splitDivider &&
                "sm:@min-[18rem]:border-border sm:@min-[18rem]:border-l sm:@min-[18rem]:border-dashed sm:@min-[18rem]:pl-4",
            )}
          >
            <LegendSkeleton rows={rows} />
          </div>
        </div>
      )}
      {footerRow && (
        <div className="border-border mt-4 flex items-center justify-between gap-3 border-t pt-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-3 w-16" />
        </div>
      )}
    </div>
  </SectionCardSkeleton>
);
