"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { Input } from "@/shared/ui/input";
import { FieldLabel } from "./FieldLabel";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { cn } from "@/shared/utils/cn";
import { removeVietnameseTones } from "@/shared/utils/text-search";
import { tmOptional } from "@/shared/utils/message.utils";
import { tm } from "@/shared/utils/message.utils";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  options: readonly SelectOption[];
  placeholder?: string;
  /** Bật ô gõ lọc nhanh (hỗ trợ tiếng Việt không dấu) ngay trong dropdown. */
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
  required?: boolean;
  /** Giải thích ngắn hiện ở biểu tượng `?` cạnh nhãn. */
  tooltip?: string;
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

const normalize = (text: string) => removeVietnameseTones(text).toLowerCase().trim();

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

interface SearchableSelectControlProps {
  id: string;
  value: string | undefined;
  options: readonly SelectOption[];
  placeholder: string;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled: boolean;
  hasError: boolean;
  pinnedOption?: SelectOption;
  hasMore: boolean;
  isLoadingMore: boolean;
  loadingMoreLabel?: string;
  onLoadMore?: () => void;
  onSelect: (value: string) => void;
}

const SearchableSelectControl = ({
  id,
  value,
  options,
  placeholder,
  searchPlaceholder,
  emptyText,
  disabled,
  hasError,
  pinnedOption,
  hasMore,
  isLoadingMore,
  loadingMoreLabel,
  onLoadMore,
  onSelect,
}: SearchableSelectControlProps) => {
  const t = useTranslations("common");
  const [open, setOpen] = useState(false);
  const [keyword, setKeyword] = useState("");
  const listboxId = useId();

  const selectedOption = useMemo(() => {
    if (value === undefined) return undefined;
    return (
      options.find((opt) => opt.value === value) ??
      (pinnedOption?.value === value ? pinnedOption : undefined)
    );
  }, [options, pinnedOption, value]);

  const filtered = useMemo(() => {
    const term = normalize(keyword);
    if (!term) return options;
    return options.filter((opt) => normalize(opt.label).includes(term));
  }, [keyword, options]);

  const choose = (nextValue: string) => {
    onSelect(nextValue);
    setOpen(false);
    setKeyword("");
  };

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setKeyword("");
      }}
    >
      <PopoverTrigger asChild disabled={disabled}>
        <button
          id={id}
          type="button"
          role="combobox"
          disabled={disabled}
          aria-expanded={open}
          aria-controls={listboxId}
          aria-invalid={hasError}
          className={cn(
            "border-input bg-background focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-1.5 text-left text-sm transition-colors outline-none focus-visible:ring-3",
            disabled && "cursor-not-allowed opacity-50",
          )}
        >
          <span
            className={cn(
              "min-w-0 flex-1 truncate",
              selectedOption ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {selectedOption?.label ?? placeholder}
          </span>
          <ChevronDown
            aria-hidden
            className={cn(
              "text-muted-foreground size-4 shrink-0 transition-transform",
              open && "rotate-180",
            )}
          />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="w-(--radix-popover-trigger-width) min-w-64 gap-0 rounded-2xl p-0"
      >
        <div className="border-border relative border-b p-2">
          <Search
            aria-hidden
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-4.5 size-3.5 -translate-y-1/2"
          />
          <Input
            autoFocus
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder={searchPlaceholder ?? t("searchPlaceholder")}
            className="bg-background h-8 pr-8 pl-8 text-sm"
          />
          {keyword !== "" && (
            <button
              type="button"
              aria-label={t("clearSearch")}
              onClick={() => setKeyword("")}
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-4 inline-flex size-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
            >
              <X className="size-3.5" aria-hidden />
            </button>
          )}
        </div>

        <div id={listboxId} role="listbox" className="max-h-64 overflow-y-auto p-1">
          {filtered.length === 0 && (
            <p className="text-muted-foreground px-3 py-2 text-xs">
              {options.length === 0 ? (emptyText ?? t("emptyTitle")) : t("noMatch")}
            </p>
          )}
          {filtered.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => choose(opt.value)}
                className={cn(
                  "hover:bg-muted flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
                  isSelected && "bg-accent/70 text-primary font-semibold",
                )}
              >
                <span className="min-w-0 flex-1 leading-snug wrap-break-word">{opt.label}</span>
                {isSelected && <Check aria-hidden className="text-primary size-4 shrink-0" />}
              </button>
            );
          })}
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
        </div>

        {pinnedOption && (
          <div className="border-border border-t p-1">
            <button
              type="button"
              role="option"
              aria-selected={pinnedOption.value === value}
              onClick={() => choose(pinnedOption.value)}
              className="text-primary hover:bg-muted flex w-full cursor-pointer items-center rounded-lg px-2.5 py-2 text-left text-sm font-medium transition-colors"
            >
              {pinnedOption.label}
            </button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
};

export const SelectField = <TValues extends FieldValues>({
  name,
  label,
  options,
  placeholder = "labels.common.selectAValue",
  searchable = false,
  searchPlaceholder,
  emptyText,
  required = false,
  tooltip,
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
        const errorMessage = tmOptional(fieldState.error?.message);
        const stringValue = field.value ? String(field.value) : undefined;

        const handleSelect = (nextValue: string) => {
          field.onChange(nextValue);
          onValueChange?.(nextValue);
        };

        return (
          <div className="space-y-1.5" data-field={name}>
            <FieldLabel htmlFor={name} label={label} required={required} tooltip={tooltip} />
            {searchable ? (
              <SearchableSelectControl
                id={name}
                value={stringValue}
                options={options}
                placeholder={tm(placeholder)}
                searchPlaceholder={searchPlaceholder}
                emptyText={emptyText}
                disabled={isDisabled}
                hasError={Boolean(errorMessage)}
                pinnedOption={pinnedOption}
                hasMore={hasMore}
                isLoadingMore={isLoadingMore}
                loadingMoreLabel={loadingMoreLabel}
                onLoadMore={onLoadMore}
                onSelect={handleSelect}
              />
            ) : (
              <Select disabled={isDisabled} value={stringValue} onValueChange={handleSelect}>
                <SelectTrigger
                  id={name}
                  aria-invalid={Boolean(errorMessage)}
                  className="bg-background h-9 w-full"
                >
                  <SelectValue placeholder={tm(placeholder)} />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  className="max-h-72 w-(--radix-select-trigger-width)"
                  scrollable={Boolean(onLoadMore)}
                  footer={
                    pinnedOption ? (
                      <div className="border-border border-t p-1">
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
                    <p className="text-muted-foreground px-2.5 py-1.5 text-xs">
                      {loadingMoreLabel}
                    </p>
                  )}
                </SelectContent>
              </Select>
            )}
            {Boolean(errorMessage) && (
              <p className="text-destructive text-xs font-medium">{errorMessage}</p>
            )}
          </div>
        );
      }}
    />
  );
};
