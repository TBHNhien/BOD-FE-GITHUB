"use client";

import { useCallback, useEffect, useRef } from "react";
import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  options: readonly SelectOption[];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  /** Gọi sau khi đổi giá trị — dùng để bắt option hành động (VD: Thêm khách hàng). */
  onValueChange?: (value: string) => void;
  /** Mục ghim dưới đáy dropdown, không cuộn theo danh sách. */
  pinnedOption?: SelectOption;
  /** Còn trang sau. Kéo gần cuối danh sách thì gọi `onLoadMore`. */
  hasMore?: boolean;
  isLoadingMore?: boolean;
  loadingMoreLabel?: string;
  onLoadMore?: () => void;
}

/** Mốc cuối danh sách: lọt vào khung cuộn của dropdown thì tải trang kế. */
const SelectLoadMore = ({ enabled, onLoadMore }: { enabled: boolean; onLoadMore: () => void }) => {
  const onLoadMoreRef = useRef(onLoadMore);

  useEffect(() => {
    onLoadMoreRef.current = onLoadMore;
  });

  const setNode = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node || !enabled) return undefined;
      const root = node.parentElement;
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) onLoadMoreRef.current();
        },
        { root, rootMargin: "48px" },
      );
      observer.observe(node);
      return () => observer.disconnect();
    },
    [enabled],
  );

  return <div ref={setNode} className="h-px" aria-hidden />;
};

export const SelectField = <TValues extends FieldValues>({
  name,
  label,
  options,
  placeholder = "Chọn giá trị",
  required = false,
  disabled,
  onValueChange,
  pinnedOption,
  hasMore = false,
  isLoadingMore = false,
  loadingMoreLabel,
  onLoadMore,
}: SelectFieldProps<TValues>) => {
  const { control } = useFormContext<TValues>();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState, formState }) => {
        const isDisabled = Boolean(disabled || formState.disabled);
        const errorMessage = fieldState.error?.message;

        return (
          <div className="space-y-1.5" data-field={name}>
            <Label htmlFor={name} className="text-foreground text-sm font-medium">
              {label}
              {required && <span className="text-destructive ml-0.5">*</span>}
            </Label>
            <Select
              disabled={isDisabled}
              value={field.value ? String(field.value) : undefined}
              onValueChange={(value) => {
                field.onChange(value);
                onValueChange?.(value);
              }}
            >
              <SelectTrigger
                id={name}
                aria-invalid={Boolean(errorMessage)}
                className="bg-background h-9 w-full"
              >
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              <SelectContent
                position="popper"
                className="max-h-72 w-(--radix-select-trigger-width)"
                scrollable={Boolean(onLoadMore)}
                footer={
                  pinnedOption ? (
                    <div className="border-border bg-popover border-t p-1">
                      <SelectItem value={pinnedOption.value} className="text-primary font-medium">
                        {pinnedOption.label}
                      </SelectItem>
                    </div>
                  ) : undefined
                }
              >
                {options.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
                {onLoadMore && (
                  <SelectLoadMore
                    key={options.length}
                    enabled={hasMore && !isLoadingMore}
                    onLoadMore={onLoadMore}
                  />
                )}
                {isLoadingMore && loadingMoreLabel && (
                  <p className="text-muted-foreground px-2.5 py-1.5 text-xs">{loadingMoreLabel}</p>
                )}
              </SelectContent>
            </Select>
            {Boolean(errorMessage) && (
              <p className="text-destructive text-xs font-medium">{errorMessage}</p>
            )}
          </div>
        );
      }}
    />
  );
};
