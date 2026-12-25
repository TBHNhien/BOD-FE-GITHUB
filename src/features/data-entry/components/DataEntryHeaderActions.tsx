"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Save,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, AppPopover, AppTooltip } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { ActiveTabController } from "../types/data-entry.type";
import {
  formatSavedTime,
  getCurrentBusinessMonth,
  parseYearMonth,
  shiftYearMonth,
} from "../utils/data-entry.utils";

const MIN_YEAR = 2000;

interface MonthGridPickerProps {
  month: string;
  currentMonth: string;
  onPick: (nextMonth: string) => void;
}

/** Bảng chọn tháng: đổi năm bằng mũi tên, bấm một trong 12 ô tháng (tháng đang mở tô đậm, tháng hiện tại có nhãn). */
const MonthGridPicker = ({ month, currentMonth, onPick }: MonthGridPickerProps) => {
  const t = useTranslations("dataEntry");
  const tDash = useTranslations("dashboard");
  const { year: selectedYear, month: selectedMonth } = parseYearMonth(month);
  const { year: currentYear } = parseYearMonth(currentMonth);
  const [viewYear, setViewYear] = useState(selectedYear);
  const maxYear = currentYear + 1;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <AppButton
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={tDash("previousYear")}
          disabled={viewYear <= MIN_YEAR}
          onClick={() => setViewYear((y) => y - 1)}
        >
          <ChevronLeft className="size-3.5" />
        </AppButton>
        <span className="text-foreground text-sm font-semibold tabular-nums">{viewYear}</span>
        <AppButton
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={tDash("nextYear")}
          disabled={viewYear >= maxYear}
          onClick={() => setViewYear((y) => y + 1)}
        >
          <ChevronRight className="size-3.5" />
        </AppButton>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => {
          const key = `${viewYear}-${String(m).padStart(2, "0")}`;
          const selected = viewYear === selectedYear && m === selectedMonth;
          const current = key === currentMonth;
          return (
            <button
              key={m}
              type="button"
              aria-pressed={selected}
              onClick={() => onPick(key)}
              className={cn(
                "flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl border px-2 py-1.5 text-xs font-semibold tabular-nums transition-colors",
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : current
                    ? "border-primary/50 bg-accent text-primary hover:border-primary"
                    : "border-border bg-background/60 text-foreground hover:border-primary/35",
              )}
            >
              <span>{t("monthShort", { month: m })}</span>
              {current && (
                <span
                  className={cn(
                    "text-xs leading-none font-medium",
                    selected ? "text-primary-foreground/80" : "text-muted-foreground",
                  )}
                >
                  {tDash("currentShort")}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="border-border/70 flex justify-end border-t pt-3">
        <AppButton
          type="button"
          size="sm"
          variant="outline"
          disabled={month === currentMonth}
          onClick={() => onPick(currentMonth)}
        >
          {t("thisMonth")}
        </AppButton>
      </div>
    </div>
  );
};

interface DataEntryHeaderActionsProps {
  month: string;
  isMonthlyFormTab: boolean;
  canWrite: boolean;
  controller: ActiveTabController | null;
  onChangeMonth: (nextMonth: string) => void;
}

/**
 * Cụm hành động đặt trong `<Page actions={...}>` (tự động dính dưới topbar từ `sm` trở lên):
 * - Bộ chọn tháng `‹ Tháng 11/2026 ›` + nút “Tháng này”
 * - Nút “Sao chép từ tháng trước” (trên tab form theo tháng)
 * - Trạng thái “Đã lưu lúc HH:mm · Chưa lưu”
 * - Nút Lưu (primary)
 */
export const DataEntryHeaderActions = ({
  month,
  isMonthlyFormTab,
  canWrite,
  controller,
  onChangeMonth,
}: DataEntryHeaderActionsProps) => {
  const t = useTranslations("dataEntry");
  const { year, month: monthNum } = parseYearMonth(month);
  const currentBusinessMonth = getCurrentBusinessMonth();
  const isCurrentMonth = month === currentBusinessMonth;
  const [pickerOpen, setPickerOpen] = useState(false);

  const isDirty = Boolean(controller?.isDirty);
  const isSaving = Boolean(controller?.isSaving);
  const savedTime = formatSavedTime(controller?.lastSavedAt ?? null);

  return (
    <>
      <div className="bg-card border-border inline-flex h-9 w-full items-center justify-between gap-1 rounded-full border px-1 shadow-2xs sm:w-auto">
        <AppTooltip content={t("prevMonth")}>
          <AppButton
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label={t("prevMonth")}
            onClick={() => onChangeMonth(shiftYearMonth(month, -1))}
            className="text-muted-foreground hover:text-foreground size-7"
          >
            <ChevronLeft className="size-4" />
          </AppButton>
        </AppTooltip>
        <AppPopover
          open={pickerOpen}
          onOpenChange={setPickerOpen}
          align="center"
          ariaLabel={t("pickMonth")}
          className="w-72"
          trigger={
            <button
              type="button"
              aria-label={t("pickMonth")}
              className={cn(
                "hover:bg-muted/60 focus-visible:ring-ring/50 inline-flex h-7 min-w-32 items-center justify-center gap-1.5 rounded-full px-2.5 text-xs font-semibold tabular-nums transition-colors outline-none focus-visible:ring-[3px]",
                pickerOpen ? "bg-accent text-primary" : "text-foreground",
              )}
            >
              <Calendar aria-hidden className="text-primary size-3.5" />
              {t("monthLabel", { month: monthNum, year })}
              <ChevronDown
                aria-hidden
                className={cn(
                  "text-muted-foreground size-3.5 transition-transform",
                  pickerOpen && "rotate-180",
                )}
              />
            </button>
          }
        >
          <MonthGridPicker
            key={month}
            month={month}
            currentMonth={currentBusinessMonth}
            onPick={(next) => {
              setPickerOpen(false);
              if (next !== month) onChangeMonth(next);
            }}
          />
        </AppPopover>
        <AppTooltip content={t("nextMonth")}>
          <AppButton
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label={t("nextMonth")}
            onClick={() => onChangeMonth(shiftYearMonth(month, 1))}
            className="text-muted-foreground hover:text-foreground size-7"
          >
            <ChevronRight className="size-4" />
          </AppButton>
        </AppTooltip>
      </div>

      <AppButton
        type="button"
        variant="outline"
        size="sm"
        disabled={isCurrentMonth}
        onClick={() => onChangeMonth(currentBusinessMonth)}
      >
        {t("thisMonth")}
      </AppButton>

      {isMonthlyFormTab && canWrite && (!controller || controller.copyFromPrevious) && (
        <AppButton
          type="button"
          variant="outline"
          size="sm"
          disabled={!controller || isSaving || !controller.hasPreviousMonthData}
          leftIcon={<Copy className="size-3.5" />}
          onClick={() => controller?.copyFromPrevious?.()}
        >
          {t("copyFromPrev")}
        </AppButton>
      )}

      {isMonthlyFormTab && (
        <div
          role="status"
          aria-live="polite"
          className="text-muted-foreground inline-flex items-center justify-center gap-2 px-1 text-xs tabular-nums sm:justify-start"
        >
          {Boolean(savedTime) && (
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 aria-hidden className="text-success size-3.5 shrink-0" />
              <span>{t("savedAt", { time: savedTime! })}</span>
            </span>
          )}
          {isDirty && (
            <span
              className={cn(
                "text-warning inline-flex items-center gap-1.5 font-semibold",
                Boolean(savedTime) && "before:bg-border before:mr-0.5 before:h-3 before:w-px",
              )}
            >
              <span aria-hidden className="bg-warning size-2 shrink-0 rounded-full" />
              {t("unsaved")}
            </span>
          )}
          {!savedTime && !isDirty && <span>{t("notEntered")}</span>}
        </div>
      )}

      {isMonthlyFormTab && canWrite && (
        <AppButton
          type="button"
          size="sm"
          loading={isSaving}
          disabled={!controller?.canSave}
          leftIcon={<Save className="size-3.5" />}
          onClick={() => controller?.save()}
        >
          {t("save")}
        </AppButton>
      )}
    </>
  );
};
