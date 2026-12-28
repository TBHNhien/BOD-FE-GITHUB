"use client";

import { useState } from "react";
import { Calendar, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, AppPopover } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { DashboardSearchParams } from "../hooks/useDashboardSearchParams";
import {
  getBusinessTodayParts,
  isCurrentMonth,
  isCurrentQuarter,
  isCurrentYear,
  isFutureMonth,
  isFutureQuarter,
  type DashboardUiPeriod,
} from "../utils/dashboard-period.utils";

const MIN_SELECTABLE_YEAR = 2000;

/** Một trang 12 năm (lưới 3×4 đầy) kết thúc ở năm hiện tại: không bày ô năm tương lai bị khoá. */
const YEARS_PER_PAGE = 12;

const pageEndFor = (year: number, currentYear: number) => {
  let end = currentYear;
  while (year < end - (YEARS_PER_PAGE - 1)) end -= YEARS_PER_PAGE;
  return end;
};

interface PlanningYearRange {
  min: number;
  max: number;
}

interface YearDecadePickerProps {
  yearRange?: PlanningYearRange;
  selectedYear: number;
  onSelect: (year: number) => void;
}

const YearDecadePicker = ({ selectedYear, onSelect, yearRange }: YearDecadePickerProps) => {
  const t = useTranslations("dashboard");
  const currentYear = yearRange?.max ?? getBusinessTodayParts().year;
  const minYear = yearRange?.min ?? MIN_SELECTABLE_YEAR;
  const [pageEnd, setPageEnd] = useState(() => pageEndFor(selectedYear, currentYear));

  const pageStart = Math.max(minYear, pageEnd - (YEARS_PER_PAGE - 1));
  const years = Array.from({ length: pageEnd - pageStart + 1 }, (_, index) => pageStart + index);
  const canPrevPage = pageStart > minYear;
  const canNextPage = pageEnd < currentYear;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <AppButton
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={t("previousDecade")}
          disabled={!canPrevPage}
          onClick={() => setPageEnd((prev) => prev - YEARS_PER_PAGE)}
        >
          <ChevronLeft className="size-3.5" />
        </AppButton>
        <span className="text-foreground text-xs font-semibold tabular-nums">
          {pageStart} – {pageEnd}
        </span>
        <AppButton
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={t("nextDecade")}
          disabled={!canNextPage}
          onClick={() => setPageEnd((prev) => Math.min(currentYear, prev + YEARS_PER_PAGE))}
        >
          <ChevronRight className="size-3.5" />
        </AppButton>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {years.map((year) => {
          const disabled = year > currentYear || year < minYear;
          const selected = selectedYear === year;
          const current = isCurrentYear(year);
          return (
            <button
              key={year}
              type="button"
              disabled={disabled}
              aria-pressed={selected}
              onClick={() => onSelect(year)}
              className={cn(
                "flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl border px-2 py-1.5 text-xs font-semibold tabular-nums transition-colors",
                selected
                  ? "border-primary bg-accent text-primary"
                  : "border-border bg-background/60 text-foreground hover:border-primary/35",
                disabled && "pointer-events-none opacity-35",
              )}
            >
              <span>{year}</span>
              {current && (
                <span className="text-muted-foreground text-xs leading-none font-medium">
                  {t("currentShort")}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

interface DashboardPeriodFilterProps {
  /** Giới hạn năm kế hoạch; khi có, cho phép chọn đủ các kỳ tương lai trong phạm vi này. */
  yearRange?: PlanningYearRange;
  params: DashboardSearchParams;
  canStepNext: boolean;
  onPeriodChange: (period: DashboardUiPeriod) => void;
  onStep: (delta: -1 | 1) => void;
  onSelectMonth?: (year: number, month: number) => void;
  onSelectQuarter: (year: number, quarter: number) => void;
  onSelectYear: (year: number) => void;
  onGoCurrent: () => void;
  /** Các chế độ kỳ hiển thị (mặc định Quý / Năm; Overview dùng Tháng / Quý / Năm hoặc Tháng / Năm). */
  modes?: readonly DashboardUiPeriod[];
  /** `pill`: một viên thuốc "Kỳ báo cáo: Quý 4 / 2026" đặt trong hàng lọc (bảng chọn có cả Quý/Năm). */
  variant?: "default" | "pill";
  /** Chỉ với `pill`: ẩn nhãn "Kỳ báo cáo:" để hiện thẳng giá trị (VD "Năm 2026"). */
  hideLabel?: boolean;
}

const DEFAULT_MODES: readonly DashboardUiPeriod[] = ["quarter", "year"];

export const DashboardPeriodFilter = ({
  params,
  canStepNext,
  onPeriodChange,
  onStep,
  onSelectMonth,
  onSelectQuarter,
  onSelectYear,
  onGoCurrent,
  modes = DEFAULT_MODES,
  variant = "default",
  hideLabel = false,
  yearRange,
}: DashboardPeriodFilterProps) => {
  const t = useTranslations("dashboard");
  const [open, setOpen] = useState(false);
  const [pickerYear, setPickerYear] = useState(params.year);
  const activeMonth = params.month ?? getBusinessTodayParts().month;
  const firstPeriod =
    params.period === "year" ||
    (params.period === "month" && activeMonth === 1) ||
    (params.period === "quarter" && params.quarter === 1);
  const lastPeriod =
    params.period === "year" ||
    (params.period === "month" && activeMonth === 12) ||
    (params.period === "quarter" && params.quarter === 4);
  const canStepPrevious = !yearRange || params.year > yearRange.min || !firstPeriod;
  const canStepForward = canStepNext && (!yearRange || params.year < yearRange.max || !lastPeriod);
  const todayYear = getBusinessTodayParts().year;
  const currentDisabled = Boolean(
    yearRange && (todayYear < yearRange.min || todayYear > yearRange.max),
  );

  // Popover tự đóng khi bấm ra ngoài / Esc và tự né mép màn hình.
  const handleOpenChange = (next: boolean) => {
    if (next) setPickerYear(params.year);
    setOpen(next);
  };

  const allModeOptions: Record<DashboardUiPeriod, string> = {
    month: t("periodMonth"),
    quarter: t("periodQuarter"),
    year: t("periodYear"),
  };
  const modeOptions: { value: DashboardUiPeriod; label: string }[] = modes.map((value) => ({
    value,
    label: allModeOptions[value],
  }));

  const centerLabel =
    params.period === "month"
      ? t("monthLabel", { month: activeMonth, year: params.year })
      : params.period === "quarter"
        ? t("quarterLabel", { quarter: params.quarter, year: params.year })
        : t("yearLabel", { year: params.year });

  const atCurrent =
    params.period === "month"
      ? isCurrentMonth({ year: params.year, month: activeMonth })
      : params.period === "quarter"
        ? isCurrentQuarter({ year: params.year, quarter: params.quarter })
        : isCurrentYear(params.year);

  const panelContent =
    params.period === "month" ? (
      <MonthPickerPanel
        pickerYear={pickerYear}
        selectedYear={params.year}
        selectedMonth={activeMonth}
        onPickerYearChange={setPickerYear}
        onSelect={(year, month) => {
          onSelectMonth?.(year, month);
          setOpen(false);
        }}
        onPreviousMonth={() => {
          onStep(-1);
          setOpen(false);
        }}
        onGoCurrent={() => {
          onGoCurrent();
          setOpen(false);
        }}
        atCurrent={atCurrent || currentDisabled}
        yearRange={yearRange}
        canStepPrevious={canStepPrevious}
      />
    ) : params.period === "quarter" ? (
      <QuarterPickerPanel
        pickerYear={pickerYear}
        selectedYear={params.year}
        selectedQuarter={params.quarter}
        onPickerYearChange={setPickerYear}
        onSelect={(year, quarter) => {
          onSelectQuarter(year, quarter);
          setOpen(false);
        }}
        onPreviousQuarter={() => {
          onStep(-1);
          setOpen(false);
        }}
        onGoCurrent={() => {
          onGoCurrent();
          setOpen(false);
        }}
        atCurrent={atCurrent || currentDisabled}
        yearRange={yearRange}
        canStepPrevious={canStepPrevious}
      />
    ) : (
      <YearPickerPanel
        selectedYear={params.year}
        onSelect={(year) => {
          onSelectYear(year);
          setOpen(false);
        }}
        onPreviousYear={() => {
          onStep(-1);
          setOpen(false);
        }}
        onGoCurrent={() => {
          onGoCurrent();
          setOpen(false);
        }}
        atCurrent={atCurrent || currentDisabled}
        yearRange={yearRange}
        canStepPrevious={canStepPrevious}
      />
    );

  if (variant === "pill") {
    // Một viên thuốc gồm: lùi kỳ · mở bảng chọn · tiến kỳ — đổi kỳ liền kề không cần mở bảng.
    return (
      <div className="border-input bg-background dark:bg-input/30 inline-flex h-10 shrink-0 items-center rounded-full border p-1 shadow-2xs">
        <AppButton
          type="button"
          variant="ghost"
          size="icon-sm"
          className="rounded-full"
          aria-label={t("previousPeriod")}
          disabled={!canStepPrevious}
          onClick={() => onStep(-1)}
        >
          <ChevronLeft className="size-3.5" />
        </AppButton>

        <AppPopover
          open={open}
          onOpenChange={handleOpenChange}
          ariaLabel={t("periodPickerTitle")}
          className="w-[19rem]"
          trigger={
            <button
              type="button"
              className={cn(
                "hover:bg-muted/60 focus-visible:ring-ring/50 inline-flex h-8 items-center gap-2 rounded-full px-2.5 text-xs transition-colors outline-none focus-visible:ring-[3px]",
                open && "bg-accent text-primary",
              )}
            >
              <Calendar className="text-primary size-4 shrink-0" />
              {!hideLabel && (
                <span className="text-muted-foreground font-medium">{t("periodFilterLabel")}:</span>
              )}
              <span className="text-foreground font-semibold tabular-nums">{centerLabel}</span>
              <ChevronDown
                className={cn(
                  "text-muted-foreground size-4 transition-transform",
                  open && "rotate-180",
                )}
              />
            </button>
          }
        >
          {modeOptions.length > 1 && (
            <div
              role="group"
              aria-label={t("periodFilterLabel")}
              className="border-border bg-muted/40 mb-4 grid h-9 items-center rounded-full border p-1"
              style={{ gridTemplateColumns: `repeat(${modeOptions.length}, minmax(0, 1fr))` }}
            >
              {modeOptions.map((opt) => {
                const active = params.period === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onPeriodChange(opt.value)}
                    className={cn(
                      "h-full cursor-pointer rounded-full text-xs font-semibold transition-all duration-150",
                      active
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}
          {panelContent}
        </AppPopover>

        <AppButton
          type="button"
          variant="ghost"
          size="icon-sm"
          className="rounded-full"
          aria-label={t("nextPeriod")}
          disabled={!canStepForward}
          onClick={() => onStep(1)}
        >
          <ChevronRight className="size-3.5" />
        </AppButton>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2.5">
      <div
        role="group"
        aria-label={t("periodFilterLabel")}
        className="border-border bg-card inline-flex h-9 shrink-0 items-center rounded-full border p-1 shadow-2xs"
      >
        {modeOptions.map((opt) => {
          const active = params.period === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={active}
              onClick={() => {
                onPeriodChange(opt.value);
                setOpen(false);
              }}
              className={cn(
                "cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition-all duration-150",
                active
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <AppButton
          type="button"
          variant="outline"
          size="icon-sm"
          aria-label={t("previousPeriod")}
          disabled={!canStepPrevious}
          onClick={() => onStep(-1)}
        >
          <ChevronLeft className="size-3.5" />
        </AppButton>

        <AppPopover
          open={open}
          onOpenChange={handleOpenChange}
          ariaLabel={t("periodPickerTitle")}
          className="w-[19rem]"
          trigger={
            <AppButton
              type="button"
              variant="outline"
              size="sm"
              className={cn(
                "min-w-42 justify-center gap-2 tabular-nums",
                open && "border-primary text-primary",
              )}
              leftIcon={<Calendar className="size-3.5" />}
            >
              <span className="text-center">{centerLabel}</span>
              <ChevronDown
                className={cn("size-3.5 opacity-70 transition-transform", open && "rotate-180")}
              />
            </AppButton>
          }
        >
          {panelContent}
        </AppPopover>

        <AppButton
          type="button"
          variant="outline"
          size="icon-sm"
          aria-label={t("nextPeriod")}
          disabled={!canStepForward}
          onClick={() => onStep(1)}
        >
          <ChevronRight className="size-3.5" />
        </AppButton>
      </div>
    </div>
  );
};

interface QuarterPickerPanelProps {
  yearRange?: PlanningYearRange;
  canStepPrevious: boolean;
  pickerYear: number;
  selectedYear: number;
  selectedQuarter: number;
  onPickerYearChange: (year: number) => void;
  onSelect: (year: number, quarter: number) => void;
  onPreviousQuarter: () => void;
  onGoCurrent: () => void;
  atCurrent: boolean;
}

const QuarterPickerPanel = ({
  pickerYear,
  selectedYear,
  selectedQuarter,
  onPickerYearChange,
  onSelect,
  onPreviousQuarter,
  onGoCurrent,
  atCurrent,
  yearRange,
  canStepPrevious,
}: QuarterPickerPanelProps) => {
  const t = useTranslations("dashboard");
  const [pickingYear, setPickingYear] = useState(false);
  const currentYear = yearRange?.max ?? getBusinessTodayParts().year;
  const minYear = yearRange?.min ?? MIN_SELECTABLE_YEAR;
  const canPrev = pickerYear > minYear;
  const canNext = pickerYear < currentYear;

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <AppButton
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={t("previousYear")}
            disabled={!canPrev || pickingYear}
            onClick={() => onPickerYearChange(pickerYear - 1)}
          >
            <ChevronLeft className="size-3.5" />
          </AppButton>

          <AppButton
            type="button"
            variant="outline"
            size="sm"
            aria-expanded={pickingYear}
            aria-label={t("selectYear")}
            className={cn(
              "min-w-26 justify-center gap-1.5 tabular-nums",
              pickingYear && "border-primary text-primary",
            )}
            onClick={() => setPickingYear((prev) => !prev)}
          >
            <span className="text-xs font-semibold">{pickerYear}</span>
            <ChevronDown
              className={cn(
                "size-3.5 opacity-70 transition-transform",
                pickingYear && "rotate-180",
              )}
            />
          </AppButton>

          <AppButton
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={t("nextYear")}
            disabled={!canNext || pickingYear}
            onClick={() => onPickerYearChange(pickerYear + 1)}
          >
            <ChevronRight className="size-3.5" />
          </AppButton>
        </div>

        {pickingYear ? (
          <YearDecadePicker
            key={pickerYear}
            selectedYear={pickerYear}
            yearRange={yearRange}
            onSelect={(nextYear) => {
              onPickerYearChange(nextYear);
              setPickingYear(false);
            }}
          />
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {[1, 2, 3, 4].map((quarter) => {
              const ref = { year: pickerYear, quarter };
              const disabled = !yearRange && isFutureQuarter(ref);
              const selected = selectedYear === pickerYear && selectedQuarter === quarter;
              const current = isCurrentQuarter(ref);
              const fromMonth = (quarter - 1) * 3 + 1;
              const toMonth = fromMonth + 2;

              return (
                <button
                  key={quarter}
                  type="button"
                  disabled={disabled}
                  onClick={() => onSelect(pickerYear, quarter)}
                  className={cn(
                    "flex flex-col items-start gap-1 rounded-xl border px-3 py-2.5 text-left transition-colors",
                    selected
                      ? "border-primary bg-accent text-primary"
                      : "border-border bg-background/60 text-foreground hover:border-primary/35",
                    disabled && "pointer-events-none opacity-40",
                  )}
                >
                  <span className="text-xs font-semibold">{t("quarterOption", { quarter })}</span>
                  <span className="text-muted-foreground text-xs tabular-nums">
                    {current
                      ? t("currentPeriodBadge")
                      : t("quarterMonthRange", { from: fromMonth, to: toMonth })}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {!pickingYear && (
        <div className="flex items-center justify-between gap-2.5">
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            disabled={!canStepPrevious}
            onClick={onPreviousQuarter}
          >
            {t("goPreviousQuarter")}
          </AppButton>
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            disabled={atCurrent}
            onClick={onGoCurrent}
          >
            {t("goCurrentPeriod")}
          </AppButton>
        </div>
      )}
    </div>
  );
};

interface YearPickerPanelProps {
  yearRange?: PlanningYearRange;
  canStepPrevious: boolean;
  selectedYear: number;
  onSelect: (year: number) => void;
  onPreviousYear: () => void;
  onGoCurrent: () => void;
  atCurrent: boolean;
}

const YearPickerPanel = ({
  selectedYear,
  onSelect,
  onPreviousYear,
  onGoCurrent,
  atCurrent,
  yearRange,
  canStepPrevious,
}: YearPickerPanelProps) => {
  const t = useTranslations("dashboard");

  return (
    <div className="space-y-4">
      <YearDecadePicker
        key={selectedYear}
        selectedYear={selectedYear}
        onSelect={onSelect}
        yearRange={yearRange}
      />

      <div className="flex items-center justify-between gap-2.5">
        <AppButton
          type="button"
          variant="outline"
          size="sm"
          disabled={!canStepPrevious}
          onClick={onPreviousYear}
        >
          {t("goPreviousYear")}
        </AppButton>
        <AppButton
          type="button"
          variant="outline"
          size="sm"
          disabled={atCurrent}
          onClick={onGoCurrent}
        >
          {t("goCurrentPeriod")}
        </AppButton>
      </div>
    </div>
  );
};

interface MonthPickerPanelProps {
  yearRange?: PlanningYearRange;
  canStepPrevious: boolean;
  pickerYear: number;
  selectedYear: number;
  selectedMonth: number;
  onPickerYearChange: (year: number) => void;
  onSelect: (year: number, month: number) => void;
  onPreviousMonth: () => void;
  onGoCurrent: () => void;
  atCurrent: boolean;
}

const MonthPickerPanel = ({
  pickerYear,
  selectedYear,
  selectedMonth,
  onPickerYearChange,
  onSelect,
  onPreviousMonth,
  onGoCurrent,
  atCurrent,
  yearRange,
  canStepPrevious,
}: MonthPickerPanelProps) => {
  const t = useTranslations("dashboard");
  const [pickingYear, setPickingYear] = useState(false);
  const currentYear = yearRange?.max ?? getBusinessTodayParts().year;
  const minYear = yearRange?.min ?? MIN_SELECTABLE_YEAR;
  const canPrev = pickerYear > minYear;
  const canNext = pickerYear < currentYear;

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <AppButton
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={t("previousYear")}
            disabled={!canPrev || pickingYear}
            onClick={() => onPickerYearChange(pickerYear - 1)}
          >
            <ChevronLeft className="size-3.5" />
          </AppButton>

          <AppButton
            type="button"
            variant="outline"
            size="sm"
            aria-expanded={pickingYear}
            aria-label={t("selectYear")}
            className={cn(
              "min-w-26 justify-center gap-1.5 tabular-nums",
              pickingYear && "border-primary text-primary",
            )}
            onClick={() => setPickingYear((prev) => !prev)}
          >
            <span className="text-xs font-semibold">{pickerYear}</span>
            <ChevronDown
              className={cn(
                "size-3.5 opacity-70 transition-transform",
                pickingYear && "rotate-180",
              )}
            />
          </AppButton>

          <AppButton
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={t("nextYear")}
            disabled={!canNext || pickingYear}
            onClick={() => onPickerYearChange(pickerYear + 1)}
          >
            <ChevronRight className="size-3.5" />
          </AppButton>
        </div>

        {pickingYear ? (
          <YearDecadePicker
            key={pickerYear}
            selectedYear={pickerYear}
            yearRange={yearRange}
            onSelect={(nextYear) => {
              onPickerYearChange(nextYear);
              setPickingYear(false);
            }}
          />
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 12 }, (_, idx) => idx + 1).map((month) => {
              const ref = { year: pickerYear, month };
              const disabled = !yearRange && isFutureMonth(ref);
              const selected = selectedYear === pickerYear && selectedMonth === month;
              const current = isCurrentMonth(ref);

              return (
                <button
                  key={month}
                  type="button"
                  disabled={disabled}
                  onClick={() => onSelect(pickerYear, month)}
                  className={cn(
                    "flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl border px-2 py-1.5 text-xs font-semibold tabular-nums transition-colors",
                    selected
                      ? "border-primary bg-accent text-primary"
                      : "border-border bg-background/60 text-foreground hover:border-primary/35",
                    disabled && "pointer-events-none opacity-40",
                  )}
                >
                  <span>{t("monthOption", { month })}</span>
                  {current && (
                    <span className="text-muted-foreground text-xs leading-none font-medium">
                      {t("currentShort")}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {!pickingYear && (
        <div className="flex items-center justify-between gap-2.5">
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            disabled={!canStepPrevious}
            onClick={onPreviousMonth}
          >
            {t("goPreviousMonth")}
          </AppButton>
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            disabled={atCurrent}
            onClick={onGoCurrent}
          >
            {t("goCurrentPeriod")}
          </AppButton>
        </div>
      )}
    </div>
  );
};
