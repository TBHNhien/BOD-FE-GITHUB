"use client";

import { useCallback, useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FileText, GraduationCap, TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { ErrorState, KpiTile, SectionCard, TextareaField, useConfirm } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatNumber } from "@/shared/utils/format.utils";
import { FinanceTabSkeleton } from "./skeletons/DataEntrySkeleton";
import { dataEntryQueries, refreshFinanceMonth } from "../queries/data-entry.queries";
import {
  EMPTY_FINANCE_FORM,
  FINANCE_FORM_FIELD_MAP,
  financeFormSchema,
  toFinanceFormValues,
  toFinanceUpsertPayload,
  type FinanceFormValues,
} from "../schemas/data-entry.schema";
import { saveFinanceMonth } from "../services/data-entry.service";
import type { ActiveTabController } from "../types/data-entry.type";
import { buildFinanceAutofill } from "../utils/data-entry.autofill";
import { formatShortMonthLabel, shiftYearMonth } from "../utils/data-entry.utils";
import { AuditStampBar, ClearCardButton } from "./AuditStampBar";
import { applyPreviousMonthValues } from "./copy-previous-month";
import { DataEntryNumericField } from "./DataEntryNumericField";
import { useFastEntryForm } from "./use-fast-entry-form";

interface FinanceTabProps {
  month: string;
  canWrite: boolean;
  onRegisterController: (controller: ActiveTabController | null) => void;
}

/** Số đầy đủ (vd 2.750.000.000 ₫) — không rút tỷ/triệu để copy khớp lưới tổng. */
const formatCurrencyOrDash = (value: number | null): string =>
  value === null ? "—" : `${formatNumber(value)} ₫`;

export const FinanceTab = ({ month, canWrite, onRegisterController }: FinanceTabProps) => {
  const t = useTranslations("dataEntry");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const { confirmDestructive } = useConfirm();

  const query = useQuery(dataEntryQueries.finance(month));
  const record = query.data;
  const prev = record?.previousMonth ?? null;
  const prevMonthLabel = formatShortMonthLabel(shiftYearMonth(month, -1));

  const form = useForm<FinanceFormValues>({
    resolver: zodResolver(financeFormSchema),
    defaultValues: EMPTY_FINANCE_FORM,
    disabled: !canWrite,
  });

  useEffect(() => {
    if (!record) return;
    form.reset(toFinanceFormValues(record));
  }, [form, record]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => saveFinanceMonth(month, toFinanceUpsertPayload(month, values)),
    successMessage: t("finance.savedSuccess", { month: formatShortMonthLabel(month) }),
    fieldMapping: FINANCE_FORM_FIELD_MAP,
    onSuccess: (saved) => {
      form.reset(toFinanceFormValues(saved));
      void refreshFinanceMonth(queryClient, month);
    },
  });

  const { formRef, handleKeyDown } = useFastEntryForm({
    focusKey: `finance-${month}`,
    ready: Boolean(record),
    disabled: !canWrite,
    onSubmit: submitForm,
  });

  const prevValues = useMemo(
    () => (prev ? { taxAmount: toFinanceFormValues(prev).taxAmount } : null),
    [prev],
  );
  const hasPreviousMonthData = Boolean(prevValues?.taxAmount);

  const handleCopyPrevious = useCallback(() => {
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
  }, [confirmDestructive, form, prevValues, prevMonthLabel, t, tCommon]);

  const revOther = useWatch({ control: form.control, name: "revOther" });
  const notesRequired = Number(revOther || 0) > 0;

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

  if (query.isLoading) return <FinanceTabSkeleton />;
  if (query.error || !record) {
    return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  }

  const clearFields = (fields: readonly (keyof FinanceFormValues)[]) => {
    for (const key of fields) {
      form.setValue(key, "", { shouldDirty: true });
    }
  };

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
        {/* Tổng doanh thu toàn công ty (nhập ở lưới Chi phí DN) — hiển thị tham chiếu. */}
        <KpiTile
          label={t("finance.kpi.companyRevenueTotal")}
          value={formatCurrencyOrDash(record?.totals.revenue ?? null)}
          icon={<TrendingUp />}
          iconTone="success"
        />

        <SectionCard
          titleIcon={FileText}
          title={t("finance.taxCard")}
          headerRight={
            canWrite && (
              <ClearCardButton
                title={t("finance.taxCard")}
                onClear={() => clearFields(["taxAmount"])}
              />
            )
          }
        >
          <div className="max-w-xs">
            <DataEntryNumericField<FinanceFormValues>
              name="taxAmount"
              tooltip={t("finance.tooltips.taxAmount")}
              label={t("finance.fields.taxAmount")}
            />
          </div>
        </SectionCard>

        <SectionCard
          titleIcon={GraduationCap}
          title={t("finance.extraRevenueCard")}
          headerRight={
            canWrite && (
              <ClearCardButton
                title={t("finance.extraRevenueCard")}
                onClear={() => clearFields(["revTraining", "revOther", "notes"])}
              />
            )
          }
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <DataEntryNumericField<FinanceFormValues>
                name="revTraining"
                tooltip={t("finance.tooltips.revTraining")}
                label={t("finance.fields.revTraining")}
              />
              <DataEntryNumericField<FinanceFormValues>
                name="revOther"
                tooltip={t("finance.tooltips.revOther")}
                label={t("finance.fields.revOther")}
              />
            </div>
            <TextareaField<FinanceFormValues>
              name="notes"
              tooltip={t("finance.tooltips.notes")}
              label={t("finance.fields.notes")}
              placeholder={t("finance.placeholders.notes")}
              required={notesRequired}
              rows={2}
            />
          </div>
        </SectionCard>

        <AuditStampBar
          canWrite={canWrite}
          onAutofill={() => {
            const sample = buildFinanceAutofill();
            for (const key of ["taxAmount", "revTraining", "revOther", "notes"] as const) {
              form.setValue(key, sample[key], { shouldDirty: true });
            }
          }}
        />
      </form>
    </FormProvider>
  );
};
