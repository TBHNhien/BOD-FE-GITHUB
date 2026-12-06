"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CircleDollarSign, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import {
  AppButton,
  DatePickerField,
  FormDrawer,
  MoneyField,
  Skeleton,
  TextareaField,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { todayInBusinessZone } from "@/shared/utils/date.utils";
import { PROJECT_PHASE_STATUS } from "../constants/project.constants";
import { projectKeys, projectQueries } from "../queries/project.queries";
import {
  cancelledPhaseFinanceSchema,
  PHASE_FINANCE_FORM_DEFAULTS,
  PHASE_FINANCE_FORM_FIELD_MAP,
  phaseFinanceSchema,
  toPhaseExpectedPaymentWrite,
  toPhaseFinanceFormValues,
  toPhaseFinanceWrite,
  type CancelledPhaseFinanceFormValues,
  type PhaseFinanceFormValues,
} from "../schemas/project.schema";
import { updatePhaseFinance, updateProjectPhase } from "../services/project.service";
import type { ProjectPhase } from "../types/project.type";
import { buildPhaseFinanceAutofillValues } from "../utils/project-dossier.autofill";
import { EM_DASH } from "../utils/project.metrics";
import {
  apiMoneyToInput,
  DEFAULT_CURRENCY,
  formatProjectMoney,
  inputMoneyToApi,
} from "../utils/project.money";

const FORM_ID = "project-phase-finance-form";

