import { Skeleton } from "@/shared/ui/skeleton";
import { cn } from "@/shared/utils/cn";
import { DashboardSkeleton } from "./DashboardSkeleton";
import { Message } from "./Message";

export interface TableSkeletonProps {
  rows?: number;
  showPagination?: boolean;
}

export const TableSkeleton = ({ rows = 6, showPagination = true }: TableSkeletonProps) => (
  <div role="status" aria-busy="true" aria-live="polite" className="space-y-3">
    <span className="sr-only">
      <Message id="labels.common.loadingListData" />
    </span>

    <div className="border-border bg-card overflow-hidden rounded-2xl border shadow-2xs">
      <div className="border-border bg-muted/40 flex h-11 items-center gap-4 border-b px-4">
        <Skeleton className="h-3.5 w-24" />
        <Skeleton className="h-3.5 w-44" />
        <Skeleton className="hidden h-3.5 w-20 md:block" />
        <Skeleton className="hidden h-3.5 w-28 lg:block" />
        <Skeleton className="ml-auto h-3.5 w-20" />
        <Skeleton className="h-3.5 w-24" />
      </div>

      <div className="divide-border divide-y">
        {Array.from({ length: rows }).map((_, idx) => (
          <div key={idx} className="flex items-center gap-4 px-4 py-3.5">
            <Skeleton className="h-4 w-24 shrink-0" />
            <div className="min-w-0 flex-1 space-y-1.5">
              <Skeleton className="h-4 w-48 max-w-full" />
              <Skeleton className="h-3 w-28" />
            </div>
            <Skeleton className="hidden h-5 w-16 rounded-md md:block" />
            <div className="hidden w-28 space-y-1.5 lg:block">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-2 w-full rounded-full" />
            </div>
            <Skeleton className="hidden h-4 w-20 sm:block" />
            <Skeleton className="h-6 w-24 shrink-0 rounded-full" />
          </div>
        ))}
      </div>
    </div>

    {showPagination && (
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 py-1">
        <Skeleton className="h-4 w-48" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-8 w-20 rounded-full" />
          <Skeleton className="h-8 w-20 rounded-full" />
        </div>
      </div>
    )}
  </div>
);

export interface KanbanSkeletonProps {
  columns?: number;
  cardsPerColumn?: number;
}

