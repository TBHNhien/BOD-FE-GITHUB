import { Skeleton } from "@/shared/ui/skeleton";

export const TableSkeleton = ({ rows = 5 }: { rows?: number }) => (
  <div className="border-border bg-card overflow-hidden rounded-2xl border p-4">
    <div className="border-border mb-4 flex items-center gap-4 border-b pb-3">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-4 w-44" />
      <Skeleton className="h-4 w-24" />
      <Skeleton className="ml-auto h-4 w-20" />
    </div>
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, idx) => (
        <div key={idx} className="flex items-center gap-4 py-1.5">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-52" />
          <Skeleton className="h-4 w-28" />
          <Skeleton className="ml-auto h-6 w-24 rounded-full" />
        </div>
      ))}
    </div>
  </div>
);

export const DataCardSkeleton = ({ count = 4 }: { count?: number }) => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {Array.from({ length: count }).map((_, idx) => (
      <div key={idx} className="border-border bg-card rounded-2xl border p-5">
        <Skeleton className="h-10 w-10 rounded-xl" />
        <Skeleton className="mt-4 h-7 w-20" />
        <Skeleton className="mt-2 h-4 w-32" />
      </div>
    ))}
  </div>
);

export const PageLoading = () => (
  <div className="space-y-5">
    <DataCardSkeleton count={4} />
    <TableSkeleton rows={6} />
  </div>
);
