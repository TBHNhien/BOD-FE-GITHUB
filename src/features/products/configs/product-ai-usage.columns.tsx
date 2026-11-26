import { createColumnHelper } from "@tanstack/react-table";
import { RowActionsMenu, TruncatedText, type SharedTableFeatures } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import type { ProductAiUsage } from "../types/product-ai.type";
import { formatAiMoney, formatUsageDate } from "../utils/product-ai.format";

const columnHelper = createColumnHelper<SharedTableFeatures, ProductAiUsage>();

interface BuildProductAiUsageColumnsOptions {
  tColumns: (key: string) => string;
  canUpdate: boolean;
  onEdit: (usage: ProductAiUsage) => void;
  onDelete: (usage: ProductAiUsage) => void;
}

export const buildProductAiUsageColumns = ({
  tColumns,
  canUpdate,
  onEdit,
  onDelete,
}: BuildProductAiUsageColumnsOptions) =>
  columnHelper.columns([
    columnHelper.accessor("usageDate", {
      header: () => tColumns("date"),
      cell: ({ getValue }) => (
        <span className="text-foreground text-xs font-medium whitespace-nowrap tabular-nums">
          {formatUsageDate(getValue())}
        </span>
      ),
    }),
    columnHelper.accessor("aiModelDisplayName", {
      header: () => tColumns("model"),
      cell: ({ row }) => (
        <div className="max-w-44 min-w-32 space-y-0.5 whitespace-normal">
          <div className="text-foreground text-sm font-semibold">
            {row.original.aiModelDisplayName}
          </div>
          <div className="text-muted-foreground font-mono text-xs">{row.original.modelName}</div>
        </div>
      ),
    }),
    columnHelper.accessor("taskName", {
      header: () => tColumns("task"),
      cell: ({ getValue }) => (
        <div className="max-w-48 min-w-32">
          <TruncatedText
            text={getValue()}
            lines={2}
            className="text-foreground font-mono text-xs"
          />
        </div>
      ),
    }),
    columnHelper.accessor("requestCount", {
      header: () => tColumns("requests"),
      cell: ({ row }) => (
        <div className="space-y-0.5 text-right whitespace-nowrap tabular-nums">
          <div className="text-foreground text-sm font-semibold">
            {formatNumber(row.original.requestCount)}
          </div>
          {row.original.errorCount > 0 && (
            <div className="text-destructive text-xs font-medium">
              {formatNumber(row.original.errorCount)} {tColumns("errorsSuffix")}
            </div>
          )}
        </div>
      ),
    }),
    columnHelper.accessor("totalTokens", {
      header: () => tColumns("tokens"),
      cell: ({ row }) => (
        <div className="space-y-0.5 text-right whitespace-nowrap tabular-nums">
          <div className="text-foreground text-sm font-semibold">
            {formatNumber(row.original.totalTokens)}
          </div>
          <div className="text-muted-foreground text-xs">
            {formatNumber(row.original.inputTokens)} / {formatNumber(row.original.outputTokens)}
          </div>
        </div>
      ),
    }),
    columnHelper.accessor("cost", {
      header: () => tColumns("cost"),
      cell: ({ row }) => (
        <span className="text-foreground text-sm font-semibold whitespace-nowrap tabular-nums">
          {formatAiMoney(row.original.cost, row.original.currency)}
        </span>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: () => "",
      cell: ({ row }) => (
        <RowActionsMenu
          onEdit={() => onEdit(row.original)}
          readOnly={!canUpdate}
          onDelete={canUpdate ? () => onDelete(row.original) : undefined}
        />
      ),
    }),
  ]);
