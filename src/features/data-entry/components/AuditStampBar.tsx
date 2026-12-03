"use client";

import { Clock, Eraser, Keyboard, PenLine, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, AppTooltip } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { formatDisplayDateTime } from "@/shared/utils/date.utils";
import type { DataEntryAuditMeta } from "../types/data-entry.type";

interface ClearCardButtonProps {
  title: string;
  disabled?: boolean;
  onClear: () => void;
}

/** Nút icon-only đặt toàn bộ ô trong một SectionCard về chưa nhập (`null`). */
export const ClearCardButton = ({ title, disabled = false, onClear }: ClearCardButtonProps) => {
  const t = useTranslations("dataEntry");
  const label = t("clearCard", { title });

  return (
    <AppTooltip content={label}>
      <AppButton
        type="button"
        variant="ghost"
        size="icon-sm"
        disabled={disabled}
        aria-label={label}
        onClick={onClear}
        className="text-muted-foreground hover:text-foreground"
      >
        <Eraser className="size-4" />
      </AppButton>
    </AppTooltip>
  );
};

interface AuditStampBarProps {
  audit: DataEntryAuditMeta | null | undefined;
  canWrite: boolean;
  onAutofill?: () => void;
}

/** Dải thông tin tạo/cập nhật, gợi ý phím tắt và nút Điền nhanh (chỉ Local). */
export const AuditStampBar = ({ audit, canWrite, onAutofill }: AuditStampBarProps) => {
  const t = useTranslations("dataEntry");
  const tCommon = useTranslations("common");

  return (
    <div className="border-border bg-card flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs shadow-2xs">
      <div className="text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums">
        {audit?.createdAt ? (
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden className="size-3.5 shrink-0" />
            {t("audit.created", { time: formatDisplayDateTime(audit.createdAt) })}
          </span>
        ) : (
          <span>{t("notEntered")}</span>
        )}
        {Boolean(audit?.updatedAt) && (
          <span className="inline-flex items-center gap-1.5">
            <PenLine aria-hidden className="size-3.5 shrink-0" />
            {t("audit.updated", { time: formatDisplayDateTime(audit?.updatedAt) })}
            {Boolean(audit?.updatedBy) && ` ${t("audit.updatedBy", { name: audit!.updatedBy! })}`}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-muted-foreground hidden items-center gap-1.5 sm:inline-flex">
          <Keyboard aria-hidden className="size-3.5 shrink-0" />
          {t("keyboardHint")}
        </span>
        {ENV.IS_LOCAL && canWrite && onAutofill && (
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            leftIcon={<Zap className="text-warning size-3.5" />}
            onClick={onAutofill}
          >
            {tCommon("autofill")}
          </AppButton>
        )}
      </div>
    </div>
  );
};
