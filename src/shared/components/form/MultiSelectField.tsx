"use client";

import { useId, useMemo, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { Input } from "@/shared/ui/input";
import { FieldLabel } from "./FieldLabel";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { cn } from "@/shared/utils/cn";
import { AppButton } from "../data-display/AppButton";
import { removeVietnameseTones } from "@/shared/utils/text-search";
import { tlOptional } from "@/shared/utils/literal.utils";

export interface MultiSelectOption {
  value: number;
  label: string;
  /** Option ngừng sử dụng: vẫn chọn được, hiển thị kèm `inactiveLabel`. */
  inactive?: boolean;
}

export interface MultiSelectFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  options: readonly MultiSelectOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  /** Hiển thị trong dropdown khi chưa có lựa chọn nào trong danh mục. */
  emptyText?: string;
  inactiveLabel?: string;
  helperText?: string;
  required?: boolean;
  /** Giải thích ngắn hiện ở biểu tượng `?` cạnh nhãn. */
  tooltip?: string;
  disabled?: boolean;
  loading?: boolean;
  /** Hiện nút "Chọn tất cả". Mặc định tắt: chỉ bật cho danh mục chọn hết là hợp lý (vd. lĩnh vực), không bật cho căn cứ pháp lý, phiên bản SOW, nhân sự phụ trách. Chỉ chọn những mục đang có trong `options`, nên chỉ bật khi `options` là toàn bộ danh mục (endpoint không phân trang). */
  showSelectAll?: boolean;
}

const toIdList = (value: unknown): number[] =>
  Array.isArray(value) ? value.filter((item): item is number => typeof item === "number") : [];

const normalize = (text: string) => removeVietnameseTones(text).toLowerCase().trim();

/**
 * Chọn nhiều trong dropdown có tìm kiếm (không dấu). Ô hiển thị các mục đã chọn dạng tag có nút gỡ.
 * Giá trị đã chọn nhưng không còn trong `options` vẫn giữ và hiện dạng `#id` — không tự gỡ liên kết.
 */
