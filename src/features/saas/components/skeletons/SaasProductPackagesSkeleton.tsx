import { Skeleton } from "@/shared/components";

export const SaasProductPackagesSkeleton = () => (
  <div className="@container space-y-4">
    <Skeleton className="h-5 w-44" />
    <div className="grid min-w-0 grid-cols-1 items-stretch gap-3 md:grid-cols-2 xl:@min-[25rem]:grid-cols-4">
      {Array.from({ length: 4 }, (_, index) => (
        <div
          key={index}
          className="bg-muted/50 @container/plan flex min-w-0 flex-col gap-3 overflow-visible rounded-xl p-3 xl:@min-[25rem]:@max-[32rem]:px-1"
        >
          <div className="flex items-center gap-1">
            <Skeleton className="size-4 shrink-0" />
            <Skeleton className="h-4 w-16 max-w-full" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <Skeleton className="h-5 w-full" />
            <div className="border-border mt-auto flex min-w-0 items-center justify-between gap-1 border-t pt-3">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-4" />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);
