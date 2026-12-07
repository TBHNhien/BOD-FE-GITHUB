"use client";

import { useCallback, useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  CircleDollarSign,
  FileText,
  Percent,
  ReceiptText,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import {
  DetailFormSkeleton,
  ErrorState,
  KpiTile,
  SectionCard,
  TextareaField,
  useConfirm,
} from "@/shared/components";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import { dataEntryQueries, refreshFinanceMonth } from "../queries/data-entry.queries";
import {
  EMPTY_FINANCE_FORM,
  financeFormSchema,
  toFinanceFormValues,
  toFinanceUpsertPayload,
  type FinanceFormValues,
} from "../schemas/data-entry.schema";
import { saveFinanceMonth } from "../services/data-entry.service";
import type { ActiveTabController } from "../types/data-entry.type";
import { buildFinanceAutofill } from "../utils/data-entry.autofill";
import {
  canonicalToNullableNumber,
  formatShortMonthLabel,
  nullableNumberToCanonical,
  shiftYearMonth,
  sumNullable,
} from "../utils/data-entry.utils";
import { costPartsOf, findMismatch, type TotalMismatch } from "../utils/total-mismatch.utils";
import { AuditStampBar, ClearCardButton } from "./AuditStampBar";
import { TotalMismatchNotice } from "./TotalMismatchNotice";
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

  const watched = useWatch({ control: form.control });
  const live = useMemo(() => {
    const revProject = canonicalToNullableNumber(watched.revProject ?? "");
    const revSaas = canonicalToNullableNumber(watched.revSaas ?? "");
    const revService = canonicalToNullableNumber(watched.revService ?? "");
    const revOther = canonicalToNullableNumber(watched.revOther ?? "");

    const cogsProject = canonicalToNullableNumber(watched.cogsProject ?? "");
    const cogsSaas = canonicalToNullableNumber(watched.cogsSaas ?? "");
    const cogsService = canonicalToNullableNumber(watched.cogsService ?? "");
    const cogsOther = canonicalToNullableNumber(watched.cogsOther ?? "");
    const taxAmount = canonicalToNullableNumber(watched.taxAmount ?? "");

    const totalRevenue = sumNullable([revProject, revSaas, revService, revOther]);
    const totalCogs = sumNullable([cogsProject, cogsSaas, cogsService, cogsOther]);
    const grossProfit =
      totalRevenue !== null || totalCogs !== null ? (totalRevenue ?? 0) - (totalCogs ?? 0) : null;
    const grossMargin =
      grossProfit !== null && totalRevenue !== null && totalRevenue > 0
        ? (grossProfit / totalRevenue) * 100
        : null;
    const afterTaxRef = grossProfit !== null && taxAmount !== null ? grossProfit - taxAmount : null;
    const needsOtherNote =
      ((revOther ?? 0) > 0 || (cogsOther ?? 0) > 0) && (watched.notes ?? "").trim().length === 0;

    return { totalRevenue, totalCogs, grossProfit, grossMargin, afterTaxRef, needsOtherNote };
  }, [watched]);

  // So số đang gõ với tổng nhập ở lưới tổng (tab Chi phí doanh nghiệp).
  // Chưa có số Chi phí DN (thiếu quyền / đang tải) thì KHÔNG so tổng chi phí — tránh báo lệch sai.
  const { can } = usePermissions();
  const expenseQuery = useQuery({
    ...dataEntryQueries.companyExpenseMonth(month),
    enabled: can("CompanyExpense.ReadAll"),
  });
  const monthNumber = Number(month.slice(5, 7));
  const mismatches = [
    findMismatch("revenue", monthNumber, record?.totals.revenue ?? null, live.totalRevenue),
    expenseQuery.isSuccess
      ? findMismatch(
          "cost",
          monthNumber,
          record?.totals.cost ?? null,
          costPartsOf(live.totalCogs, expenseQuery.data),
        )
      : null,
  ].filter((x): x is TotalMismatch => x !== null);

  const hasPreviousMonthData = useMemo(() => {
    if (!prev) return false;
    return [
      prev.revenue.project,
      prev.revenue.saas,
      prev.revenue.service,
      prev.revenue.other,
      prev.costOfGoods.project,
      prev.costOfGoods.saas,
      prev.costOfGoods.service,
      prev.costOfGoods.other,
      prev.taxAmount,
    ].some((v) => v !== null);
  }, [prev]);

  const handleCopyPrevious = useCallback(() => {
    const prevValues = prev
      ? {
          revProject: nullableNumberToCanonical(prev.revenue.project),
          revSaas: nullableNumberToCanonical(prev.revenue.saas),
          revService: nullableNumberToCanonical(prev.revenue.service),
          revOther: nullableNumberToCanonical(prev.revenue.other),
          cogsProject: nullableNumberToCanonical(prev.costOfGoods.project),
          cogsSaas: nullableNumberToCanonical(prev.costOfGoods.saas),
          cogsService: nullableNumberToCanonical(prev.costOfGoods.service),
          cogsOther: nullableNumberToCanonical(prev.costOfGoods.other),
          taxAmount: nullableNumberToCanonical(prev.taxAmount),
          notes: prev.notes ?? "",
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

  const clearFields = (fields: (keyof FinanceFormValues)[]) => {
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
        {/* Tổng toàn công ty (nhập ở lưới Chi phí DN) — hiện luôn trên tab để so với cộng nguồn. */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <KpiTile
            label={t("finance.kpi.companyRevenueTotal")}
            value={formatCurrencyOrDash(record?.totals.revenue ?? null)}
            icon={<TrendingUp />}
            iconTone="success"
          />
          <KpiTile
            label={t("finance.kpi.companyCostTotal")}
            value={formatCurrencyOrDash(record?.totals.cost ?? null)}
            icon={<TrendingDown />}
            iconTone="warning"
          />
        </div>

        {/* Dải chỉ số tính live từ các ô theo nguồn */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <KpiTile
            label={t("finance.kpi.totalRevenue")}
            value={formatCurrencyOrDash(live.totalRevenue)}
            icon={<TrendingUp />}
            iconTone="success"
          />
          <KpiTile
            label={t("finance.kpi.totalCogs")}
            value={formatCurrencyOrDash(live.totalCogs)}
            icon={<TrendingDown />}
            iconTone="warning"
          />
          <KpiTile
            label={t("finance.kpi.grossProfit")}
            value={formatCurrencyOrDash(live.grossProfit)}
            icon={<CircleDollarSign />}
            iconTone={live.grossProfit !== null && live.grossProfit < 0 ? "danger" : "primary"}
          />
          <KpiTile
            label={t("finance.kpi.grossMargin")}
            value={live.grossMargin === null ? "—" : `${formatDecimal(live.grossMargin)}%`}
            icon={<Percent />}
            iconTone={live.grossMargin !== null && live.grossMargin < 0 ? "danger" : "info"}
          />
          <KpiTile
            label={t("finance.kpi.afterTaxRef")}
            value={formatCurrencyOrDash(live.afterTaxRef)}
            icon={<ReceiptText />}
            iconTone="primary"
          />
        </div>

        <TotalMismatchNotice mismatches={mismatches} hint={t("totalMismatch.financeHint")} />

        {/* Doanh thu & Giá vốn 2 thẻ song song */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <SectionCard
            titleIcon={TrendingUp}
            title={t("finance.revenueCard")}
            headerRight={
              <div className="flex items-center gap-3">
                <span className="text-foreground text-sm font-semibold tabular-nums">
                  {t("finance.cardTotal", { value: formatCurrencyOrDash(live.totalRevenue) })}
                </span>
                {canWrite && (
                  <ClearCardButton
                    title={t("finance.revenueCard")}
                    onClear={() => clearFields(["revProject", "revSaas", "revService", "revOther"])}
                  />
                )}
              </div>
            }
          >
            <div className="@container">
              <div className="grid grid-cols-1 gap-4 @min-[28rem]:grid-cols-2">
                <DataEntryNumericField<FinanceFormValues>
                  name="revProject"
                  label={t("finance.fields.revProject")}
                  previousValue={prev?.revenue.project ?? null}
                />
                <DataEntryNumericField<FinanceFormValues>
                  name="revSaas"
                  label={t("finance.fields.revSaas")}
                  previousValue={prev?.revenue.saas ?? null}
                />
                <DataEntryNumericField<FinanceFormValues>
                  name="revService"
                  label={t("finance.fields.revService")}
                  previousValue={prev?.revenue.service ?? null}
                />
                <DataEntryNumericField<FinanceFormValues>
                  name="revOther"
                  label={t("finance.fields.revOther")}
                  previousValue={prev?.revenue.other ?? null}
                />
              </div>
            </div>
          </SectionCard>

          <SectionCard
            titleIcon={ReceiptText}
            title={t("finance.cogsCard")}
            headerRight={
              <div className="flex items-center gap-3">
                <span className="text-foreground text-sm font-semibold tabular-nums">
                  {t("finance.cardTotal", { value: formatCurrencyOrDash(live.totalCogs) })}
                </span>
                {canWrite && (
                  <ClearCardButton
                    title={t("finance.cogsCard")}
                    onClear={() =>
                      clearFields(["cogsProject", "cogsSaas", "cogsService", "cogsOther"])
                    }
                  />
                )}
              </div>
            }
          >
            <div className="@container">
              <div className="grid grid-cols-1 gap-4 @min-[28rem]:grid-cols-2">
                <DataEntryNumericField<FinanceFormValues>
                  name="cogsProject"
                  label={t("finance.fields.cogsProject")}
                  previousValue={prev?.costOfGoods.project ?? null}
                />
                <DataEntryNumericField<FinanceFormValues>
                  name="cogsSaas"
                  label={t("finance.fields.cogsSaas")}
                  previousValue={prev?.costOfGoods.saas ?? null}
                />
                <DataEntryNumericField<FinanceFormValues>
                  name="cogsService"
                  label={t("finance.fields.cogsService")}
                  previousValue={prev?.costOfGoods.service ?? null}
                />
                <DataEntryNumericField<FinanceFormValues>
                  name="cogsOther"
                  label={t("finance.fields.cogsOther")}
                  previousValue={prev?.costOfGoods.other ?? null}
                />
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Thuế TNDN & Ghi chú */}
        <SectionCard
          titleIcon={FileText}
          title={t("finance.taxNotesCard")}
          headerRight={
            canWrite && (
              <ClearCardButton
                title={t("finance.taxNotesCard")}
                onClear={() => clearFields(["taxAmount", "notes"])}
              />
            )
          }
        >
          <div className="@container">
            <div className="grid grid-cols-1 gap-4 @min-[36rem]:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
              <DataEntryNumericField<FinanceFormValues>
                name="taxAmount"
                label={t("finance.fields.taxAmount")}
                previousValue={prev?.taxAmount ?? null}
              />
              <div className="space-y-1.5">
                <TextareaField<FinanceFormValues>
                  name="notes"
                  label={t("finance.fields.notes")}
                  required={live.needsOtherNote}
                  rows={2}
                  placeholder={t("finance.placeholders.notes")}
                />
                {live.needsOtherNote && (
                  <p className="text-warning inline-flex items-center gap-1.5 text-xs font-medium">
                    <AlertTriangle aria-hidden className="size-3.5 shrink-0" />
                    {t("finance.notesRequiredWarning")}
                  </p>
                )}
              </div>
            </div>
          </div>
        </SectionCard>

        <AuditStampBar
          audit={record}
          canWrite={canWrite}
          onAutofill={() => {
            const sample = buildFinanceAutofill();
            for (const [key, val] of Object.entries(sample) as [
              keyof FinanceFormValues,
              string,
            ][]) {
              form.setValue(key, val, { shouldDirty: true });
            }
          }}
        />
      </form>
    </FormProvider>
  );
};
