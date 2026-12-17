"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { AppButton } from "./AppButton";

export const DATA_PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

export interface DataPaginationProps {
  page: number;
  pageSize: number;
  total: number;
  disabled?: boolean;
  onPageChange: (nextPage: number) => void;
  onPageSizeChange?: (nextPageSize: number) => void;
}

export const DataPagination = ({
  page,
  pageSize,
  total,
  disabled = false,
  onPageChange,
  onPageSizeChange,
}: DataPaginationProps) => {
  const t = useTranslations("common");
  const safePageSize = (DATA_PAGE_SIZE_OPTIONS as readonly number[]).includes(pageSize)
    ? pageSize
    : DATA_PAGE_SIZE_OPTIONS[0];
  const totalPages = Math.max(1, Math.ceil(total / safePageSize));
  const from = total === 0 ? 0 : (page - 1) * safePageSize + 1;
  const to = Math.min(total, page * safePageSize);

  return (
    <div className="border-border bg-card flex flex-col gap-3 rounded-2xl border px-4 py-3 tabular-nums sm:flex-row sm:items-center sm:justify-between">
      <p className="text-muted-foreground text-xs">{t("showingRange", { from, to, total })}</p>

      <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-end sm:gap-2">
        {Boolean(onPageSizeChange) && (
          <Select
            disabled={disabled}
            value={String(safePageSize)}
            onValueChange={(v) => onPageSizeChange?.(Number(v))}
          >
            <SelectTrigger className="h-8 w-auto min-w-28 shrink-0 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DATA_PAGE_SIZE_OPTIONS.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {t("rowsPerPage", { size })}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <div className="flex shrink-0 items-center gap-2 sm:gap-1.5">
          <AppButton
            type="button"
            variant="outline"
            size="icon-sm"
            className="sm:hidden"
            disabled={disabled || page <= 1}
            aria-label={t("previous")}
            onClick={() => onPageChange(page - 1)}
          >
            <ChevronLeft className="size-3.5" />
          </AppButton>
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            className="hidden sm:inline-flex"
            disabled={disabled || page <= 1}
            leftIcon={<ChevronLeft className="size-3.5" />}
            onClick={() => onPageChange(page - 1)}
          >
            {t("previous")}
          </AppButton>

          <span className="bg-muted text-foreground inline-flex h-8 min-w-12 items-center justify-center rounded-full px-3 text-xs font-medium whitespace-nowrap tabular-nums">
            {page} / {totalPages}
          </span>

          <AppButton
            type="button"
            variant="outline"
            size="icon-sm"
            className="sm:hidden"
            disabled={disabled || page >= totalPages}
            aria-label={t("next")}
            onClick={() => onPageChange(page + 1)}
          >
            <ChevronRight className="size-3.5" />
          </AppButton>
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            className="hidden sm:inline-flex"
            disabled={disabled || page >= totalPages}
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
