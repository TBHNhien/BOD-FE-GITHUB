"use client";

import type { ReactNode } from "react";
import { SlidersHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import { useIsBelowDesktop } from "@/shared/hooks/use-is-below-desktop";
import { AppButton } from "./AppButton";
import { AppSearchInput } from "./AppSearchInput";

export interface FilterToolbarProps {
  /** Nằm trong section đã có khung: bỏ viền/padding phụ và giới hạn search. */
  embedded?: boolean;
  start?: ReactNode;
  searchValue?: string;
  onSearchChange?: (nextValue: string) => void;
  searchPlaceholder?: string;
  /** Mặc định hiện ô tìm; tắt khi màn chỉ cần pill filter (VD chọn tỉnh). */
  showSearch?: boolean;
  inlineFilters?: ReactNode;
  activeFilterCount?: number;
  onOpenFilter?: () => void;
  actions?: ReactNode;
}

export const FilterToolbar = ({
  embedded = false,
  start,
  searchValue = "",
  onSearchChange,
  searchPlaceholder,
  showSearch = true,
  inlineFilters,
  activeFilterCount = 0,
  onOpenFilter,
  actions,
}: FilterToolbarProps) => {
  const t = useTranslations("common");
  const isBelowDesktop = useIsBelowDesktop();

  const showInlineFilters = Boolean(inlineFilters) && !isBelowDesktop;
  const showFilterButton = Boolean(onOpenFilter) && (!inlineFilters || isBelowDesktop);
  const hasSecondaryControls = showFilterButton || Boolean(actions);

  return (
    <div
      className={cn(
        "flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3",
        !embedded && "border-border bg-card rounded-2xl border p-3",
      )}
    >
      <div className="flex flex-col gap-2.5 sm:flex-1 sm:flex-row sm:flex-wrap sm:items-center">
        {Boolean(start) && <div className="flex items-center gap-2">{start}</div>}

        {showSearch && (
          <AppSearchInput
            value={searchValue}
            onDebouncedValueChange={onSearchChange ?? (() => undefined)}
            placeholder={searchPlaceholder}
            className={cn("sm:min-w-0 sm:flex-1", embedded && "sm:max-w-sm")}
          />
        )}

        {showInlineFilters && (
          <div className="flex flex-wrap items-center gap-2.5">{inlineFilters}</div>
        )}

        {hasSecondaryControls && (
          <div className="flex flex-wrap items-center justify-between gap-2 sm:contents">
            {showFilterButton ? (
              <AppButton
                type="button"
                variant={activeFilterCount > 0 ? "secondary" : "outline"}
                onClick={onOpenFilter}
                leftIcon={<SlidersHorizontal className="size-4" />}
                className="h-9 shrink-0"
              >
                {activeFilterCount > 0
                  ? t("filterWithCount", { count: activeFilterCount })
                  : t("filter")}
              </AppButton>
            ) : (
              <span className="sm:hidden" />
            )}

            {Boolean(actions) && (
              <div className="flex shrink-0 items-center gap-2 sm:ml-auto">{actions}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
