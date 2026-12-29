"use client";

import { useTranslations } from "next-intl";
import { useController, useFormContext, type FieldValues, type Path } from "react-hook-form";
import { commissionAmountOf, commissionPercentOf } from "@/shared/utils/commission.utils";
import { formatVndCompact, formatVndReadable } from "@/shared/utils/format.utils";
import { AppButton } from "../data-display/AppButton";
import { FieldLabel } from "./FieldLabel";
import { NumericInput } from "./NumericInput";
import { getDongSymbol, getNumberLocale } from "@/shared/utils/active-locale";
import { tmOptional } from "@/shared/utils/message.utils";

export interface CommissionFieldProps<TValues extends FieldValues> {
  /** Field số tiền, chuỗi chuẩn (`"50000000"`) — số dùng để tính chi phí. */
  amountName: Path<TValues>;
  /** Field phần trăm, chuỗi chuẩn (`"3.33"`). */
  percentName: Path<TValues>;
  label: string;
  tooltip?: string;
  placeholder?: string;
  /** Giá trị hợp đồng chưa thuế để tính %; `null` / `0` = chưa có, khi đó chỉ nhập được số tiền. */
  baseValue: number | null;
  /** Nhắc người dùng chỗ nhập giá trị hợp đồng khi chưa có. */
  missingBaseHint: string;
}

const MAX_AMOUNT_DIGITS = 15;

const toText = (value: unknown): string => (typeof value === "string" ? value : "");

/**
 * Hoa hồng nhập theo % hoặc số tiền: gõ ô nào thì ô kia tự tính theo giá trị hợp đồng.
 * Giá trị hợp đồng đổi sau đó thì KHÔNG tự đổi số tiền (hoa hồng chi một lần) — chỉ gợi ý kèm nút Áp dụng.
 */
export const CommissionField = <TValues extends FieldValues>({
  amountName,
  percentName,
  label,
  tooltip,
  placeholder,
  baseValue,
  missingBaseHint,
}: CommissionFieldProps<TValues>) => {
  const t = useTranslations("common");
  const { control } = useFormContext<TValues>();
  const amountControl = useController({ control, name: amountName });
  const percentControl = useController({ control, name: percentName });

  const base = baseValue !== null && baseValue > 0 ? baseValue : null;
  const amount = toText(amountControl.field.value);
  const storedPercent = toText(percentControl.field.value);
  // Dữ liệu cũ chỉ có số tiền: hiện % tương ứng, chưa ghi vào form.
  const derivedPercent = base === null ? "" : commissionPercentOf(amount, base);
  const percent = storedPercent || derivedPercent;
  const disabled = amountControl.formState.disabled;
  const errorMessage = tmOptional(
    amountControl.fieldState.error?.message ?? percentControl.fieldState.error?.message,
  );

  const suggestedAmount =
    base !== null && storedPercent !== "" ? commissionAmountOf(storedPercent, base) : amount;
  const isOutdated =
    amount !== "" && suggestedAmount !== amount && Number(storedPercent) !== Number(derivedPercent);
  const readable = formatVndReadable(amount);

  const changePercent = (next: string) => {
    percentControl.field.onChange(next);
    if (base !== null) amountControl.field.onChange(commissionAmountOf(next, base));
  };
  const changeAmount = (next: string) => {
    amountControl.field.onChange(next);
    percentControl.field.onChange(base === null ? "" : commissionPercentOf(next, base));
  };

  return (
    <div className="space-y-1.5" data-field={amountName}>
      <FieldLabel htmlFor={amountName} label={label} tooltip={tooltip} />
      <div className="flex gap-2">
        <div className="w-24 shrink-0">
          <NumericInput
            id={percentName}
            name={percentControl.field.name}
            inputRef={percentControl.field.ref}
            value={percent}
            onValueChange={changePercent}
            onBlur={percentControl.field.onBlur}
            disabled={disabled || base === null}
            aria-label={t("commission.percentLabel", { label })}
            aria-invalid={Boolean(percentControl.fieldState.error)}
            placeholder="0"
            unit="%"
            maxFractionDigits={2}
            maxIntegerDigits={3}
            className="bg-background h-9 pr-8"
          />
        </div>
        <div className="min-w-0 flex-1">
          <NumericInput
            id={amountName}
            name={amountControl.field.name}
            inputRef={amountControl.field.ref}
            value={amount}
            onValueChange={changeAmount}
            onBlur={amountControl.field.onBlur}
            disabled={disabled}
            aria-invalid={Boolean(errorMessage)}
            placeholder={placeholder ?? "0"}
            unit={getDongSymbol()}
            maxFractionDigits={0}
            maxIntegerDigits={MAX_AMOUNT_DIGITS}
            className="bg-background h-9 pr-8"
          />
        </div>
      </div>
      {Boolean(errorMessage) && (
        <p className="text-destructive text-xs font-medium">{errorMessage}</p>
      )}
      {!errorMessage && Boolean(readable) && (
        <p className="text-muted-foreground text-xs tabular-nums">
          {t("moneyReadable", { value: readable! })}
        </p>
      )}
      <p className="text-muted-foreground text-xs tabular-nums">
        {base === null ? missingBaseHint : t("commission.base", { value: formatVndCompact(base) })}
      </p>
      {isOutdated && !disabled && (
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-foreground text-xs tabular-nums">
            {t("commission.outdated", {
              percent: Number(storedPercent).toLocaleString(getNumberLocale()),
              value: formatVndCompact(Number(suggestedAmount)),
            })}
          </p>
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            onClick={() => changePercent(storedPercent)}
          >
            {t("commission.apply")}
          </AppButton>
        </div>
      )}
    </div>
  );
};