export const KanbanSkeleton = ({ columns = 4, cardsPerColumn = 3 }: KanbanSkeletonProps) => (
  <div
    role="status"
    aria-busy="true"
    aria-live="polite"
    className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"
  >
    <span className="sr-only">
      <Message id="labels.common.loadingKanbanBoard" />
    </span>
    {Array.from({ length: columns }).map((_, colIdx) => (
      <div key={colIdx} className="bg-muted/35 flex flex-col rounded-2xl p-3.5">
        <div className="mb-3 flex items-center justify-between px-1">
          <Skeleton className="h-6 w-28 rounded-full" />
          <Skeleton className="h-5 w-7 rounded-full" />
        </div>

        <div className="space-y-3">
          {Array.from({ length: cardsPerColumn }).map((__, cardIdx) => (
            <div
              key={cardIdx}
              className="border-border bg-card space-y-2.5 rounded-xl border p-3.5 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-3.5 w-16" />
              </div>
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-3 w-3/5" />
              <Skeleton className="h-2 w-full rounded-full" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

const CARD_GRID_CLASS: Record<2 | 3 | 4, string> = {
  2: "grid-cols-1 gap-4 lg:grid-cols-2",
  3: "grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3",
  4: "grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4",
};

export interface DataCardSkeletonProps {
  count?: number;
  columns?: 2 | 3 | 4;
  showTags?: boolean;
}

export const DataCardSkeleton = ({
  count = 6,
  columns = 3,
  showTags = false,
}: DataCardSkeletonProps) => (
  <div
    role="status"
    aria-busy="true"
    aria-live="polite"
    className={cn("grid", CARD_GRID_CLASS[columns])}
  >
    <span className="sr-only">
      <Message id="labels.common.loadingCardList" />
    </span>
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={idx}
        className="border-border bg-card flex flex-col justify-between rounded-2xl border p-5 shadow-2xs"
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 shrink-0 rounded-xl" />
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
            <Skeleton className="h-6 w-24 shrink-0 rounded-full" />
          </div>

          <div className="mt-4 space-y-2">
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3.5 w-4/5" />
          </div>

          {showTags && (
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              <Skeleton className="h-6 w-20 rounded-lg" />
              <Skeleton className="h-6 w-24 rounded-lg" />
              <Skeleton className="h-6 w-16 rounded-lg" />
            </div>
          )}
        </div>

        <div className="border-border mt-5 flex items-center justify-between border-t pt-3.5">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-28" />
        </div>
      </div>
    ))}
  </div>
);

export const DetailFormSkeleton = () => (
  <div role="status" aria-busy="true" aria-live="polite" className="space-y-4">
    <span className="sr-only">
      <Message id="labels.common.loadingDetails" />
    </span>

    <div className="border-border bg-card grid grid-cols-1 gap-5 rounded-2xl border px-5 py-4 shadow-2xs lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-4">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-36" />
        </div>
        <Skeleton className="h-2.5 w-full rounded-full" />
      </div>

      <div className="divide-border/70 border-border/70 grid grid-cols-3 divide-x border-t pt-4 lg:border-t-0 lg:pt-0">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} className="space-y-1.5 px-4 first:pl-0 last:pr-0">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-6 w-24 rounded-full" />
          </div>
        ))}
      </div>
    </div>

    <div className="bg-muted inline-flex h-10 items-center gap-1.5 rounded-xl p-1">
      <Skeleton className="bg-card h-8 w-32 rounded-lg" />
      <Skeleton className="h-8 w-28 rounded-lg" />
      <Skeleton className="h-8 w-28 rounded-lg" />
    </div>

    {Array.from({ length: 2 }).map((_, secIdx) => (
      <div key={secIdx} className="border-border bg-card rounded-2xl border p-6 shadow-2xs">
        <div className="mb-5 flex items-center gap-3">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-44" />
            <Skeleton className="h-3 w-64 max-w-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((__, fieldIdx) => (
            <div key={fieldIdx} className="space-y-2">
              <Skeleton className="h-3.5 w-28" />
              <Skeleton className="h-9 w-full rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export const NotificationListSkeleton = ({ rows = 4 }: { rows?: number }) => (
  <div role="status" aria-busy="true" className="divide-border/70 divide-y">
    <span className="sr-only">
      <Message id="labels.common.loadingNotifications" />
    </span>
    {Array.from({ length: rows }).map((_, idx) => (
      <div key={idx} className="flex items-start gap-3 px-4 py-3">
        <Skeleton className="mt-0.5 size-8 shrink-0 rounded-full" />
        <div className="min-w-0 flex-1 space-y-1.5">
          <Skeleton className="h-3.5 w-3/4" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
          <Skeleton className="h-2.5 w-28" />
        </div>
      </div>
    ))}
  </div>
);

export type PageLoadingVariant = "dashboard" | "table" | "cards" | "detail";

const renderLoadingBody = (variant: PageLoadingVariant) => {
  if (variant === "dashboard") return <DashboardSkeleton />;
  if (variant === "cards") return <DataCardSkeleton count={6} columns={3} />;
  if (variant === "detail") return <DetailFormSkeleton />;
  return <TableSkeleton rows={6} />;
};

export const PageLoading = ({
  variant = "table",
  withHeader = false,
}: {
  variant?: PageLoadingVariant;
  withHeader?: boolean;
}) => (
  <div className="space-y-6">
    {withHeader && (
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-7 w-56" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
        <div className="flex items-center gap-2.5">
          <Skeleton className="h-9 w-28 rounded-full" />
          <Skeleton className="size-9 rounded-full" />
        </div>
      </div>
    )}
    {renderLoadingBody(variant)}
  </div>
);
