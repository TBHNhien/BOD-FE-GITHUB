"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { tableFeatures, useTable, type ColumnDef, type RowData } from "@tanstack/react-table";
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/table";
import { cn } from "@/shared/utils/cn";

export const sharedTableFeatures = tableFeatures({});
export type SharedTableFeatures = typeof sharedTableFeatures;

const EMPTY_ROWS: never[] = [];
const STICKY_ACTION_COLUMN_ID = "actions";

export interface DataTableProps<TData extends RowData> {
  data: TData[] | undefined;
  columns: ColumnDef<SharedTableFeatures, TData>[];
  getRowId?: (row: TData, index: number) => string;
  onRowClick?: (row: TData) => void;
  minWidthClassName?: string;
}

export const DataTable = <TData extends RowData>({
  data,
  columns,
  getRowId,
  onRowClick,
  minWidthClassName = "min-w-[820px]",
}: DataTableProps<TData>) => {
  const safeRows = data ?? (EMPTY_ROWS as TData[]);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [isPinnedShadowVisible, setIsPinnedShadowVisible] = useState(false);

  const updatePinnedShadow = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const hasRemainingRightScroll = el.scrollWidth - el.clientWidth - el.scrollLeft > 1;
    setIsPinnedShadowVisible(hasRemainingRightScroll);
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    updatePinnedShadow();

    const observer = new ResizeObserver(() => {
      updatePinnedShadow();
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [safeRows.length, columns.length, updatePinnedShadow]);

  const table = useTable({
    features: sharedTableFeatures,
    columns,
    data: safeRows,
    getRowId,
  });

  const pinnedDividerClasses = isPinnedShadowVisible
    ? "border-border/80 border-l shadow-[-8px_0_14px_-8px_rgba(23,37,30,0.10)] dark:shadow-[-8px_0_16px_-8px_rgba(0,0,0,0.45)]"
    : "";

  return (
    <div className="border-border bg-card overflow-hidden rounded-2xl border">
      <div
        ref={scrollContainerRef}
        data-slot="table-container"
        onScroll={updatePinnedShadow}
        className="relative w-full overflow-x-auto"
      >
        <table data-slot="table" className={cn("w-full caption-bottom text-sm", minWidthClassName)}>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="bg-muted/40 hover:bg-muted/40">
                {headerGroup.headers.map((header) => {
                  const isStickyAction = header.column.id === STICKY_ACTION_COLUMN_ID;

                  return (
                    <TableHead
                      key={header.id}
                      className={cn(
                        "text-muted-foreground h-11 px-4 text-xs font-semibold tracking-wider uppercase",
                        isStickyAction &&
                          "sticky right-0 z-20 w-14 bg-[color-mix(in_oklab,var(--muted)_40%,var(--card))] px-3 text-right",
                        isStickyAction && pinnedDividerClasses,
                      )}
                    >
                      {!header.isPlaceholder && <table.FlexRender header={header} />}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                tabIndex={onRowClick ? 0 : undefined}
                onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                onKeyDown={
                  onRowClick
                    ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onRowClick(row.original);
                        }
                      }
                    : undefined
                }
                className={cn(
                  "group/row transition-colors",
                  Boolean(onRowClick) &&
                    "hover:bg-muted/50 focus-visible:bg-muted/60 cursor-pointer outline-none",
                )}
              >
                {row.getAllCells().map((cell) => {
                  const isStickyAction = cell.column.id === STICKY_ACTION_COLUMN_ID;

                  return (
                    <TableCell
                      key={cell.id}
                      className={cn(
                        "px-4 py-3.5 text-sm tabular-nums",
                        isStickyAction &&
                          "bg-card sticky right-0 z-10 w-14 px-3 text-right transition-colors group-hover/row:bg-[color-mix(in_oklab,var(--muted)_50%,var(--card))] group-focus-visible/row:bg-[color-mix(in_oklab,var(--muted)_60%,var(--card))] group-has-aria-expanded/row:bg-[color-mix(in_oklab,var(--muted)_50%,var(--card))]",
                        isStickyAction && pinnedDividerClasses,
                      )}
                    >
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </table>
      </div>
    </div>
  );
};
