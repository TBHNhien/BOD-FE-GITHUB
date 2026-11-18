"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { AppButton } from "./AppButton";

const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

export interface DataPaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (nextPage: number) => void;
  onPageSizeChange?: (nextPageSize: number) => void;
}

export const DataPagination = ({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
}: DataPaginationProps) => {
  const t = useTranslations("common");
  const safePageSize = (PAGE_SIZE_OPTIONS as readonly number[]).includes(pageSize)
    ? pageSize
    : PAGE_SIZE_OPTIONS[0];
  const totalPages = Math.max(1, Math.ceil(total / safePageSize));
  const from = total === 0 ? 0 : (page - 1) * safePageSize + 1;
  const to = Math.min(total, page * safePageSize);

  return (
    <div className="border-border bg-card flex flex-col gap-3 rounded-2xl border px-4 py-3 tabular-nums sm:flex-row sm:items-center sm:justify-between">
      <p className="text-muted-foreground text-xs">{t("showingRange", { from, to, total })}</p>

      <div className="flex items-center gap-2">
        {Boolean(onPageSizeChange) && (
          <Select value={String(safePageSize)} onValueChange={(v) => onPageSizeChange?.(Number(v))}>
            <SelectTrigger className="h-8 w-28 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PAGE_SIZE_OPTIONS.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {t("rowsPerPage", { size })}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <div className="flex items-center gap-1.5">
          <AppButton
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            leftIcon={<ChevronLeft className="size-3.5" />}
          >
            {t("previous")}
          </AppButton>
          <span className="text-foreground px-2 text-xs font-medium">
            {page} / {totalPages}
          </span>
          <AppButton
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            {t("next")}
            <ChevronRight className="size-3.5" />
          </AppButton>
        </div>
      </div>
    </div>
  );
};
