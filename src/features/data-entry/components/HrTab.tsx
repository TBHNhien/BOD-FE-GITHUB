"use client";

import { useCallback, useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Banknote, GraduationCap, HeartHandshake, UserCheck, UserPlus, Users } from "lucide-react";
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
import { HR_WORKFORCE_KEYS } from "../constants/data-entry.constants";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatDecimal, formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import { dataEntryQueries, refreshHrMonth } from "../queries/data-entry.queries";
import {
  EMPTY_HR_FORM,
  hrFormSchema,
  toHrFormValues,
  toHrUpsertPayload,
  type HrFormValues,
} from "../schemas/data-entry.schema";
import { saveHrMonth } from "../services/data-entry.service";
import type { ActiveTabController, HrWorkforceKey } from "../types/data-entry.type";
import { buildHrAutofill } from "../utils/data-entry.autofill";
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

interface HrTabProps {
  month: string;
  canWrite: boolean;
  onRegisterController: (controller: ActiveTabController | null) => void;
}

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
    const baseSalary = canonicalToNullableNumber(watched.baseSalary ?? "");
    const bonusAllowance = canonicalToNullableNumber(watched.bonusAllowance ?? "");
    const insuranceWelfare = canonicalToNullableNumber(watched.insuranceWelfare ?? "");
    const trainingRecruiting = canonicalToNullableNumber(watched.trainingRecruiting ?? "");
    const headcount = canonicalToNullableNumber(watched.headcount ?? "");
    const plannedHires = canonicalToNullableNumber(watched.plannedHires ?? "");
    const enps = canonicalToNullableNumber(watched.enps ?? "");

    const totalCost = sumNullable([
      baseSalary,
      bonusAllowance,
      insuranceWelfare,
      trainingRecruiting,
    ]);
    const costPerHead =
      totalCost !== null && headcount !== null && headcount > 0 ? totalCost / headcount : null;

    const share = (amount: number | null) =>
      totalCost !== null && totalCost > 0 && amount !== null
        ? `${formatDecimal((amount / totalCost) * 100)}%`
        : "—";

    return {
      totalCost,
      costPerHead,
      plannedHires,
      enps,
      shares: {
        baseSalary: share(baseSalary),
        bonusAllowance: share(bonusAllowance),
        insuranceWelfare: share(insuranceWelfare),
        trainingRecruiting: share(trainingRecruiting),
      },
    };
  }, [watched]);

  const hasPreviousMonthData = useMemo(() => {
    if (!prev) return false;
    return [
      prev.metrics.trainingHours,
      prev.metrics.mandatoryTrainingPercent,
      prev.metrics.enps,
      prev.metrics.headcount,
      ...Object.values(prev.metrics.workforce),
      prev.hiringPlan.plannedHires,
      prev.personnelCost.baseSalary,
      prev.personnelCost.bonusAllowance,
      prev.personnelCost.insuranceWelfare,
      prev.personnelCost.trainingRecruiting,
    ].some((v) => v !== null);
  }, [prev]);

  const handleCopyPrevious = useCallback(() => {
    const prevValues = prev
      ? {
          trainingHours: nullableNumberToCanonical(prev.metrics.trainingHours),
          mandatoryTrainingPercent: nullableNumberToCanonical(
            prev.metrics.mandatoryTrainingPercent,
          ),
          enps: nullableNumberToCanonical(prev.metrics.enps),
          headcount: nullableNumberToCanonical(prev.metrics.headcount),
          ...(Object.fromEntries(
            HR_WORKFORCE_KEYS.map((key) => [
              key,
              nullableNumberToCanonical(prev.metrics.workforce[key]),
            ]),
          ) as Record<HrWorkforceKey, string>),
          plannedHires: nullableNumberToCanonical(prev.hiringPlan.plannedHires),
          hiringNotes: prev.hiringPlan.notes ?? "",
          baseSalary: nullableNumberToCanonical(prev.personnelCost.baseSalary),
          bonusAllowance: nullableNumberToCanonical(prev.personnelCost.bonusAllowance),
          insuranceWelfare: nullableNumberToCanonical(prev.personnelCost.insuranceWelfare),
          trainingRecruiting: nullableNumberToCanonical(prev.personnelCost.trainingRecruiting),
          costNotes: prev.personnelCost.notes ?? "",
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

  const clearFields = (fields: (keyof HrFormValues)[]) => {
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
        {/* Dải KPI tính live */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiTile
            label={t("hr.kpi.totalCost")}
            value={live.totalCost === null ? "—" : formatVndCurrency(live.totalCost)}
            icon={<Banknote />}
            iconTone="primary"
          />
          <KpiTile
            label={t("hr.kpi.costPerHead")}
            value={live.costPerHead === null ? "—" : formatVndCurrency(live.costPerHead)}
            hint={live.costPerHead === null ? t("hr.noHeadcountHint") : undefined}
            icon={<Users />}
            iconTone="info"
          />
          <KpiTile
            label={t("hr.kpi.plannedHires")}
            value={
              live.plannedHires === null
                ? "—"
                : `${formatNumber(live.plannedHires)} ${t("hr.units.people")}`
            }
            icon={<UserPlus />}
            iconTone="success"
          />
          <KpiTile
            label={t("hr.kpi.enps")}
            value={live.enps === null ? "—" : `${formatNumber(live.enps)} ${t("hr.units.points")}`}
            icon={<HeartHandshake />}
            iconTone={live.enps !== null && live.enps < 0 ? "danger" : "warning"}
          />
        </div>

        {/* Thẻ 1 (Chỉ số) + Thẻ 2 (Kế hoạch tuyển) */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <SectionCard
            titleIcon={GraduationCap}
            title={t("hr.metricsCard")}
            headerRight={
              canWrite && (
                <ClearCardButton
                  title={t("hr.metricsCard")}
                  onClear={() =>
                    clearFields(["trainingHours", "mandatoryTrainingPercent", "enps", "headcount"])
                  }
                />
              )
            }
          >
            <div className="@container">
              <div className="grid grid-cols-1 gap-4 @min-[28rem]:grid-cols-2">
                <DataEntryNumericField<HrFormValues>
                  name="trainingHours"
                  label={t("hr.fields.trainingHours")}
                  mode="number"
                  unit={t("hr.units.hours")}
                  maxFractionDigits={1}
                  placeholder={t("hr.placeholders.trainingHours")}
                  previousValue={prev?.metrics.trainingHours ?? null}
                />
                <DataEntryNumericField<HrFormValues>
                  name="mandatoryTrainingPercent"
                  label={t("hr.fields.mandatoryTrainingPercent")}
                  mode="number"
                  unit={t("hr.units.percent")}
                  maxFractionDigits={1}
                  maxIntegerDigits={3}
                  placeholder={t("hr.placeholders.mandatoryTrainingPercent")}
                  previousValue={prev?.metrics.mandatoryTrainingPercent ?? null}
                />
                <DataEntryNumericField<HrFormValues>
                  name="enps"
                  label={t("hr.fields.enps")}
                  mode="number"
                  unit={t("hr.units.points")}
                  allowNegative
                  maxFractionDigits={0}
                  maxIntegerDigits={3}
                  placeholder={t("hr.placeholders.enps")}
                  previousValue={prev?.metrics.enps ?? null}
                />
                <DataEntryNumericField<HrFormValues>
                  name="headcount"
                  label={t("hr.fields.headcount")}
                  mode="number"
                  unit={t("hr.units.people")}
                  maxFractionDigits={0}
                  maxIntegerDigits={5}
                  placeholder={t("hr.placeholders.headcount")}
                  previousValue={prev?.metrics.headcount ?? null}
                />
              </div>
            </div>
          </SectionCard>

          <SectionCard
            titleIcon={UserCheck}
            title={t("hr.hiringCard")}
            headerRight={
              canWrite && (
                <ClearCardButton
                  title={t("hr.hiringCard")}
                  onClear={() => clearFields(["plannedHires", "hiringNotes"])}
                />
              )
            }
          >
            <div className="space-y-4">
              <DataEntryNumericField<HrFormValues>
                name="plannedHires"
                label={t("hr.fields.plannedHires")}
                mode="number"
                unit={t("hr.units.people")}
                maxFractionDigits={0}
                maxIntegerDigits={4}
                placeholder={t("hr.placeholders.plannedHires")}
                previousValue={prev?.hiringPlan.plannedHires ?? null}
              />
              <TextareaField<HrFormValues>
                name="hiringNotes"
                label={t("hr.fields.hiringNotes")}
                rows={3}
                placeholder={t("hr.placeholders.hiringNotes")}
              />
            </div>
          </SectionCard>
        </div>

        {/* Biến động và cơ cấu nhân sự: nguồn của màn Nhân sự 1.2 */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <SectionCard titleIcon={Users} title={t("hr.flowCard")}>
            <div className="@container">
              <div className="grid grid-cols-1 gap-4 @min-[28rem]:grid-cols-2">
                <DataEntryNumericField<HrFormValues>
                  name="hires"
                  label={t("hr.fields.hires")}
                  mode="number"
                  unit={t("hr.units.people")}
                  maxFractionDigits={0}
                  maxIntegerDigits={5}
                  previousValue={prev?.metrics.workforce.hires ?? null}
                />
                <DataEntryNumericField<HrFormValues>
                  name="leavers"
                  label={t("hr.fields.leavers")}
                  mode="number"
                  unit={t("hr.units.people")}
                  maxFractionDigits={0}
                  maxIntegerDigits={5}
                  previousValue={prev?.metrics.workforce.leavers ?? null}
                />
              </div>
            </div>
          </SectionCard>
          <SectionCard titleIcon={Users} title={t("hr.tenureCard")}>
            <div className="@container">
              <div className="grid grid-cols-1 gap-4 @min-[28rem]:grid-cols-2">
                <DataEntryNumericField<HrFormValues>
                  name="tenureUnder1"
                  label={t("hr.fields.tenureUnder1")}
                  mode="number"
                  unit={t("hr.units.people")}
                  maxFractionDigits={0}
                  maxIntegerDigits={5}
                  previousValue={prev?.metrics.workforce.tenureUnder1 ?? null}
                />
                <DataEntryNumericField<HrFormValues>
                  name="tenureFrom1To2"
                  label={t("hr.fields.tenureFrom1To2")}
                  mode="number"
                  unit={t("hr.units.people")}
                  maxFractionDigits={0}
                  maxIntegerDigits={5}
                  previousValue={prev?.metrics.workforce.tenureFrom1To2 ?? null}
                />
                <DataEntryNumericField<HrFormValues>
                  name="tenureOver2"
                  label={t("hr.fields.tenureOver2")}
                  mode="number"
                  unit={t("hr.units.people")}
                  maxFractionDigits={0}
                  maxIntegerDigits={5}
                  previousValue={prev?.metrics.workforce.tenureOver2 ?? null}
                />
              </div>
            </div>
          </SectionCard>
          <SectionCard titleIcon={Users} title={t("hr.departmentCard")}>
            <div className="@container">
              <div className="grid grid-cols-1 gap-4 @min-[28rem]:grid-cols-2">
                <DataEntryNumericField<HrFormValues>
                  name="deptKD"
                  label={t("hr.fields.deptKD")}
                  mode="number"
                  unit={t("hr.units.people")}
                  maxFractionDigits={0}
                  maxIntegerDigits={5}
                  previousValue={prev?.metrics.workforce.deptKD ?? null}
                />
                <DataEntryNumericField<HrFormValues>
                  name="deptSP"
                  label={t("hr.fields.deptSP")}
                  mode="number"
                  unit={t("hr.units.people")}
                  maxFractionDigits={0}
                  maxIntegerDigits={5}
                  previousValue={prev?.metrics.workforce.deptSP ?? null}
                />
                <DataEntryNumericField<HrFormValues>
                  name="deptCN"
                  label={t("hr.fields.deptCN")}
                  mode="number"
                  unit={t("hr.units.people")}
                  maxFractionDigits={0}
                  maxIntegerDigits={5}
                  previousValue={prev?.metrics.workforce.deptCN ?? null}
                />
                <DataEntryNumericField<HrFormValues>
                  name="deptTK"
                  label={t("hr.fields.deptTK")}
                  mode="number"
                  unit={t("hr.units.people")}
                  maxFractionDigits={0}
                  maxIntegerDigits={5}
                  previousValue={prev?.metrics.workforce.deptTK ?? null}
                />
                <DataEntryNumericField<HrFormValues>
                  name="deptVH"
                  label={t("hr.fields.deptVH")}
                  mode="number"
                  unit={t("hr.units.people")}
                  maxFractionDigits={0}
                  maxIntegerDigits={5}
                  previousValue={prev?.metrics.workforce.deptVH ?? null}
                />
                <DataEntryNumericField<HrFormValues>
                  name="deptTC"
                  label={t("hr.fields.deptTC")}
                  mode="number"
                  unit={t("hr.units.people")}
                  maxFractionDigits={0}
                  maxIntegerDigits={5}
                  previousValue={prev?.metrics.workforce.deptTC ?? null}
                />
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Thẻ 3: Chi phí nhân sự */}
        <SectionCard
          titleIcon={Banknote}
          title={t("hr.costCard")}
          headerRight={
            canWrite && (
              <ClearCardButton
                title={t("hr.costCard")}
                onClear={() =>
                  clearFields([
                    "baseSalary",
                    "bonusAllowance",
                    "insuranceWelfare",
                    "trainingRecruiting",
                    "costNotes",
                  ])
                }
              />
            )
          }
        >
          <div className="@container space-y-4">
            <div className="grid grid-cols-1 gap-4 @min-[36rem]:grid-cols-2 @min-[62rem]:grid-cols-4">
              <DataEntryNumericField<HrFormValues>
                name="baseSalary"
                label={t("hr.fields.baseSalary")}
                previousValue={prev?.personnelCost.baseSalary ?? null}
              />
              <DataEntryNumericField<HrFormValues>
                name="bonusAllowance"
                label={t("hr.fields.bonusAllowance")}
                previousValue={prev?.personnelCost.bonusAllowance ?? null}
              />
              <DataEntryNumericField<HrFormValues>
                name="insuranceWelfare"
                label={t("hr.fields.insuranceWelfare")}
                previousValue={prev?.personnelCost.insuranceWelfare ?? null}
              />
              <DataEntryNumericField<HrFormValues>
                name="trainingRecruiting"
                label={t("hr.fields.trainingRecruiting")}
                previousValue={prev?.personnelCost.trainingRecruiting ?? null}
              />
            </div>

            {live.totalCost !== null && live.totalCost > 0 && (
              <div className="border-border/80 grid grid-cols-2 gap-3 border-t pt-3 text-xs sm:grid-cols-4">
                <div>
                  <span className="text-muted-foreground">{t("hr.fields.baseSalary")}: </span>
                  <span className="text-foreground font-semibold tabular-nums">
                    {live.shares.baseSalary}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">{t("hr.fields.bonusAllowance")}: </span>
                  <span className="text-foreground font-semibold tabular-nums">
                    {live.shares.bonusAllowance}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">{t("hr.fields.insuranceWelfare")}: </span>
                  <span className="text-foreground font-semibold tabular-nums">
                    {live.shares.insuranceWelfare}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">
                    {t("hr.fields.trainingRecruiting")}:{" "}
                  </span>
                  <span className="text-foreground font-semibold tabular-nums">
                    {live.shares.trainingRecruiting}
                  </span>
                </div>
              </div>
            )}

            <TextareaField<HrFormValues>
              name="costNotes"
              label={t("hr.fields.costNotes")}
              rows={2}
              placeholder={t("hr.placeholders.costNotes")}
            />
          </div>
        </SectionCard>

        <AuditStampBar
          audit={record}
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
