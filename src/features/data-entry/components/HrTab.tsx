"use client";

import { useCallback, useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Award, Banknote, Network, TriangleAlert, Users } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import {
  orgChartQueries,
  orgDepartmentNodes,
  refreshOrgChart,
  resolveOrgNodeLabel,
} from "@/features/org-chart";
import { usePermissions } from "@/shared/auth/use-permissions";
import { ErrorState, FieldLabel, SectionCard, useConfirm } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatNumber } from "@/shared/utils/format.utils";
import { HrTabSkeleton } from "./skeletons/DataEntrySkeleton";
import { dataEntryQueries, refreshHrMonth } from "../queries/data-entry.queries";
import {
  EMPTY_HR_FORM,
  hrFormSchema,
  toHrDepartmentField,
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
  previewHeadcount,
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

const FLOW_KEYS = ["existingHeadcount", "hires", "leavers"] as const;
const TENURE_KEYS = [
  "tenureUnder3Months",
  "tenure3To6Months",
  "tenure6To12Months",
  "tenureOver1Year",
] as const;
const LEVEL_KEYS = [
  "levelExecutive",
  "levelManager",
  "levelStaff",
  "levelContractor",
  "levelIntern",
] as const;
const COST_KEYS = [
  "baseSalary",
  "bonusAllowance",
  "insuranceWelfare",
  "trainingRecruiting",
] as const;

type HrScalarField = Exclude<keyof HrFormValues, "departments">;
type HrDepartmentPath = `departments.${string}`;

interface HeadcountMismatchNoteProps {
  group: "level" | "tenure" | "department";
  total: number | null;
  headcount: number | null;
}

/** Nhắc số người thiếu / dư so với tổng quân số; chỉ hiện khi đã nhập cả hai phía, không chặn lưu. */
const HeadcountMismatchNote = ({ group, total, headcount }: HeadcountMismatchNoteProps) => {
  const t = useTranslations("dataEntry");
  if (total === null || headcount === null || total === headcount) return null;

  return (
    <p role="status" className="text-warning flex items-start gap-2 text-xs">
      <TriangleAlert aria-hidden className="mt-0.5 size-3.5 shrink-0" />
      {t("hr.headcountMismatch", {
        group,
        direction: total < headcount ? "missing" : "extra",
        diff: formatNumber(Math.abs(headcount - total)),
        total: formatNumber(total),
        headcount: formatNumber(headcount),
      })}
    </p>
  );
};

export const HrTab = ({ month, canWrite, onRegisterController }: HrTabProps) => {
  const t = useTranslations("dataEntry");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const { can } = usePermissions();
  const queryClient = useQueryClient();
  const { confirmDestructive } = useConfirm();

  const query = useQuery(dataEntryQueries.hr(month));
  const record = query.data;
  const prev = record?.previousMonth ?? null;
  const prevMonthLabel = formatShortMonthLabel(shiftYearMonth(month, -1));

  // Ô nhập quân số từng phòng = các phòng trên Sơ đồ tổ chức (cùng danh sách với biểu đồ Phòng ban ở 1.2 Nhân sự).
  const orgTreeQuery = useQuery({
    ...orgChartQueries.tree({ includeInactive: false }),
    enabled: can("OrgUnit.Read"),
  });
  const departmentFields = useMemo(
    () =>
      orgDepartmentNodes(orgTreeQuery.data ?? []).map((node) => ({
        key: toHrDepartmentField(node.id),
        path: `departments.${toHrDepartmentField(node.id)}` as HrDepartmentPath,
        label: resolveOrgNodeLabel(node, locale),
      })),
    [locale, orgTreeQuery.data],
  );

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
      // BE tự đồng bộ `dept:{id}` của tháng mới nhất sang quân số trên Sơ đồ tổ chức.
      void refreshOrgChart(queryClient);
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
    const headcount = previewHeadcount(num(watched.existingHeadcount), num(watched.hires));
    const levelTotal = sumNullable(LEVEL_KEYS.map((key) => num(watched[key])));
    const departmentTotal = sumNullable(
      departmentFields.map(({ key }) => num(watched.departments?.[key])),
    );
    const tenureTotal = sumNullable(TENURE_KEYS.map((key) => num(watched[key])));
    return { headcount, levelTotal, tenureTotal, departmentTotal };
  }, [departmentFields, watched]);

  const prevValues = useMemo(() => {
    if (!prev) return null;
    const { departments, ...scalars } = toHrFormValues(prev);
    const flat: Partial<Record<HrScalarField | HrDepartmentPath, string>> = { ...scalars };
    for (const [field, value] of Object.entries(departments)) {
      flat[`departments.${field}`] = value;
    }
    return flat;
  }, [prev]);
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

  if (query.isLoading) return <HrTabSkeleton />;
  if (query.error || !record) {
    return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  }

  const clearFields = (fields: readonly (HrScalarField | HrDepartmentPath)[]) => {
    for (const key of fields) {
      form.setValue(key, "", { shouldDirty: true });
    }
  };

  // Intern mặc định thuộc mốc Dưới 3T; ô Dưới 3T đã sửa khác số Intern thì giữ số người dùng nhập.
  const syncInternToTenure = (next: string, previous: string) => {
    const current = form.getValues("tenureUnder3Months");
    if (current !== "" && current !== previous) return;
    form.setValue("tenureUnder3Months", next, { shouldDirty: true, shouldValidate: true });
  };

  const peopleField = (key: HrScalarField) => (
    <DataEntryNumericField<HrFormValues>
      key={key}
      name={key}
      label={t(`hr.fields.${key}`)}
      tooltip={t(`hr.tooltips.${key}`)}
      mode="number"
      unit={t("hr.units.people")}
      maxFractionDigits={0}
      maxIntegerDigits={7}
      onUserChange={key === "levelIntern" ? syncInternToTenure : undefined}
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
                <div className="space-y-1.5">
                  <div className="flex min-h-5 items-center">
                    <FieldLabel
                      htmlFor="hr-total-headcount"
                      label={t("hr.fields.headcount")}
                      tooltip={t("hr.tooltips.headcount")}
                    />
                  </div>
                  <output
                    id="hr-total-headcount"
                    className="border-border bg-muted/40 text-foreground flex h-9 items-center justify-end gap-2 rounded-xl border px-3 text-sm font-semibold tabular-nums"
                  >
                    {live.headcount === null ? "—" : formatNumber(live.headcount)}
                    <span className="text-muted-foreground text-xs font-medium">
                      {t("hr.units.people")}
                    </span>
                  </output>
                </div>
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
              <HeadcountMismatchNote
                group="level"
                total={live.levelTotal}
                headcount={live.headcount}
              />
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
            <div className="@container space-y-3">
              <div className="grid grid-cols-1 gap-4 @min-[28rem]:grid-cols-2">
                {TENURE_KEYS.map(peopleField)}
              </div>
              <HeadcountMismatchNote
                group="tenure"
                total={live.tenureTotal}
                headcount={live.headcount}
              />
            </div>
          </SectionCard>
        </div>

        {departmentFields.length > 0 && (
          <SectionCard
            titleIcon={Network}
            title={t("hr.departmentCard")}
            headerRight={
              canWrite && (
                <ClearCardButton
                  title={t("hr.departmentCard")}
                  onClear={() => clearFields(departmentFields.map((field) => field.path))}
                />
              )
            }
          >
            <div className="@container space-y-3">
              <div className="grid grid-cols-1 gap-4 @min-[28rem]:grid-cols-2 @min-[48rem]:grid-cols-3 @min-[68rem]:grid-cols-4">
                {departmentFields.map((field) => (
                  <DataEntryNumericField<HrFormValues>
                    key={field.path}
                    name={field.path}
                    label={field.label}
                    tooltip={t("hr.tooltips.department")}
                    mode="number"
                    unit={t("hr.units.people")}
                    maxFractionDigits={0}
                    maxIntegerDigits={7}
                  />
                ))}
              </div>
              <HeadcountMismatchNote
                group="department"
                total={live.departmentTotal}
                headcount={live.headcount}
              />
            </div>
          </SectionCard>
        )}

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
                  tooltip={t(`hr.tooltips.${key}`)}
                />
              ))}
            </div>
          </div>
        </SectionCard>

        <AuditStampBar
          canWrite={canWrite}
          onAutofill={() => {
            const { departments, ...scalars } = buildHrAutofill(
              orgDepartmentNodes(orgTreeQuery.data ?? []).map((node) => node.id),
            );
            for (const [key, val] of Object.entries(scalars) as [HrScalarField, string][]) {
              form.setValue(key, val, { shouldDirty: true });
            }
            form.setValue("departments", departments, { shouldDirty: true });
          }}
        />
      </form>
    </FormProvider>
  );
};
