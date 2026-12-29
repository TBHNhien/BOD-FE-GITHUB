import { Skeleton } from "@/shared/ui/skeleton";
import { Message } from "./Message";

const BAR_HEIGHTS = ["h-24", "h-28", "h-32", "h-28", "h-36", "h-40"] as const;

export const DashboardSkeleton = () => (
  <div role="status" aria-busy="true" aria-live="polite" className="space-y-7">
    <span className="sr-only">
      <Message id="labels.common.loadingExecutiveReportData" />
    </span>

    {/* Zone 1: Financial Performance (8 cols) + Profit Margin Gauge (4 cols) */}
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="border-border bg-card rounded-2xl border p-6 shadow-2xs lg:col-span-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-3.5 w-64" />
          </div>
          <div className="flex items-center gap-4">
            <Skeleton className="h-3.5 w-20" />
            <Skeleton className="h-3.5 w-20" />
            <Skeleton className="h-3.5 w-24" />
          </div>
        </div>

        <div className="divide-border border-border mt-5 grid grid-cols-1 gap-4 border-y py-4 sm:grid-cols-3 sm:gap-0 sm:divide-x">
          <div className="space-y-2 sm:pr-5">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-3.5 w-36" />
          </div>
          <div className="space-y-2 sm:px-5">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-6 w-28" />
            <Skeleton className="h-3.5 w-32" />
          </div>
          <div className="space-y-2 sm:pl-5">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-3.5 w-36" />
          </div>
        </div>

        <div className="mt-6 flex h-44 items-end justify-between gap-3 px-2 pt-4">
          {BAR_HEIGHTS.map((heightClass, idx) => (
            <div key={idx} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex w-full items-end justify-center gap-1.5">
                <Skeleton className={`w-4 rounded-t-md ${heightClass}`} />
                <Skeleton className="h-20 w-4 rounded-t-md" />
              </div>
              <Skeleton className="h-3 w-8" />
            </div>
          ))}
        </div>
      </div>

      <div className="border-border bg-card flex flex-col justify-between rounded-2xl border p-6 shadow-2xs lg:col-span-4">
        <div className="space-y-2">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-3.5 w-52" />
        </div>

        <div className="my-6 flex flex-col items-center justify-center gap-3">
          <Skeleton className="size-40 rounded-full" />
          <Skeleton className="h-6 w-28 rounded-full" />
        </div>

        <div className="divide-border border-border grid grid-cols-2 divide-x border-t pt-4">
          <div className="space-y-1.5 pr-4">
            <Skeleton className="h-3.5 w-20" />
            <Skeleton className="h-6 w-16" />
          </div>
          <div className="space-y-1.5 pl-4">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-6 w-16" />
          </div>
        </div>
      </div>
    </div>

    {/* Zone 2: 4-Card KPI Strip */}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div
          key={idx}
          className="border-border bg-card flex items-center justify-between gap-3.5 rounded-2xl border px-5 py-4 shadow-2xs"
        >
          <div className="flex items-center gap-3.5">
            <Skeleton className="size-10 shrink-0 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-7 w-14" />
            </div>
          </div>
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      ))}
    </div>

    {/* Zone 3: Priority Portfolio Table Card */}
    <div className="border-border bg-card rounded-2xl border p-6 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-3.5 w-64" />
        </div>
        <Skeleton className="h-8 w-28 rounded-full" />
      </div>

      <div className="divide-border/70 border-border mt-5 divide-y border-t">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4 py-3.5">
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-3.5 w-32" />
            </div>
            <Skeleton className="hidden h-2.5 w-28 rounded-full md:block" />
            <Skeleton className="hidden h-4 w-20 sm:block" />
            <Skeleton className="h-6 w-24 rounded-full" />
          </div>
        ))}
      </div>
    </div>

    {/* Zone 4: 3-Column Ecosystem Row */}
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, colIdx) => (
        <div key={colIdx} className="border-border bg-card rounded-2xl border p-6 shadow-2xs">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-3.5 w-48" />
            </div>
            <Skeleton className="size-9 rounded-full" />
          </div>

          <div className="divide-border/70 border-border mt-5 divide-y border-t">
            {Array.from({ length: 3 }).map((__, rowIdx) => (
              <div key={rowIdx} className="flex items-center justify-between gap-3 py-3.5">
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);
