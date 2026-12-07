"use client";

import { Eraser, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, AppTooltip } from "@/shared/components";
import { ENV } from "@/shared/config/env";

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
  canWrite: boolean;
  onAutofill?: () => void;
}

/**
 * Nút Điền nhanh cuối form (chỉ Local). Giờ lưu đã hiện ở thanh trên ("Đã lưu lúc …")
 * nên không lặp lại ở đây.
 */
export const AuditStampBar = ({ canWrite, onAutofill }: AuditStampBarProps) => {
  const tCommon = useTranslations("common");
  if (!ENV.IS_LOCAL || !canWrite || !onAutofill) return null;

  return (
    <div className="flex justify-end">
      <AppButton
        type="button"
        variant="outline"
        size="sm"
        leftIcon={<Zap className="text-warning size-3.5" />}
        onClick={onAutofill}
      >
        {tCommon("autofill")}
      </AppButton>
    </div>
  );
};
