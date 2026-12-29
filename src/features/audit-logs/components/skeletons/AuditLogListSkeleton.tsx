"use client";

import { createColumnHelper } from "@tanstack/react-table";
import {
  DataTable,
  FilterToolbarSkeleton,
  PageSkeleton,
  Skeleton,
  SkeletonStatus,
  type SharedTableFeatures,
} from "@/shared/components";

const rows = Array.from({ length: 6 }, (_, index) => ({ id: String(index) }));
const column = createColumnHelper<SharedTableFeatures, (typeof rows)[number]>();
const columns = column.columns([
  column.display({
    id: "createdAt",
    header: () => <Skeleton className="h-3.5 w-16" />,
    cell: () => <Skeleton className="h-4 w-32" />,
  }),
  column.display({
    id: "creatorName",
    header: () => <Skeleton className="h-3.5 w-28" />,
    cell: () => <Skeleton className="h-4 w-28" />,
  }),
  column.display({
    id: "action",
    header: () => <Skeleton className="h-3.5 w-16" />,
    cell: () => <Skeleton className="h-6 w-20 rounded-full" />,
  }),
  column.display({
    id: "entityTable",
    header: () => <Skeleton className="h-3.5 w-20" />,
    cell: () => <Skeleton className="h-4 w-32" />,
  }),
  column.display({
    id: "modifiedFields",
    header: () => <Skeleton className="h-3.5 w-24" />,
    cell: () => <Skeleton className="h-4 w-36" />,
  }),
  column.display({
    id: "actions",
    cell: () => <Skeleton className="ml-auto size-8 rounded-full" />,
  }),
]);

export const AuditLogListSkeleton = () => (
  <SkeletonStatus label="labels.auditLogs.loadingSystemLogs" className="space-y-3">
    <div aria-hidden="true">
      <DataTable data={rows} columns={columns} />
    </div>

    <div className="border-border bg-card flex flex-col gap-3 rounded-2xl border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <Skeleton className="h-4 w-44" />
      <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-end">
        <Skeleton className="h-8 w-28 rounded-full" />
        <div className="flex shrink-0 items-center gap-2 sm:gap-1.5">
          <Skeleton className="size-8 rounded-full sm:w-20" />
          <Skeleton className="h-8 w-12 rounded-full" />
          <Skeleton className="size-8 rounded-full sm:w-20" />
        </div>
      </div>
    </div>
  </SkeletonStatus>
);

/** Fallback cấp route: nhóm Nhật ký chỉ có một màn nên không có hàng tab, cũng không có nút hành động. */
export const AuditLogListPageSkeleton = () => (
  <PageSkeleton>
    <div className="space-y-4">
      <FilterToolbarSkeleton filters={1} />
      <AuditLogListSkeleton />
    </div>
  </PageSkeleton>
);
