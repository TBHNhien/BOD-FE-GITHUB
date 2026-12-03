"use client";

import { useCallback, useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  Building2,
  Landmark,
  Percent,
  Scale,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import {
  DetailFormSkeleton,
  ErrorState,
  KpiTile,
  SectionCard,
  SelectField,
  StatusBadge,
  TextareaField,
  useConfirm,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatDecimal, formatVndCurrency } from "@/shared/utils/format.utils";
import { CLOSING_STATUSES } from "../constants/data-entry.constants";
import { dataEntryQueries, refreshAccountingMonth } from "../queries/data-entry.queries";
import {
  accountingFormSchema,
  EMPTY_ACCOUNTING_FORM,
  toAccountingFormValues,
  toAccountingUpsertPayload,
  type AccountingFormValues,
} from "../schemas/data-entry.schema";
import { saveAccountingMonth } from "../services/data-entry.service";
import type { ActiveTabController, ClosingStatus } from "../types/data-entry.type";
import { buildAccountingAutofill } from "../utils/data-entry.autofill";
import {
  canonicalToNullableNumber,
  formatShortMonthLabel,
  nullableNumberToCanonical,
  shiftYearMonth,
  sumNullable,
} from "../utils/data-entry.utils";
import { AuditStampBar, ClearCardButton } from "./AuditStampBar";
import { applyPreviousMonthValues } from "./copy-previous-month";
import { DataEntryNumericField } from "./DataEntryNumericField";
import { useFastEntryForm } from "./use-fast-entry-form";

interface AccountingTabProps {
  month: string;
  canWrite: boolean;
  onRegisterController: (controller: ActiveTabController | null) => void;
}

const CLOSING_TONE: Record<ClosingStatus, "neutral" | "warning" | "success"> = {
  OPEN: "neutral",
  CLOSING: "warning",
  CLOSED: "success",
};

const formatCurrencyOrDash = (value: number | null): string =>
  value === null ? "—" : formatVndCurrency(value);

export const AccountingTab = ({ month, canWrite, onRegisterController }: AccountingTabProps) => {
  const t = useTranslations("dataEntry");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const { confirmDestructive } = useConfirm();

  const query = useQuery(dataEntryQueries.accounting(month));
  const record = query.data;
  const prev = record?.previousMonth ?? null;
  const prevMonthLabel = formatShortMonthLabel(shiftYearMonth(month, -1));

  const form = useForm<AccountingFormValues>({
    resolver: zodResolver(accountingFormSchema),
    defaultValues: EMPTY_ACCOUNTING_FORM,
    disabled: !canWrite,
  });

  useEffect(() => {
    if (!record) return;
    form.reset(toAccountingFormValues(record));
  }, [form, record]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => saveAccountingMonth(month, toAccountingUpsertPayload(month, values)),
    successMessage: t("accounting.savedSuccess", { month: formatShortMonthLabel(month) }),
    onSuccess: (saved) => {
      form.reset(toAccountingFormValues(saved));
      void refreshAccountingMonth(queryClient, month);
    },
  });

  const { formRef, handleKeyDown } = useFastEntryForm({
    focusKey: `accounting-${month}`,
    ready: Boolean(record),
    disabled: !canWrite,
    onSubmit: submitForm,
  });

  const watched = useWatch({ control: form.control });
  const live = useMemo(() => {
    const currentAssets = canonicalToNullableNumber(watched.currentAssets ?? "");
    const nonCurrentAssets = canonicalToNullableNumber(watched.nonCurrentAssets ?? "");
    const currentLiabilities = canonicalToNullableNumber(watched.currentLiabilities ?? "");
    const longTermLiabilities = canonicalToNullableNumber(watched.longTermLiabilities ?? "");
    const equity = canonicalToNullableNumber(watched.equity ?? "");
    const bankBalance = canonicalToNullableNumber(watched.bankBalance ?? "");
    const cashOnHand = canonicalToNullableNumber(watched.cashOnHand ?? "");

    const totalAssets = sumNullable([currentAssets, nonCurrentAssets]);
    const totalLiabilities = sumNullable([currentLiabilities, longTermLiabilities]);
    const debtToAsset =
      totalAssets !== null && totalAssets > 0 && totalLiabilities !== null
        ? (totalLiabilities / totalAssets) * 100
        : null;
    const currentRatio =
      currentAssets !== null && currentLiabilities !== null && currentLiabilities > 0
        ? currentAssets / currentLiabilities
        : null;
    const totalCash = sumNullable([bankBalance, cashOnHand]);

    const rhs =
      totalLiabilities !== null || equity !== null ? (totalLiabilities ?? 0) + (equity ?? 0) : null;
    const diff = totalAssets !== null && rhs !== null ? totalAssets - rhs : 0;
    const hasImbalance = totalAssets !== null && rhs !== null && Math.abs(diff) > 0;

    return {
      totalAssets,
      totalLiabilities,
      debtToAsset,
      currentRatio,
      totalCash,
      rhs,
      diff,
      hasImbalance,
    };
  }, [watched]);

  const hasPreviousMonthData = useMemo(() => {
    if (!prev) return false;
    return [
      prev.balanceSheet.currentAssets,
      prev.balanceSheet.nonCurrentAssets,
      prev.balanceSheet.currentLiabilities,
      prev.balanceSheet.longTermLiabilities,
      prev.balanceSheet.equity,
      prev.cashFund.bankBalance,
      prev.cashFund.cashOnHand,
      prev.cashFund.operatingReserveMonths,
    ].some((v) => v !== null);
  }, [prev]);

  const handleCopyPrevious = useCallback(() => {
    const prevValues = prev
      ? {
          currentAssets: nullableNumberToCanonical(prev.balanceSheet.currentAssets),
          nonCurrentAssets: nullableNumberToCanonical(prev.balanceSheet.nonCurrentAssets),
          currentLiabilities: nullableNumberToCanonical(prev.balanceSheet.currentLiabilities),
          longTermLiabilities: nullableNumberToCanonical(prev.balanceSheet.longTermLiabilities),
          equity: nullableNumberToCanonical(prev.balanceSheet.equity),
          balanceNotes: prev.balanceSheet.notes ?? "",
          bankBalance: nullableNumberToCanonical(prev.cashFund.bankBalance),
          cashOnHand: nullableNumberToCanonical(prev.cashFund.cashOnHand),
          operatingReserveMonths: nullableNumberToCanonical(prev.cashFund.operatingReserveMonths),
          fundNotes: prev.cashFund.notes ?? "",
        }
      : null;

    applyPreviousMonthValues({
      form,
      prevValues,
      prevMonthLabel,
      confirmDestructive,
      messages: {
        empty: t("copyPrevEmpty", { month: prevMonthLabel }),
        confirmTitle: t("copyPrevConfirmTitle"),
        confirmDescription: t("copyPrevConfirmDescription"),
        confirmOverwrite: t("copyPrevOverwrite"),
        cancel: tCommon("cancel"),
        filledEmptyOnly: (count) => t("copyPrevFilledEmptyOnly", { count, month: prevMonthLabel }),
        copiedAll: t("copyPrevCopied", { month: prevMonthLabel }),
      },
    });
  }, [confirmDestructive, form, prev, prevMonthLabel, t, tCommon]);

  const isDirty = form.formState.isDirty;
  const lastSavedAt = record?.updatedAt ?? null;
  const updatedBy = record?.updatedBy ?? null;

  useEffect(() => {
    onRegisterController({
      isDirty,
      isSaving: isPending,
      canSave: canWrite && isDirty && !isPending,
      hasPreviousMonthData,
      lastSavedAt,
      updatedBy,
      save: submitForm,
      copyFromPrevious: handleCopyPrevious,
    });
  }, [
    canWrite,
    handleCopyPrevious,
    hasPreviousMonthData,
    isDirty,
    isPending,
    lastSavedAt,
    onRegisterController,
    submitForm,
    updatedBy,
  ]);

  if (query.isLoading) return <DetailFormSkeleton />;
  if (query.error || !record) {
    return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  }

  const clearFields = (fields: (keyof AccountingFormValues)[]) => {
    for (const key of fields) {
      form.setValue(key, "", { shouldDirty: true });
    }
  };

  const activeClosing = (watched.closingStatus ?? "OPEN") as ClosingStatus;

  return (
    <FormProvider {...form}>
      <form
        ref={formRef}
        onKeyDown={handleKeyDown}
        onSubmit={(event) => {
          event.preventDefault();
          submitForm();
        }}
        className="space-y-5"
      >
        {/* Dải chỉ số kế toán tính live */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <KpiTile
            label={t("accounting.kpi.totalAssets")}
            value={formatCurrencyOrDash(live.totalAssets)}
            icon={<Building2 />}
            iconTone="primary"
          />
          <KpiTile
            label={t("accounting.kpi.totalLiabilities")}
            value={formatCurrencyOrDash(live.totalLiabilities)}
            icon={<Landmark />}
            iconTone="warning"
          />
          <KpiTile
            label={t("accounting.kpi.debtToAsset")}
            value={live.debtToAsset === null ? "—" : `${formatDecimal(live.debtToAsset)}%`}
            icon={<Percent />}
            iconTone={live.debtToAsset !== null && live.debtToAsset > 60 ? "warning" : "info"}
          />
          <KpiTile
            label={t("accounting.kpi.currentRatio")}
            value={live.currentRatio === null ? "—" : `${formatDecimal(live.currentRatio)}x`}
            icon={<ShieldCheck />}
            iconTone={live.currentRatio !== null && live.currentRatio < 1 ? "danger" : "success"}
          />
          <KpiTile
            label={t("accounting.kpi.totalCash")}
            value={formatCurrencyOrDash(live.totalCash)}
            icon={<Wallet />}
            iconTone="success"
          />
        </div>

        {/* Cảnh báo mềm lệch cân đối — không chặn lưu */}
        {live.hasImbalance && (
          <div
            role="alert"
            className="border-warning/60 bg-warning-soft/50 text-foreground flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-xs leading-relaxed font-medium"
          >
            <AlertTriangle aria-hidden className="text-warning mt-0.5 size-4 shrink-0" />
            <span className="tabular-nums">
              {t("accounting.imbalanceWarning", {
                assets: formatVndCurrency(live.totalAssets),
                diff: formatVndCurrency(Math.abs(live.diff)),
                rhs: formatVndCurrency(live.rhs),
              })}
            </span>
          </div>
        )}

        {/* 2 thẻ: Bảng cân đối + Quỹ tiền */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <SectionCard
            titleIcon={Scale}
            title={t("accounting.balanceSheetCard")}
            headerRight={
              <div className="flex items-center gap-2">
                <StatusBadge tone={CLOSING_TONE[activeClosing]}>
                  {t(`accounting.closingStatus.${activeClosing}`)}
                </StatusBadge>
                <span className="text-muted-foreground hidden text-xs tabular-nums sm:inline">
                  {t("accounting.asOfDate", { date: formatDisplayDate(record.asOfDate) })}
                </span>
                {canWrite && (
                  <ClearCardButton
                    title={t("accounting.balanceSheetCard")}
                    onClear={() =>
                      clearFields([
                        "currentAssets",
                        "nonCurrentAssets",
                        "currentLiabilities",
                        "longTermLiabilities",
                        "equity",
                        "balanceNotes",
                      ])
                    }
                  />
                )}
              </div>
            }
          >
            <div className="@container space-y-4">
              <div className="grid grid-cols-1 gap-4 @min-[28rem]:grid-cols-2">
                <DataEntryNumericField<AccountingFormValues>
                  name="currentAssets"
                  label={t("accounting.fields.currentAssets")}
                  previousValue={prev?.balanceSheet.currentAssets ?? null}
                />
                <DataEntryNumericField<AccountingFormValues>
                  name="nonCurrentAssets"
                  label={t("accounting.fields.nonCurrentAssets")}
                  previousValue={prev?.balanceSheet.nonCurrentAssets ?? null}
                />
                <DataEntryNumericField<AccountingFormValues>
                  name="currentLiabilities"
                  label={t("accounting.fields.currentLiabilities")}
                  previousValue={prev?.balanceSheet.currentLiabilities ?? null}
                />
                <DataEntryNumericField<AccountingFormValues>
                  name="longTermLiabilities"
                  label={t("accounting.fields.longTermLiabilities")}
                  previousValue={prev?.balanceSheet.longTermLiabilities ?? null}
                />
                <DataEntryNumericField<AccountingFormValues>
                  name="equity"
                  label={t("accounting.fields.equity")}
                  previousValue={prev?.balanceSheet.equity ?? null}
                />
                <SelectField<AccountingFormValues>
                  name="closingStatus"
                  label={t("accounting.fields.closingStatus")}
                  options={CLOSING_STATUSES.map((status) => ({
                    value: status,
                    label: t(`accounting.closingStatus.${status}`),
                  }))}
                />
              </div>
              <TextareaField<AccountingFormValues>
                name="balanceNotes"
                label={t("accounting.fields.balanceNotes")}
                rows={2}
                placeholder={t("accounting.placeholders.balanceNotes")}
              />
            </div>
          </SectionCard>

          <SectionCard
            titleIcon={Wallet}
            title={t("accounting.cashFundCard")}
            headerRight={
              canWrite && (
                <ClearCardButton
                  title={t("accounting.cashFundCard")}
                  onClear={() =>
                    clearFields([
                      "bankBalance",
                      "cashOnHand",
                      "operatingReserveMonths",
                      "fundNotes",
                    ])
                  }
                />
              )
            }
          >
            <div className="@container space-y-4">
              <div className="grid grid-cols-1 gap-4 @min-[28rem]:grid-cols-2">
                <DataEntryNumericField<AccountingFormValues>
                  name="bankBalance"
                  label={t("accounting.fields.bankBalance")}
                  previousValue={prev?.cashFund.bankBalance ?? null}
                />
                <DataEntryNumericField<AccountingFormValues>
                  name="cashOnHand"
                  label={t("accounting.fields.cashOnHand")}
                  previousValue={prev?.cashFund.cashOnHand ?? null}
                />
                <DataEntryNumericField<AccountingFormValues>
                  name="operatingReserveMonths"
                  label={t("accounting.fields.operatingReserveMonths")}
                  mode="number"
                  unit={t("accounting.unitMonths")}
                  maxFractionDigits={1}
                  maxIntegerDigits={3}
                  placeholder={t("accounting.placeholders.reserveMonths")}
                  previousValue={prev?.cashFund.operatingReserveMonths ?? null}
                />
              </div>
              <TextareaField<AccountingFormValues>
                name="fundNotes"
                label={t("accounting.fields.fundNotes")}
                rows={2}
                placeholder={t("accounting.placeholders.fundNotes")}
              />
            </div>
          </SectionCard>
        </div>

        <AuditStampBar
          audit={record}
          canWrite={canWrite}
          onAutofill={() => {
            form.reset(buildAccountingAutofill(), { keepDefaultValues: true });
          }}
        />
      </form>
    </FormProvider>
  );
};
