"use client";

import { tableFeatures, useTable, type ColumnDef, type RowData } from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/table";
import { cn } from "@/shared/utils/cn";

export const sharedTableFeatures = tableFeatures({});
export type SharedTableFeatures = typeof sharedTableFeatures;

const EMPTY_ROWS: never[] = [];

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

  const table = useTable({
    features: sharedTableFeatures,
    columns,
    data: safeRows,
    getRowId,
  });

  return (
    <div className="border-border bg-card overflow-hidden rounded-2xl border">
      <Table className={minWidthClassName}>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="bg-muted/40 hover:bg-muted/40">
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className="text-muted-foreground h-11 px-4 text-xs font-semibold tracking-wider uppercase"
                >
                  {!header.isPlaceholder && <table.FlexRender header={header} />}
                </TableHead>
              ))}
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
                "transition-colors",
                Boolean(onRowClick) &&
                  "hover:bg-muted/50 focus-visible:bg-muted/60 cursor-pointer outline-none",
              )}
            >
              {row.getAllCells().map((cell) => (
                <TableCell key={cell.id} className="px-4 py-3.5 text-sm tabular-nums">
                  <table.FlexRender cell={cell} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
