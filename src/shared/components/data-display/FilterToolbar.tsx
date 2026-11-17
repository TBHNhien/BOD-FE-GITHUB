"use client";

import type { ReactNode } from "react";
import { SlidersHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";
import { useIsBelowDesktop } from "@/shared/hooks/use-is-below-desktop";
import { AppButton } from "./AppButton";
import { AppSearchInput } from "./AppSearchInput";

export interface FilterToolbarProps {
  start?: ReactNode;
  searchValue: string;
  onSearchChange: (nextValue: string) => void;
  searchPlaceholder?: string;
  inlineFilters?: ReactNode;
  activeFilterCount?: number;
  onOpenFilter?: () => void;
  actions?: ReactNode;
}

export const FilterToolbar = ({
  start,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  inlineFilters,
  activeFilterCount = 0,
  onOpenFilter,
  actions,
}: FilterToolbarProps) => {
  const t = useTranslations("common");
  const isBelowDesktop = useIsBelowDesktop();

  const showInlineFilters = Boolean(inlineFilters) && !isBelowDesktop;
  const showFilterButton = Boolean(onOpenFilter) && (!inlineFilters || isBelowDesktop);

  return (
    <div className="border-border bg-card flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3">
      <div className="flex flex-1 flex-wrap items-center gap-2.5">
        {Boolean(start) && <div className="flex items-center gap-2">{start}</div>}

        <AppSearchInput
          value={searchValue}
          onDebouncedValueChange={onSearchChange}
          placeholder={searchPlaceholder}
        />

        {showInlineFilters && (
          <div className="flex flex-wrap items-center gap-2.5">{inlineFilters}</div>
        )}

        {showFilterButton && (
          <AppButton
            type="button"
            variant={activeFilterCount > 0 ? "secondary" : "outline"}
            onClick={onOpenFilter}
            leftIcon={<SlidersHorizontal className="size-4" />}
            className="h-9"
          >
            {activeFilterCount > 0
              ? t("filterWithCount", { count: activeFilterCount })
              : t("filter")}
          </AppButton>
        )}
      </div>

      {Boolean(actions) && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
};
