"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Layers, Plus, Save, Trash2, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useFieldArray, useForm, useWatch } from "react-hook-form";
import { ENV } from "@/shared/config/env";
import {
  AppButton,
  DatePickerField,
  FormDrawer,
  InputField,
  MoneyField,
  MonthPickerField,
  SelectField,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { PROJECT_PHASE_STATUS_LIST } from "../constants/project.constants";
import { projectKeys } from "../queries/project.queries";
import {
  PHASE_FORM_DEFAULTS,
  PHASE_FORM_FIELD_MAP,
  phaseSchema,
  toPhaseFormValues,
  toPhaseWrite,
  type PhaseFormValues,
} from "../schemas/project.schema";
import {
  checkPhaseContractValue,
  createProjectPhase,
  updateProjectPhase,
} from "../services/project.service";
import type { PhaseContractValueCheck, ProjectDetail, ProjectPhase } from "../types/project.type";
import { buildPhaseAutofillValues } from "../utils/project-dossier.autofill";
import { checkMoneyInput, formatProjectMoney, inputMoneyToApi } from "../utils/project.money";

const FORM_ID = "project-phase-form";

const moneyOrNull = (input: string): number | null => {
  const parsed = inputMoneyToApi(input);
  return parsed === null ? null : Number(parsed);
};

export const ProjectPhaseFormDrawer = ({
  open,
  onOpenChange,
  project,
  phase,
  canUpdate,
  canFinanceUpdate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: ProjectDetail;
  phase: ProjectPhase | null;
  canUpdate: boolean;
  canFinanceUpdate: boolean;
}) => {
  const t = useTranslations("projects.phases");
  const tStatus = useTranslations("projects.phaseStatus");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const projectId = String(project.id);
  const isEdit = phase !== null;
  const currency = project.contract?.currency || "VND";
  const baselineMonths = useRef("[]");
  const [contractCheck, setContractCheck] = useState<{
    input: string;
    phaseId: number | null;
    data: PhaseContractValueCheck;
  } | null>(null);

  const form = useForm<PhaseFormValues>({
    resolver: zodResolver(phaseSchema),
    disabled: !canUpdate,
    defaultValues: PHASE_FORM_DEFAULTS,
  });
  const months = useFieldArray({ control: form.control, name: "monthlyCash" });
  const [watchedContract, revenue, actualCost, actualStartDate, actualEndDate] = useWatch({
    control: form.control,
    name: ["contractValue", "revenue", "actualCost", "actualStartDate", "actualEndDate"],
  });
  const contractValue = watchedContract ?? "";
  const startMonth = (actualStartDate ?? "").slice(0, 7);
  const endMonth = (actualEndDate ?? "").slice(0, 7);
  const monthBounded = startMonth.length === 7 && endMonth.length === 7 && startMonth <= endMonth;

  useEffect(() => {
    if (!open) return;
    const next = phase ? toPhaseFormValues(phase) : PHASE_FORM_DEFAULTS;
    form.reset(next);
    baselineMonths.current = JSON.stringify(next.monthlyCash);
  }, [form, open, phase]);

  useEffect(() => {
    if (!open || !canFinanceUpdate) return;
    if (contractValue.trim() && checkMoneyInput(contractValue, false)) return;
    const handle = window.setTimeout(() => {
      void checkPhaseContractValue(projectId, {
        ...(phase ? { phaseId: phase.id } : {}),
        contractValue: moneyOrNull(contractValue),
      }).then((res) => {
        if (res.result && res.data) {
          setContractCheck({
            input: contractValue,
            phaseId: phase?.id ?? null,
            data: res.data,
          });
        }
      });
    }, 400);
    return () => window.clearTimeout(handle);
  }, [canFinanceUpdate, contractValue, open, phase, projectId]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => {
      const revision = project.projectRevision ?? 0;
      const payload = toPhaseWrite(values, revision, {
        includeMoney: canFinanceUpdate,
        includeMonthlyCash: JSON.stringify(values.monthlyCash) !== baselineMonths.current,
      });
      return isEdit
        ? updateProjectPhase(projectId, phase.id, payload)
        : createProjectPhase(projectId, payload);
    },
    fieldMapping: PHASE_FORM_FIELD_MAP,
    successMessage: isEdit ? t("updatedSuccess") : t("createdSuccess"),
    onSuccess: async () => {
      onOpenChange(false);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: projectKeys.phases(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true }),
        queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
      ]);
    },
  });

  const visibleContractCheck =
    contractCheck &&
    contractCheck.input === contractValue &&
    contractCheck.phaseId === (phase?.id ?? null)
      ? contractCheck.data
      : null;
  const revenueAmount = moneyOrNull(revenue ?? "");
  const costAmount = moneyOrNull(actualCost ?? "");
  const profit = revenueAmount !== null && costAmount !== null ? revenueAmount - costAmount : null;
  const statusOptions = PROJECT_PHASE_STATUS_LIST.map((code) => ({
    value: code,
    label: tStatus(code),
  }));

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("editTitle") : t("createTitle")}
      icon={<Layers className="size-4" />}
      footer={
        canUpdate ? (
          <>
            {ENV.IS_LOCAL && !isEdit && (
              <AppButton
                type="button"
                variant="outline"
                size="lg"
                className="mr-auto"
                leftIcon={<Zap className="text-warning size-4" />}
                onClick={() => form.reset(buildPhaseAutofillValues())}
              >
                {tCommon("autofill")}
              </AppButton>
            )}
            <AppButton
              type="button"
              variant="outline"
              size="lg"
              onClick={() => onOpenChange(false)}
            >
              {tCommon("cancel")}
            </AppButton>
            <AppButton
              type="submit"
              form={FORM_ID}
              size="lg"
              loading={isPending}
              leftIcon={<Save className="size-4" />}
            >
              {t("save")}
            </AppButton>
          </>
        ) : undefined
      }
    >
      <FormProvider {...form}>
        <form
          id={FORM_ID}
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            if (canUpdate) submitForm();
          }}
        >
          <section className="space-y-4">
            <h3 className="text-foreground text-sm font-semibold">{t("groups.basic")}</h3>
            {isEdit && phase?.code ? (
              <p className="text-muted-foreground font-mono text-xs font-semibold">{phase.code}</p>
            ) : null}
            <InputField<PhaseFormValues> name="name" label={t("fields.name")} required />
            <SelectField<PhaseFormValues>
              name="status"
              label={t("fields.status")}
              options={statusOptions}
              disabled={!canUpdate}
              required
            />
          </section>

          {canFinanceUpdate && (
            <section className="space-y-4">
              <h3 className="text-foreground text-sm font-semibold">{t("groups.value")}</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <MoneyField<PhaseFormValues>
                  name="contractValue"
                  label={t("fields.contractValue")}
                  currency={currency}
                />
                <MoneyField<PhaseFormValues>
                  name="revenue"
                  label={t("fields.revenue")}
                  currency={currency}
                />
                <MoneyField<PhaseFormValues>
                  name="actualCost"
                  label={t("fields.actualCost")}
                  currency={currency}
                />
                <div className="space-y-1.5">
                  <p className="text-foreground text-sm font-medium">{t("fields.profit")}</p>
                  <p className="text-foreground text-sm font-bold tabular-nums">
                    {formatProjectMoney(profit, currency) ?? t("noData")}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="text-foreground text-sm font-medium">{t("fields.receivable")}</p>
                  <p className="text-foreground text-sm font-bold tabular-nums">
                    {formatProjectMoney(phase?.phaseReceivableAmount ?? null, currency) ?? "—"}
                  </p>
                </div>
              </div>
              {visibleContractCheck && visibleContractCheck.warnings.length > 0 && (
                <div className="border-warning/50 bg-warning-soft/70 space-y-1 rounded-xl border p-3">
                  {visibleContractCheck.warnings.map((warning) => (
                    <p key={warning.code} className="text-foreground text-xs font-medium">
                      {warning.message}
                    </p>
                  ))}
                </div>
              )}
            </section>
          )}

          <section className="space-y-4">
            <h3 className="text-foreground text-sm font-semibold">{t("groups.dates")}</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <DatePickerField<PhaseFormValues>
                name="actualStartDate"
                label={t("fields.actualStartDate")}
              />
              <DatePickerField<PhaseFormValues>
                name="actualEndDate"
                label={t("fields.actualEndDate")}
              />
              <DatePickerField<PhaseFormValues>
                name="acceptedDate"
                label={t("fields.acceptedDate")}
              />
            </div>
          </section>

          {canFinanceUpdate && (
            <section className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-foreground text-sm font-semibold">{t("groups.cash")}</h3>
                {canUpdate && (
                  <AppButton
                    type="button"
                    variant="outline"
                    size="sm"
                    leftIcon={<Plus className="size-3.5" />}
                    onClick={() =>
                      months.append({
                        month: monthBounded ? startMonth : "",
                        receivedAmount: "",
                        paidAmount: "",
                      })
                    }
                  >
                    {t("addMonth")}
                  </AppButton>
                )}
              </div>
              {months.fields.length === 0 ? (
                <p className="text-muted-foreground text-xs">{t("emptyCash")}</p>
              ) : (
                <ul className="space-y-4">
                  {months.fields.map((field, index) => (
                    <li key={field.id} className="bg-muted/40 space-y-3 rounded-xl p-4">
                      <div className="flex items-start gap-3">
                        <div className="min-w-0 flex-1">
                          <MonthPickerField<PhaseFormValues>
                            name={`monthlyCash.${index}.month`}
                            label={t("fields.month")}
                            minMonth={monthBounded ? startMonth : undefined}
                            maxMonth={monthBounded ? endMonth : undefined}
                            required
                          />
                        </div>
                        {canUpdate && (
                          <AppButton
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="mt-7"
                            aria-label={t("removeMonth")}
                            onClick={() => months.remove(index)}
                          >
                            <Trash2 className="size-4" />
                          </AppButton>
                        )}
                      </div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <MoneyField<PhaseFormValues>
                          name={`monthlyCash.${index}.receivedAmount`}
                          label={t("fields.receivedAmount")}
                          currency={currency}
                        />
                        <MoneyField<PhaseFormValues>
                          name={`monthlyCash.${index}.paidAmount`}
                          label={t("fields.paidAmount")}
                          currency={currency}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
