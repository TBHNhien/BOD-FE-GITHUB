"use client";

import { Plus, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { isForbiddenError } from "@/shared/api/errors";
import { Skeleton } from "@/shared/ui/skeleton";
import { AppButton } from "./AppButton";
import { AppSearchInput } from "./AppSearchInput";
import { LoadMoreButton } from "./LoadMoreButton";

export interface LinkOption {
  id: number;
  code: string;
  name: string;
}

export interface LinkOptionPickerProps {
  title: string;
  placeholder: string;
  emptyText: string;
  forbiddenText: string;
  keyword: string;
  onKeywordChange: (keyword: string) => void;
  options: readonly LinkOption[];
  isPending: boolean;
  error: unknown;
  onRetry: () => void;
  hasMore: boolean;
  isFetchingMore: boolean;
  isFetchMoreError: boolean;
  onLoadMore: () => void;
  onPick: (id: number) => void;
  disabled?: boolean;
}

/** Danh sách chọn có tìm kiếm và "Xem thêm" để gắn sản phẩm/đối tác vào một bản ghi. */
export const LinkOptionPicker = ({
  title,
  placeholder,
  emptyText,
  forbiddenText,
  keyword,
  onKeywordChange,
  options,
  isPending,
  error,
  onRetry,
  hasMore,
  isFetchingMore,
  isFetchMoreError,
  onLoadMore,
  onPick,
  disabled,
}: LinkOptionPickerProps) => {
  const tCommon = useTranslations("common");
  const hasInitialError = Boolean(error) && options.length === 0;

  return (
    <div className="space-y-3">
      <h4 className="text-foreground text-sm font-semibold">{title}</h4>
      <AppSearchInput
        value={keyword}
        onDebouncedValueChange={onKeywordChange}
        placeholder={placeholder}
        className="w-full"
      />
      {isPending && <Skeleton className="h-16 w-full rounded-xl" />}
      {hasInitialError && isForbiddenError(error) && (
        <p className="text-muted-foreground text-xs">{forbiddenText}</p>
      )}
      {hasInitialError && !isForbiddenError(error) && (
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-destructive text-xs font-medium">{tCommon("optionsLoadError")}</p>
          <AppButton
            type="button"
            size="sm"
            variant="outline"
            leftIcon={<RotateCcw className="size-3.5" />}
            onClick={onRetry}
          >
            {tCommon("retry")}
          </AppButton>
        </div>
      )}
      {!isPending && !hasInitialError && options.length === 0 && (
        <p className="text-muted-foreground text-xs">{emptyText}</p>
      )}
      {options.length > 0 && (
        <ul className="divide-border/70 divide-y">
          {options.map((option) => (
            <li key={option.id} className="flex items-center justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <p className="text-primary font-mono text-xs font-semibold">{option.code}</p>
                <p className="text-foreground text-sm leading-snug font-medium">{option.name}</p>
              </div>
              <AppButton
                type="button"
                size="sm"
                variant="outline"
                disabled={disabled}
                leftIcon={<Plus className="size-3.5" />}
                onClick={() => onPick(option.id)}
              >
                {tCommon("add")}
              </AppButton>
            </li>
          ))}
        </ul>
      )}
      {options.length > 0 && (
        <LoadMoreButton
          hasMore={hasMore}
          isLoading={isFetchingMore}
          isError={isFetchMoreError}
          onLoadMore={onLoadMore}
        />
      )}
    </div>
  );
};