export const ProjectPhaseFinanceDrawer = ({
  open,
  onOpenChange,
  projectId,
  projectRevision,
  phase,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  projectRevision: number;
  phase: ProjectPhase | null;
}) => {
  const t = useTranslations("projects.phaseFinance");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const phaseId = phase ? String(phase.id) : "";
  const isCancelledAdjust =
    phase?.status === PROJECT_PHASE_STATUS.CANCELLED && phase.latestFinance !== null;

  const latest = useQuery({
    ...projectQueries.phaseFinanceLatest(projectId, phaseId),
    enabled: open && Boolean(phase) && !isCancelledAdjust,
  });

  const fullForm = useForm<PhaseFinanceFormValues>({
    resolver: zodResolver(phaseFinanceSchema),
    defaultValues: PHASE_FINANCE_FORM_DEFAULTS,
  });

  const cancelledForm = useForm<CancelledPhaseFinanceFormValues>({
    resolver: zodResolver(cancelledPhaseFinanceSchema),
    defaultValues: { allocatedValue: "", notes: "" },
  });

  useEffect(() => {
    if (!open || !phase) return;
    if (isCancelledAdjust) {
      cancelledForm.reset({
        allocatedValue: apiMoneyToInput(phase.latestFinance?.allocatedValue),
        notes: "",
      });
      return;
    }
    if (latest.isSuccess) {
      fullForm.reset(toPhaseFinanceFormValues(latest.data ?? phase.latestFinance));
    } else if (phase.latestFinance) {
      fullForm.reset(toPhaseFinanceFormValues(phase.latestFinance));
    } else {
      fullForm.reset(toPhaseFinanceFormValues(null));
    }
  }, [cancelledForm, fullForm, isCancelledAdjust, latest.data, latest.isSuccess, open, phase]);

  const fullAction = useFormAction({
    form: fullForm,
    action: async (values) => {
      const finance = await updatePhaseFinance(
        projectId,
        phaseId,
        toPhaseFinanceWrite(values, projectRevision),
      );
      if (!finance.result || finance.data == null) return finance;
      const phase = await updateProjectPhase(
        projectId,
        phaseId,
        toPhaseExpectedPaymentWrite(values, finance.data.projectRevision),
      );
      if (!phase.result) {
        return { ...finance, result: false, message: phase.message, statusCode: phase.statusCode };
      }
      return finance;
    },
    fieldMapping: PHASE_FINANCE_FORM_FIELD_MAP,
    successMessage: t("saved"),
    onSuccess: async () => {
      onOpenChange(false);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: projectKeys.phases(projectId) }),
        queryClient.invalidateQueries({
          queryKey: projectKeys.phaseFinanceLatest(projectId, phaseId),
        }),
        queryClient.invalidateQueries({
          queryKey: projectKeys.phaseFinances(projectId, phaseId),
        }),
        queryClient.invalidateQueries({ queryKey: projectKeys.finances(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.financeLatest(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true }),
        queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
      ]);
    },
  });

  const cancelledAction = useFormAction({
    form: cancelledForm,
    action: (values) =>
      updateProjectPhase(projectId, phaseId, {
        expectedProjectRevision: projectRevision,
        allocatedValue: values.allocatedValue.trim()
          ? Number(inputMoneyToApi(values.allocatedValue))
          : null,
        notes: values.notes.trim() || null,
      }),
    successMessage: t("saved"),
    onSuccess: async () => {
      onOpenChange(false);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: projectKeys.phases(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.finances(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.financeLatest(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true }),
      ]);
    },
  });

  const currency = phase?.latestFinance?.currency ?? DEFAULT_CURRENCY;
  const isPending = fullAction.isPending || cancelledAction.isPending;
  const readOnlyFinance = latest.data ?? phase?.latestFinance ?? null;

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isCancelledAdjust ? t("adjustTitle") : t("title")}
      description={phase ? `${phase.code} · ${phase.name}` : undefined}
      icon={<CircleDollarSign className="size-4" />}
      footer={
        <>
          {!isCancelledAdjust && (
            <AppButton
              type="button"
              variant="outline"
              size="lg"
              className="mr-auto"
              leftIcon={<Zap className="text-warning size-4" />}
              onClick={() => fullForm.reset(buildPhaseFinanceAutofillValues())}
            >
              {tCommon("autofill")}
            </AppButton>
          )}
          <AppButton type="button" variant="outline" size="lg" onClick={() => onOpenChange(false)}>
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
      }
    >
      {isCancelledAdjust ? (
        <FormProvider {...cancelledForm}>
          <form
            id={FORM_ID}
            className="space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              cancelledAction.submitForm();
            }}
          >
            <p className="text-muted-foreground text-xs">{t("adjustHint")}</p>
            <MoneyField<CancelledPhaseFinanceFormValues>
              name="allocatedValue"
              label={t("fields.allocatedValue")}
              currency={currency}
              required
            />
            <TextareaField<CancelledPhaseFinanceFormValues>
              name="notes"
              label={t("fields.notes")}
              rows={3}
              required
            />
          </form>
        </FormProvider>
      ) : (
        <FormProvider {...fullForm}>
          <form
            id={FORM_ID}
            className="space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              fullAction.submitForm();
            }}
          >
            {latest.isPending && <Skeleton className="h-24 w-full rounded-xl" />}
            <p className="text-muted-foreground text-xs">{t("hint")}</p>
            <DatePickerField<PhaseFinanceFormValues>
              name="reportDate"
              label={t("fields.reportDate")}
              required
              maxDate={todayInBusinessZone()}
            />
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <dt className="text-muted-foreground text-xs font-medium">
                  {t("fields.allocatedValue")}
                </dt>
                <dd className="text-foreground text-sm font-semibold tabular-nums">
                  {formatProjectMoney(readOnlyFinance?.allocatedValue ?? null, currency) ?? EM_DASH}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-muted-foreground text-xs font-medium">
                  {t("fields.acceptedAmountCumulative")}
                </dt>
                <dd className="text-foreground text-sm font-semibold tabular-nums">
                  {formatProjectMoney(
                    readOnlyFinance?.acceptedAmountCumulative ?? null,
                    currency,
                  ) ?? EM_DASH}
                </dd>
              </div>
            </dl>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <MoneyField<PhaseFinanceFormValues>
                name="budgetCost"
                label={t("fields.budgetCost")}
                currency={currency}
              />
              <MoneyField<PhaseFinanceFormValues>
                name="actualCostCumulative"
                label={t("fields.actualCostCumulative")}
                currency={currency}
              />
              <MoneyField<PhaseFinanceFormValues>
                name="estimatedRemainingCost"
                label={t("fields.estimatedRemainingCost")}
                currency={currency}
              />
              <MoneyField<PhaseFinanceFormValues>
                name="recognizedRevenueCumulative"
                label={t("fields.recognizedRevenueCumulative")}
                currency={currency}
              />
              <MoneyField<PhaseFinanceFormValues>
                name="receivedAmountCumulative"
                label={t("fields.receivedAmountCumulative")}
                currency={currency}
              />
              <MoneyField<PhaseFinanceFormValues>
                name="paidCostCumulative"
                label={t("fields.paidCostCumulative")}
                currency={currency}
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <DatePickerField<PhaseFinanceFormValues>
                name="expectedPaymentDate"
                label={t("fields.expectedPaymentDate")}
              />
              <MoneyField<PhaseFinanceFormValues>
                name="expectedPaymentAmount"
                label={t("fields.expectedPaymentAmount")}
                currency={currency}
              />
            </div>
            <TextareaField<PhaseFinanceFormValues>
              name="notes"
              label={t("fields.notes")}
              rows={3}
            />
          </form>
        </FormProvider>
      )}
    </FormDrawer>
  );
};
