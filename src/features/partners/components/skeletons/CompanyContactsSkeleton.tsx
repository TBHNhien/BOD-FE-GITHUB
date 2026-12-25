import { Skeleton } from "@/shared/components";

export const CompanyContactsSkeleton = ({
  withHeading = true,
  compact = false,
  withAction = true,
}: {
  withHeading?: boolean;
  compact?: boolean;
  withAction?: boolean;
}) => (
  <div className="space-y-4" aria-hidden>
    {withHeading && (
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-5 w-48" />
        {withAction && <Skeleton className="h-8 w-36 rounded-full" />}
      </div>
    )}
    <div className={compact ? "grid grid-cols-1 gap-4" : "grid grid-cols-1 gap-4 lg:grid-cols-2"}>
      {Array.from({ length: 2 }, (_, index) => (
        <div key={index} className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
          <Skeleton className="h-6 w-40" />
          <div className="mt-4 space-y-3">
            {Array.from({ length: 3 }, (_, row) => (
              <div key={row} className="flex items-start gap-2">
                <Skeleton className="size-4 shrink-0" />
                <div className="space-y-1">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-5 w-40" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);
