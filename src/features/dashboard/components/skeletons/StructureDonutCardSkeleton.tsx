import {
  DonutRingSkeleton,
  LegendSkeleton,
  SectionCardSkeleton,
  Skeleton,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";

/**
 * Khớp `StructureDonutCard` / `ExecutivePnlDonutCard`:
 * `below-split` (mặc định — chuẩn BOD 16/12): vòng ở trên, đường nét liền, chú giải 2 cột bên dưới.
 * `side`: vòng + chú giải 6:6 từ `sm`.
 */
export const StructureDonutCardSkeleton = ({
  rows = 4,
  splitDivider = false,
  footerRow = false,
  legendLayout = "below-split",
}: {
  rows?: number;
  splitDivider?: boolean;
  footerRow?: boolean;
  legendLayout?: "side" | "below-split";
}) => (
  <SectionCardSkeleton className="h-full">
    <div className="@container">
      {legendLayout === "below-split" ? (
        <div className="grid grid-cols-1 items-center justify-items-center gap-4">
          <div className="mx-auto w-40 shrink-0">
            <DonutRingSkeleton className="w-full" />
          </div>
          <div className="border-border w-full border-t pt-3">
            <LegendSkeleton rows={rows} columns={2} />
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
