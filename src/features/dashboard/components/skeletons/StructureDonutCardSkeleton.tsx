import { DonutRingSkeleton, LegendSkeleton, SectionCardSkeleton } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

/** Khớp `StructureDonutCard` / `ExecutivePnlDonutCard`: vòng + chú giải 6:6 từ `sm`, xếp dọc dưới `sm`. */
export const StructureDonutCardSkeleton = ({
  rows = 4,
  splitDivider = false,
}: {
  rows?: number;
  splitDivider?: boolean;
}) => (
  <SectionCardSkeleton>
    <div className="@container">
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
    </div>
  </SectionCardSkeleton>
);
