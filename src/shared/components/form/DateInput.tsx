"use client";

import { useRef, useState, type FocusEvent, type Ref } from "react";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { CalendarDays, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { enUS, vi, zhCN } from "react-day-picker/locale";
import { Calendar } from "@/shared/ui/calendar";
import { Input } from "@/shared/ui/input";
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { cn } from "@/shared/utils/cn";
import {
  DISPLAY_DATE_FORMAT,
  todayInBusinessZone,
  URL_DATE_FORMAT,
} from "@/shared/utils/date.utils";
import { AppButton } from "../data-display/AppButton";

dayjs.extend(customParseFormat);

export interface DateInputProps {
  /** `YYYY-MM-DD` hoặc `""`. */
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  id?: string;
  name?: string;
  /** Ngày nhỏ nhất/lớn nhất được chọn (`YYYY-MM-DD`). */
  minDate?: string;
  maxDate?: string;
  disabled?: boolean;
  invalid?: boolean;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
  inputRef?: Ref<HTMLInputElement>;
}

const YEARS_BACK = 15;
const YEARS_AHEAD = 15;

const toDate = (value: string | undefined): Date | undefined => {
  if (!value) return undefined;
  const parsed = dayjs(value, URL_DATE_FORMAT, true);
  return parsed.isValid() ? parsed.toDate() : undefined;
};

const toDisplay = (value: string): string => {
  const parsed = dayjs(value, URL_DATE_FORMAT, true);
  return parsed.isValid() ? parsed.format(DISPLAY_DATE_FORMAT) : "";
};

/** Chỉ giữ chữ số và tự chèn `/`: `25112026` → `25/11/2026`. */
const maskDisplayDate = (text: string): string => {
  const digits = text.replace(/\D/g, "").slice(0, 8);
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean);
  return parts.join("/");
};

const isWithin = (value: string, minDate?: string, maxDate?: string): boolean =>
  (!minDate || value >= minDate) && (!maxDate || value <= maxDate);

/**
 * Ô ngày định dạng `dd/mm/yyyy` không phụ thuộc ngôn ngữ trình duyệt: bấm vào ô là mở lịch
 * (tháng/năm dạng dropdown, nút Hôm nay/Xoá), vẫn gõ tay được (tự chèn `/`). Giá trị trao đổi
 * `YYYY-MM-DD`, xử lý ngày thuần nên không lệch ngày do múi giờ.
 */
export const DateInput = ({
  value,
  onChange,
  onBlur,
  id,
  name,
  minDate,
  maxDate,
  disabled,
  invalid,
  placeholder,
  className,
  inputClassName,
  inputRef,
}: DateInputProps) => {
  const t = useTranslations("common");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const [draftInvalid, setDraftInvalid] = useState(false);
  const fieldRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  // Safari không chuyển focus khi bấm nút → đánh dấu đang bấm trong lịch để blur không đóng nhầm.
  const pointerInCalendar = useRef(false);

  const text = draft ?? toDisplay(value);
  const selected = toDate(value);
  const today = todayInBusinessZone();
  const thisYear = Number(today.slice(0, 4));
  const disabledDays = [
    minDate ? { before: toDate(minDate)! } : null,
    maxDate ? { after: toDate(maxDate)! } : null,
  ].filter((matcher): matcher is { before: Date } | { after: Date } => matcher !== null);

  const choose = (next: string) => {
    setDraft(null);
    setDraftInvalid(false);
    onChange(next);
  };

  const handleTyping = (raw: string) => {
    const masked = maskDisplayDate(raw);
    if (masked.length === 0) {
      choose("");
      return;
    }
    setDraft(masked);
    if (masked.length < 10) {
      setDraftInvalid(false);
      return;
    }
    const parsed = dayjs(masked, DISPLAY_DATE_FORMAT, true);
    const iso = parsed.isValid() ? parsed.format(URL_DATE_FORMAT) : "";
    if (iso && isWithin(iso, minDate, maxDate)) {
      setDraftInvalid(false);
      onChange(iso);
      return;
    }
    setDraftInvalid(true);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <div ref={fieldRef} className={cn("relative", className)}>
          <Input
            id={id}
            name={name}
            ref={inputRef}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder={placeholder ?? t("datePlaceholder")}
            value={text}
            disabled={disabled}
            aria-invalid={Boolean(invalid || draftInvalid)}
            onChange={(event) => handleTyping(event.target.value)}
            onClick={() => !disabled && setOpen(true)}
            onFocus={() => !disabled && setOpen(true)}
            onKeyDown={(event) => {
              if (event.key === "Escape" || event.key === "Tab") setOpen(false);
              if (event.key === "ArrowDown" && !disabled) setOpen(true);
            }}
            onBlur={(event: FocusEvent<HTMLInputElement>) => {
              setDraft(null);
              setDraftInvalid(false);
              // Đi sang lịch (bấm ngày, đổi tháng) thì giữ mở; rời hẳn ô thì đóng.
              const toCalendar =
                pointerInCalendar.current ||
                Boolean(contentRef.current?.contains(event.relatedTarget as Node | null));
              if (!toCalendar) setOpen(false);
              onBlur?.();
            }}
            className={cn("bg-background h-9 cursor-pointer pr-16 tabular-nums", inputClassName)}
          />
          <div className="absolute inset-y-0 right-1 flex items-center gap-0.5">
            {Boolean(value) && !disabled && (
              <AppButton
                type="button"
                size="icon-xs"
                variant="ghost"
                aria-label={t("clearDate")}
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
                aria-label={t("pickDate")}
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
        className="w-auto rounded-2xl p-2"
        // Giữ con trỏ trong ô để vẫn gõ tay được khi lịch đang mở.
        onOpenAutoFocus={(event) => event.preventDefault()}
        onPointerDownCapture={() => {
          pointerInCalendar.current = true;
        }}
        onPointerUpCapture={() => {
          pointerInCalendar.current = false;
        }}
        // Bấm lại vào chính ô ngày không tính là bấm ra ngoài.
        onInteractOutside={(event) => {
          if (fieldRef.current?.contains(event.target as Node)) event.preventDefault();
        }}
      >
        <Calendar
          mode="single"
          locale={{ vi, en: enUS, "zh-CN": zhCN }[locale] ?? vi}
          captionLayout="dropdown"
          startMonth={new Date(thisYear - YEARS_BACK, 0)}
          endMonth={new Date(thisYear + YEARS_AHEAD, 11)}
          defaultMonth={selected ?? toDate(minDate) ?? toDate(today)}
          selected={selected}
          disabled={disabledDays}
          formatters={{
            formatMonthDropdown: (date) =>
              locale === "vi"
                ? `Tháng ${date.getMonth() + 1}`
                : date.toLocaleString(locale, { month: "short" }),
          }}
          onSelect={(date) => {
            choose(date ? dayjs(date).format(URL_DATE_FORMAT) : "");
            setOpen(false);
          }}
        />
        <div className="border-border/70 flex items-center justify-between gap-2 border-t px-1 pt-2">
          <AppButton
            type="button"
            size="sm"
            variant="outline"
            disabled={!isWithin(today, minDate, maxDate)}
            onClick={() => {
              choose(today);
              setOpen(false);
            }}
          >
            {t("today")}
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
            {t("clearDate")}
          </AppButton>
        </div>
      </PopoverContent>
    </Popover>
  );
};
