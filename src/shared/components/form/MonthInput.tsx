"use client";

import { useRef, useState, type FocusEvent, type Ref } from "react";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { CalendarDays, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { cn } from "@/shared/utils/cn";
import { todayInBusinessZone } from "@/shared/utils/date.utils";
import { AppButton } from "../data-display/AppButton";

dayjs.extend(customParseFormat);

const MONTH_FORMAT = "YYYY-MM";
const DISPLAY_MONTH_FORMAT = "MM/YYYY";
const YEARS_BACK = 15;
const YEARS_AHEAD = 15;
const EN_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export interface MonthInputProps {
  /** `YYYY-MM` hoặc `""`. */
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  id?: string;
  name?: string;
  /** Tháng nhỏ nhất/lớn nhất được chọn (`YYYY-MM`). */
  minMonth?: string;
  maxMonth?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  inputRef?: Ref<HTMLInputElement>;
}

const toDisplay = (value: string): string => {
  const parsed = dayjs(value, MONTH_FORMAT, true);
  return parsed.isValid() ? parsed.format(DISPLAY_MONTH_FORMAT) : "";
};

/** Chỉ giữ chữ số và tự chèn `/`: `122026` → `12/2026`. */
const maskDisplayMonth = (text: string): string => {
  const digits = text.replace(/\D/g, "").slice(0, 6);
  const parts = [digits.slice(0, 2), digits.slice(2, 6)].filter(Boolean);
  return parts.join("/");
};

const isWithin = (value: string, minMonth?: string, maxMonth?: string): boolean =>
  (!minMonth || value >= minMonth) && (!maxMonth || value <= maxMonth);

/**
 * Ô tháng không phụ thuộc ngôn ngữ trình duyệt: bấm vào ô là mở lưới 12 tháng
 * (tiếng Việt: Tháng 1–Tháng 12). Giá trị trao đổi `YYYY-MM`.
 */
export const MonthInput = ({
  value,
  onChange,
  onBlur,
  id,
  name,
  minMonth,
  maxMonth,
  disabled,
  invalid,
  className,
  inputRef,
}: MonthInputProps) => {
  const t = useTranslations("common");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const [draftInvalid, setDraftInvalid] = useState(false);
  const fieldRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const pointerInCalendar = useRef(false);
  const today = todayInBusinessZone();
  const thisYear = Number(today.slice(0, 4));
  const thisMonth = today.slice(0, 7);
  const selectedYear = value.length >= 4 ? Number(value.slice(0, 4)) : Number.NaN;
  const minYear = minMonth ? Number(minMonth.slice(0, 4)) : thisYear - YEARS_BACK;
  const maxYear = maxMonth ? Number(maxMonth.slice(0, 4)) : thisYear + YEARS_AHEAD;
  const [year, setYear] = useState(() => (Number.isFinite(selectedYear) ? selectedYear : thisYear));

  const text = draft ?? toDisplay(value);

  const choose = (next: string) => {
    setDraft(null);
    setDraftInvalid(false);
    onChange(next);
  };

  const handleTyping = (raw: string) => {
    const masked = maskDisplayMonth(raw);
    if (masked.length === 0) {
      choose("");
      return;
    }
    setDraft(masked);
    if (masked.length < 7) {
      setDraftInvalid(false);
      return;
    }
    const parsed = dayjs(masked, DISPLAY_MONTH_FORMAT, true);
    const iso = parsed.isValid() ? parsed.format(MONTH_FORMAT) : "";
    if (iso && isWithin(iso, minMonth, maxMonth)) {
      setDraftInvalid(false);
      setYear(parsed.year());
      onChange(iso);
      return;
    }
    setDraftInvalid(true);
  };

  const openPicker = (next: boolean) => {
    if (next) {
      const openingYear = Number.isFinite(selectedYear) ? selectedYear : thisYear;
      setYear(Math.min(maxYear, Math.max(minYear, openingYear)));
    }
    setOpen(next);
  };

  return (
    <Popover open={open} onOpenChange={openPicker}>
      <PopoverAnchor asChild>
        <div ref={fieldRef} className={cn("relative", className)}>
          <Input
            id={id}
            name={name}
            ref={inputRef}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder={t("monthPlaceholder")}
            value={text}
            disabled={disabled}
            aria-invalid={Boolean(invalid || draftInvalid)}
            onChange={(event) => handleTyping(event.target.value)}
            onClick={() => !disabled && openPicker(true)}
            onFocus={() => !disabled && openPicker(true)}
            onKeyDown={(event) => {
              if (event.key === "Escape" || event.key === "Tab") setOpen(false);
              if (event.key === "ArrowDown" && !disabled) openPicker(true);
            }}
            onBlur={(event: FocusEvent<HTMLInputElement>) => {
              setDraft(null);
              setDraftInvalid(false);
              const toCalendar =
                pointerInCalendar.current ||
                Boolean(contentRef.current?.contains(event.relatedTarget as Node | null));
              if (!toCalendar) setOpen(false);
              onBlur?.();
            }}
            className="bg-background h-9 cursor-pointer pr-16 tabular-nums"
          />
          <div className="absolute inset-y-0 right-1 flex items-center gap-0.5">
            {Boolean(value) && !disabled && (
              <AppButton
                type="button"
                size="icon-xs"
                variant="ghost"
                aria-label={t("clearMonth")}
                onClick={() => choose("")}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </AppButton>
            )}
            <PopoverTrigger asChild disabled={disabled}>
              <AppButton
                type="button"
                size="icon-sm"
                variant="ghost"
                aria-label={t("pickMonth")}
                className="text-muted-foreground hover:text-foreground"
              >
                <CalendarDays className="size-4" />
              </AppButton>
            </PopoverTrigger>
          </div>
        </div>
      </PopoverAnchor>
      <PopoverContent
        ref={contentRef}
        align="start"
        sideOffset={6}
        collisionPadding={16}
        className="w-72 rounded-2xl p-3"
        onOpenAutoFocus={(event) => event.preventDefault()}
        onPointerDownCapture={() => {
          pointerInCalendar.current = true;
        }}
        onPointerUpCapture={() => {
          pointerInCalendar.current = false;
        }}
        onInteractOutside={(event) => {
          if (fieldRef.current?.contains(event.target as Node)) event.preventDefault();
        }}
      >
        <div className="mb-3 flex items-center justify-between">
          <AppButton
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-label={t("previousYear")}
            disabled={year <= minYear}
            onClick={() => setYear((current) => current - 1)}
          >
            <ChevronLeft className="size-4" />
          </AppButton>
          <p className="text-foreground text-sm font-semibold tabular-nums">{year}</p>
          <AppButton
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-label={t("nextYear")}
            disabled={year >= maxYear}
            onClick={() => setYear((current) => current + 1)}
          >
            <ChevronRight className="size-4" />
          </AppButton>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 12 }, (_, index) => {
            const month = `${year}-${String(index + 1).padStart(2, "0")}`;
            const selected = month === value;
            const outOfRange = !isWithin(month, minMonth, maxMonth);
            return (
              <Button
                key={month}
                type="button"
                variant={selected ? "default" : "ghost"}
                size="sm"
                disabled={outOfRange}
                className={cn(
                  "h-9 rounded-md text-xs font-medium",
                  !selected && month === thisMonth && "bg-muted",
                )}
                onClick={() => {
                  choose(month);
                  setOpen(false);
                }}
              >
                {
                  { vi: `Tháng ${index + 1}`, "zh-CN": `${index + 1}月`, en: EN_MONTHS[index] }[
                    locale
                  ]
                }
              </Button>
            );
          })}
        </div>
        <div className="border-border/70 mt-3 flex items-center justify-between gap-2 border-t pt-2">
          <AppButton
            type="button"
            size="sm"
            variant="outline"
            disabled={!isWithin(thisMonth, minMonth, maxMonth)}
            onClick={() => {
              choose(thisMonth);
              setYear(thisYear);
              setOpen(false);
            }}
          >
            {t("thisMonth")}
          </AppButton>
          <AppButton
            type="button"
            size="sm"
            variant="outline"
            disabled={!value}
            onClick={() => {
              choose("");
              setOpen(false);
            }}
          >
            {t("clearMonth")}
          </AppButton>
        </div>
      </PopoverContent>
    </Popover>
  );
};
