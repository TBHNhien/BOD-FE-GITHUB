"use client";

import { useCallback, useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Award, Banknote, TriangleAlert, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import {
  DetailFormSkeleton,
  ErrorState,
  KpiTile,
  SectionCard,
  useConfirm,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import { dataEntryQueries, refreshHrMonth } from "../queries/data-entry.queries";
import {
  EMPTY_HR_FORM,
  hrFormSchema,
  toHrFormValues,
  toHrUpsertPayload,
  type HrFormValues,
} from "../schemas/data-entry.schema";
import { saveHrMonth } from "../services/data-entry.service";
import type { ActiveTabController } from "../types/data-entry.type";
import { buildHrAutofill } from "../utils/data-entry.autofill";
import {
  canonicalToNullableNumber,
  formatShortMonthLabel,
  shiftYearMonth,
  sumNullable,
} from "../utils/data-entry.utils";
import { AuditStampBar, ClearCardButton } from "./AuditStampBar";
import { applyPreviousMonthValues } from "./copy-previous-month";
import { DataEntryNumericField } from "./DataEntryNumericField";
import { useFastEntryForm } from "./use-fast-entry-form";

interface HrTabProps {
  month: string;
  canWrite: boolean;
  onRegisterController: (controller: ActiveTabController | null) => void;
}

const FLOW_KEYS = ["headcount", "hires", "leavers"] as const;
const TENURE_KEYS = [
  "tenureUnder3Months",
  "tenure3To6Months",
  "tenure6To12Months",
  "tenureOver1Year",
] as const;
const LEVEL_KEYS = ["levelExecutive", "levelManager", "levelStaff"] as const;
const COST_KEYS = [
  "baseSalary",
  "bonusAllowance",
  "insuranceWelfare",
  "trainingRecruiting",
] as const;

export const HrTab = ({ month, canWrite, onRegisterController }: HrTabProps) => {
  const t = useTranslations("dataEntry");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const { confirmDestructive } = useConfirm();

  const query = useQuery(dataEntryQueries.hr(month));
  const record = query.data;
  const prev = record?.previousMonth ?? null;
  const prevMonthLabel = formatShortMonthLabel(shiftYearMonth(month, -1));

  const form = useForm<HrFormValues>({
    resolver: zodResolver(hrFormSchema),
    defaultValues: EMPTY_HR_FORM,
    disabled: !canWrite,
  });

  useEffect(() => {
    if (!record) return;
    form.reset(toHrFormValues(record));
  }, [form, record]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => saveHrMonth(month, toHrUpsertPayload(month, values)),
    successMessage: t("hr.savedSuccess", { month: formatShortMonthLabel(month) }),
    onSuccess: (saved) => {
      form.reset(toHrFormValues(saved));
      void refreshHrMonth(queryClient, month);
    },
  });

  const { formRef, handleKeyDown } = useFastEntryForm({
    focusKey: `hr-${month}`,
    ready: Boolean(record),
    disabled: !canWrite,
    onSubmit: submitForm,
  });

  const watched = useWatch({ control: form.control });
  const live = useMemo(() => {
    const num = (v: string | undefined) => canonicalToNullableNumber(v ?? "");
    const headcount = num(watched.headcount);
    const levelTotal = sumNullable(LEVEL_KEYS.map((key) => num(watched[key])));
    const totalCost = sumNullable(COST_KEYS.map((key) => num(watched[key])));
    return {
      headcount,
      levelTotal,
      // Chỉ nhắc khi đã nhập cả hai phía; không chặn lưu (BE cho phép lệch).
      levelMismatch: levelTotal !== null && headcount !== null && levelTotal !== headcount,
      totalCost,
      costPerHead:
        totalCost !== null && headcount !== null && headcount > 0 ? totalCost / headcount : null,
    };
  }, [watched]);

  const prevValues = useMemo(() => (prev ? toHrFormValues(prev) : null), [prev]);
  const hasPreviousMonthData = Boolean(prevValues && Object.values(prevValues).some(Boolean));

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

  const clearFields = (fields: readonly (keyof HrFormValues)[]) => {
    for (const key of fields) {
      form.setValue(key, "", { shouldDirty: true });
    }
  };

  const peopleField = (key: keyof HrFormValues) => (
    <DataEntryNumericField<HrFormValues>
      key={key}
      name={key}
      label={t(`hr.fields.${key}`)}
      mode="number"
      unit={t("hr.units.people")}
      maxFractionDigits={0}
      maxIntegerDigits={7}
    />
  );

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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <KpiTile
            label={t("hr.kpi.totalCost")}
            value={live.totalCost === null ? "—" : formatVndCurrency(live.totalCost)}
            icon={<Banknote />}
            iconTone="primary"
          />
          <KpiTile
            label={t("hr.kpi.costPerHead")}
            value={live.costPerHead === null ? "—" : formatVndCurrency(live.costPerHead)}
            icon={<Users />}
            iconTone="info"
          />
        </div>

        {/* Nguồn của màn Nhân sự 1.2: quân số, tuyển/nghỉ, thâm niên, cấp bậc */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <SectionCard
            titleIcon={Users}
            title={t("hr.flowCard")}
            headerRight={
              canWrite && (
                <ClearCardButton title={t("hr.flowCard")} onClear={() => clearFields(FLOW_KEYS)} />
              )
            }
          >
            <div className="@container">
              <div className="grid grid-cols-1 gap-4 @min-[28rem]:grid-cols-2">
                {FLOW_KEYS.map(peopleField)}
              </div>
            </div>
          </SectionCard>
          <SectionCard
            titleIcon={Users}
            title={t("hr.tenureCard")}
            headerRight={
              canWrite && (
                <ClearCardButton
                  title={t("hr.tenureCard")}
                  onClear={() => clearFields(TENURE_KEYS)}
                />
              )
            }
          >
            <div className="@container">
              <div className="grid grid-cols-1 gap-4 @min-[28rem]:grid-cols-2">
                {TENURE_KEYS.map(peopleField)}
              </div>
            </div>
          </SectionCard>
          <SectionCard
            titleIcon={Award}
            title={t("hr.levelCard")}
            headerRight={
              canWrite && (
                <ClearCardButton
                  title={t("hr.levelCard")}
                  onClear={() => clearFields(LEVEL_KEYS)}
                />
              )
            }
          >
            <div className="@container space-y-3">
              <div className="grid grid-cols-1 gap-4 @min-[28rem]:grid-cols-2">
                {LEVEL_KEYS.map(peopleField)}
              </div>
              {live.levelMismatch && (
                <p role="status" className="text-warning flex items-start gap-2 text-xs">
                  <TriangleAlert aria-hidden className="mt-0.5 size-3.5 shrink-0" />
                  {t("hr.levelMismatch", {
                    total: formatNumber(live.levelTotal ?? 0),
                    headcount: formatNumber(live.headcount ?? 0),
                  })}
                </p>
              )}
            </div>
          </SectionCard>
        </div>

        <SectionCard
          titleIcon={Banknote}
          title={t("hr.costCard")}
          headerRight={
            canWrite && (
              <ClearCardButton title={t("hr.costCard")} onClear={() => clearFields(COST_KEYS)} />
            )
          }
        >
          <div className="@container">
            <div className="grid grid-cols-1 gap-4 @min-[36rem]:grid-cols-2 @min-[62rem]:grid-cols-4">
              {COST_KEYS.map((key) => (
                <DataEntryNumericField<HrFormValues>
                  key={key}
                  name={key}
                  label={t(`hr.fields.${key}`)}
                />
              ))}
            </div>
          </div>
        </SectionCard>

        <AuditStampBar
          canWrite={canWrite}
          onAutofill={() => {
            const sample = buildHrAutofill();
            for (const [key, val] of Object.entries(sample) as [keyof HrFormValues, string][]) {
              form.setValue(key, val, { shouldDirty: true });
            }
          }}
        />
      </form>
    </FormProvider>
  );
};
