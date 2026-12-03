"use client";

import { CheckCircle2, ChevronLeft, ChevronRight, Copy, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, AppTooltip } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { ActiveTabController } from "../types/data-entry.type";
import {
  formatSavedTime,
  getCurrentBusinessMonth,
  parseYearMonth,
  shiftYearMonth,
} from "../utils/data-entry.utils";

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
        <span className="text-foreground min-w-28 px-2 text-center text-xs font-semibold tabular-nums">
          {t("monthLabel", { month: monthNum, year })}
        </span>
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

      {isMonthlyFormTab && canWrite && (
        <AppButton
          type="button"
          variant="outline"
          size="sm"
          disabled={!controller || isSaving || !controller.hasPreviousMonthData}
          leftIcon={<Copy className="size-3.5" />}
          onClick={() => controller?.copyFromPrevious()}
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
