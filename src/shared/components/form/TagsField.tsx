"use client";

import { useState, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import { Controller, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { FieldLabel } from "./FieldLabel";
import { cn } from "@/shared/utils/cn";
import { tmOptional } from "@/shared/utils/message.utils";
import { msg, tm } from "@/shared/utils/message.utils";

export interface TagsFieldProps<TValues extends FieldValues> {
  name: Path<TValues>;
  label: string;
  placeholder?: string;
  helperText?: string;
  emptyText?: string;
  required?: boolean;
  /** Giải thích ngắn hiện ở biểu tượng `?` cạnh nhãn. */
  tooltip?: string;
  disabled?: boolean;
}

const toTagList = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];

export const TagsField = <TValues extends FieldValues>({
  name,
  label,
  placeholder,
  helperText,
  emptyText = "—",
  required = false,
  tooltip,
  disabled,
}: TagsFieldProps<TValues>) => {
  const { control } = useFormContext<TValues>();
  const [draft, setDraft] = useState("");

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState, formState }) => {
        const isDisabled = Boolean(disabled || formState.disabled);
        const errorMessage = tmOptional(fieldState.error?.message);
        const tags = toTagList(field.value);

        const commitDraft = () => {
          const nextTag = draft.trim();
          setDraft("");
          if (!nextTag || tags.some((tag) => tag.toLowerCase() === nextTag.toLowerCase())) return;
          field.onChange([...tags, nextTag]);
        };

        const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
          if (event.key === "Enter" || event.key === ",") {
            event.preventDefault();
            commitDraft();
            return;
          }
          if (event.key === "Backspace" && !draft && tags.length > 0) {
            field.onChange(tags.slice(0, -1));
          }
        };

        return (
          <div className="space-y-1.5" data-field={name}>
            <FieldLabel htmlFor={name} label={label} required={required} tooltip={tooltip} />
            <div
              aria-invalid={Boolean(errorMessage)}
              className={cn(
                "border-input bg-background focus-within:border-ring focus-within:ring-ring/50 flex min-h-9 flex-wrap items-center gap-1.5 rounded-md border px-2 py-1.5 transition-[color,box-shadow] focus-within:ring-[3px]",
                isDisabled && "bg-muted/40 cursor-not-allowed",
                Boolean(errorMessage) && "border-destructive",
              )}
            >
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-brand-soft text-foreground inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium"
                >
                  {tag}
                  {!isDisabled && (
                    <button
                      type="button"
                      aria-label={tm(msg("labels.common.removeItem", { name: tag }))}
                      onClick={() => field.onChange(tags.filter((item) => item !== tag))}
                      className="text-muted-foreground hover:text-destructive cursor-pointer rounded-sm"
                    >
                      <X className="size-3" />
                    </button>
                  )}
                </span>
              ))}
              {isDisabled && tags.length === 0 && (
                <span className="text-muted-foreground px-1 text-sm">{emptyText}</span>
              )}
              {!isDisabled && (
                <input
                  id={name}
                  ref={field.ref}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={handleKeyDown}
                  onBlur={() => {
                    commitDraft();
                    field.onBlur();
                  }}
                  placeholder={tags.length === 0 ? placeholder : undefined}
                  className="placeholder:text-muted-foreground/55 h-6 min-w-40 flex-1 bg-transparent px-1 text-sm outline-none"
                />
              )}
            </div>
            {Boolean(helperText && !errorMessage && !isDisabled) && (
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