export const MultiSelectField = <TValues extends FieldValues>({
  name,
  label,
  options,
  placeholder,
  searchPlaceholder,
  emptyText,
  inactiveLabel,
  helperText,
  required = false,
  tooltip,
  disabled,
  loading = false,
  showSelectAll = false,
}: MultiSelectFieldProps<TValues>) => {
  const t = useTranslations("common");
  const { control } = useFormContext<TValues>();
  const [open, setOpen] = useState(false);
  const [keyword, setKeyword] = useState("");
  const listboxId = useId();

  const filtered = useMemo(() => {
    const term = normalize(keyword);
    if (!term) return options;
    return options.filter((option) => normalize(option.label).includes(term));
  }, [keyword, options]);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState, formState }) => {
        const isDisabled = Boolean(disabled || formState.disabled);
        const errorMessage = tlOptional(fieldState.error?.message);
        const selectedIds = toIdList(field.value);
        const optionById = new Map(options.map((option) => [option.value, option]));
        const selected = selectedIds.map(
          (id) => optionById.get(id) ?? { value: id, label: `#${id}` },
        );

        const commit = (next: number[]) => {
          field.onChange(next);
          field.onBlur();
        };
        const toggle = (id: number) =>
          commit(
            selectedIds.includes(id)
              ? selectedIds.filter((item) => item !== id)
              : [...selectedIds, id],
          );

        return (
          <div className="space-y-1.5" data-field={name}>
            <FieldLabel htmlFor={name} label={label} required={required} tooltip={tooltip} />

            <Popover
              open={open}
              onOpenChange={(next) => {
                setOpen(next);
                if (!next) setKeyword("");
              }}
            >
              <PopoverTrigger asChild disabled={isDisabled}>
                <div
                  id={name}
                  ref={field.ref}
                  role="combobox"
                  tabIndex={isDisabled ? -1 : 0}
                  aria-expanded={open}
                  aria-controls={listboxId}
                  aria-invalid={Boolean(errorMessage)}
                  aria-disabled={isDisabled}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
                      event.preventDefault();
                      if (!isDisabled) setOpen(true);
                    }
                  }}
                  className={cn(
                    "border-input bg-background focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 flex min-h-9 w-full cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1 text-sm transition-colors outline-none focus-visible:ring-3",
                    isDisabled && "cursor-not-allowed opacity-50",
                  )}
                >
                  <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                    {selected.length === 0 && (
                      <span className="text-muted-foreground truncate px-1">
                        {placeholder ?? t("selectPlaceholder")}
                      </span>
                    )}
                    {selected.map((option) => (
                      <span
                        key={option.value}
                        className="bg-brand-soft text-primary inline-flex max-w-full items-center gap-1 rounded-full py-0.5 pr-1 pl-2.5 text-xs font-semibold"
                      >
                        <span className="truncate">{option.label}</span>
                        {!isDisabled && (
                          <button
                            type="button"
                            aria-label={t("removeItem", { name: option.label })}
                            onPointerDown={(event) => event.stopPropagation()}
                            onClick={(event) => {
                              event.stopPropagation();
                              toggle(option.value);
                            }}
                            className="hover:bg-primary/15 inline-flex size-4 cursor-pointer items-center justify-center rounded-full"
                          >
                            <X className="size-3" />
                          </button>
                        )}
                      </span>
                    ))}
                  </div>
                  <ChevronDown
                    className={cn(
                      "text-muted-foreground size-4 shrink-0 transition-transform",
                      open && "rotate-180",
                    )}
                  />
                </div>
              </PopoverTrigger>

              <PopoverContent
                align="start"
                className="w-(--radix-popover-trigger-width) min-w-64 gap-0 rounded-2xl p-0"
              >
                <div className="border-border relative border-b p-2">
                  <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4.5 size-3.5 -translate-y-1/2" />
                  <Input
                    autoFocus
                    value={keyword}
                    onChange={(event) => setKeyword(event.target.value)}
                    placeholder={searchPlaceholder ?? t("searchPlaceholder")}
                    className="bg-background h-8 pl-8"
                  />
                </div>
                <div
                  id={listboxId}
                  role="listbox"
                  aria-multiselectable
                  className="max-h-64 overflow-y-auto p-1"
                >
                  {loading && (
                    <p className="text-muted-foreground px-3 py-2 text-xs">{t("loading")}</p>
                  )}
                  {!loading && filtered.length === 0 && (
                    <p className="text-muted-foreground px-3 py-2 text-xs">
                      {options.length === 0 ? (emptyText ?? t("emptyTitle")) : t("noMatch")}
                    </p>
                  )}
                  {filtered.map((option) => {
                    const isSelected = selectedIds.includes(option.value);
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => toggle(option.value)}
                        className={cn(
                          "hover:bg-muted flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
                          isSelected && "text-primary font-semibold",
                        )}
                      >
                        <span
                          className={cn(
                            "border-input flex size-4 shrink-0 items-center justify-center rounded border",
                            isSelected && "border-primary bg-primary text-primary-foreground",
                          )}
                        >
                          {isSelected && <Check className="size-3" />}
                        </span>
                        <span className="min-w-0 flex-1">{option.label}</span>
                        {Boolean(option.inactive && inactiveLabel) && (
                          <span className="text-muted-foreground text-xs font-normal">
                            {inactiveLabel}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {((showSelectAll && filtered.length > 0) || selectedIds.length > 0) && (
                  <div className="border-border flex items-center justify-between gap-2 border-t px-3 py-2">
                    <span className="text-muted-foreground text-xs">
                      {selectedIds.length > 0 && t("selectedCount", { count: selectedIds.length })}
                    </span>
                    <div className="flex items-center gap-2">
                      {showSelectAll && filtered.length > 0 && (
                        <AppButton
                          type="button"
                          size="xs"
                          variant="outline"
                          onClick={() =>
                            commit([
                              ...new Set([
                                ...selectedIds,
                                ...filtered.map((option) => option.value),
                              ]),
                            ])
                          }
                        >
                          {t("selectAll")}
                        </AppButton>
                      )}
                      {selectedIds.length > 0 && (
                        <AppButton
                          type="button"
                          size="xs"
                          variant="outline"
                          onClick={() => commit([])}
                        >
                          {t("clearSelection")}
                        </AppButton>
                      )}
                    </div>
                  </div>
                )}
              </PopoverContent>
            </Popover>

            {Boolean(helperText && !errorMessage) && (
              <p className="text-muted-foreground text-xs">{helperText}</p>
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
