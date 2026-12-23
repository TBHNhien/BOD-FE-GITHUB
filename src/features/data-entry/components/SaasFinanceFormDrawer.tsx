"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useId } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { crmKeys } from "@/features/crm";
import { saasKeys } from "@/features/saas";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  AppButton,
  DatePickerField,
  ErrorState,
  FormDrawer,
  MoneyField,
  InputField,
  TextareaField,
  SelectField,
  type SelectOption,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatDisplayDate, todayInBusinessZone } from "@/shared/utils/date.utils";
import { formatVndCompact } from "@/shared/utils/format.utils";
import {
  makeSaasFinanceSchema,
  SAAS_BILLING_CYCLES,
  type SaasFinanceValues,
} from "../schemas/saas-finance.schema";
import {
  createSaasContract,
  createSaasReceipt,
  createSaasPaymentSchedule,
  getSaasContracts,
  getSaasContractSchedules,
} from "../services/saas-finance.service";

interface SaasFinanceFormDrawerProps {
  subscriptions: SelectOption[];
  onClose: () => void;
  initialReceipt?: { subscriptionId: string; contractId: string; scheduleId: string };
}

const financeQueryKey = ["saas-contracts"] as const;

export const SaasFinanceFormDrawer = ({
  subscriptions,
  onClose,
  initialReceipt,
}: SaasFinanceFormDrawerProps) => {
  const t = useTranslations("dataEntry.saasFinance");
  const tPh = useTranslations("placeholders");
  const tTip = useTranslations("fieldTooltips");
  const formId = useId();
  const queryClient = useQueryClient();
  const form = useForm<SaasFinanceValues>({
    resolver: zodResolver(
      makeSaasFinanceSchema(new Set(subscriptions.map(({ value }) => value)), {
        required: t("errors.required"),
        money: t("errors.money"),
        positive: t("errors.positive"),
        date: t("errors.date"),
        dateOrder: t("errors.dateOrder"),
      }),
    ),
    defaultValues: initialReceipt
      ? {
          mode: "receipt",
          ...initialReceipt,
          amount: "",
          receivedDate: todayInBusinessZone(),
        }
      : {
          mode: "contract",
          subscriptionId: "",
          contractValue: "",
          signedAt: todayInBusinessZone(),
        },
  });
  const [mode, subscriptionId, contractId] = useWatch({
    control: form.control,
    name: ["mode", "subscriptionId", "contractId"],
  });
  const isReceipt = mode === "receipt";
  const isSchedule = mode === "schedule";
  const needsContract = isReceipt || isSchedule;
  const contractsQuery = useQuery({
    queryKey: [...financeQueryKey, "subscription", subscriptionId],
    queryFn: async ({ signal }) =>
      unwrapApiResult(await getSaasContracts(subscriptionId, { signal })),
    enabled: needsContract && Boolean(subscriptionId),
  });
  const contracts = (contractsQuery.data ?? []).filter((item) => item.status === "CONFIRMED");
  const hasContract = contracts.some((item) => String(item.id) === contractId);
  const schedulesQuery = useQuery({
    queryKey: [...financeQueryKey, "schedules", contractId],
    queryFn: async ({ signal }) =>
      unwrapApiResult(await getSaasContractSchedules(contractId, { signal })),
    enabled: isReceipt && hasContract,
  });
  const payableSchedules = (schedulesQuery.data ?? []).filter((item) => item.remainingAmount > 0);

  const { submitForm, isPending } = useFormAction<SaasFinanceValues, unknown>({
    form,
    action: async (values) => {
      if (values.mode === "contract") {
        return createSaasContract({
          subscriptionId: Number(values.subscriptionId),
          contractValue: Number(values.contractValue),
          signedAt: values.signedAt,
          billingCycle: values.billingCycle,
          currency: "VND",
        });
      }

      if (values.mode === "schedule") {
        if (!hasContract) {
          const message = t("errors.required");
          form.setError("contractId", { type: "manual", message });
          return { result: false, data: null, message, statusCode: 400 };
        }
        return createSaasPaymentSchedule(values.contractId, {
          title: values.title,
          dueDate: values.dueDate,
          amount: Number(values.amount),
          serviceFrom: values.serviceFrom || null,
          serviceTo: values.serviceTo || null,
          notes: values.notes || null,
        });
      }
      const schedule = payableSchedules.find((item) => String(item.id) === values.scheduleId);
      const amount = Number(values.amount);
      if (!hasContract || !schedule || amount > schedule.remainingAmount) {
        const message = t(schedule ? "errors.aboveRemaining" : "errors.schedule");
        form.setError(schedule ? "amount" : "scheduleId", { type: "manual", message });
        return { result: false, data: null, message, statusCode: 400 };
      }
      return createSaasReceipt(values.scheduleId, { receivedDate: values.receivedDate, amount });
    },
    successMessage: t(`${mode}Saved`),
    onSuccess: (data) => {
      if (isSchedule) {
        form.reset({
          mode: "receipt",
          subscriptionId,
          contractId,
          scheduleId:
            typeof data === "object" && data !== null && "id" in data ? String(data.id) : "",
          amount: "",
          receivedDate: todayInBusinessZone(),
        });
      } else {
        onClose();
      }
      void Promise.all([
        queryClient.invalidateQueries({ queryKey: financeQueryKey }),
        queryClient.invalidateQueries({ queryKey: saasKeys.all }),
        queryClient.invalidateQueries({ queryKey: crmKeys.opportunitiesRoot() }),
      ]);
    },
  });

  const canSave =
    subscriptions.length > 0 &&
    (!needsContract || hasContract) &&
    (!isReceipt || (schedulesQuery.isSuccess && payableSchedules.length > 0));

  return (
    <FormDrawer
      open
      onOpenChange={(open) => {
        if (!open && !isPending) onClose();
      }}
      title={t("addTitle")}
      footer={
        <>
          <AppButton variant="outline" onClick={onClose} disabled={isPending}>
            {t("cancel")}
          </AppButton>
          <AppButton type="submit" form={formId} disabled={!canSave || isPending}>
            {t("save")}
          </AppButton>
        </>
      }
    >
      <FormProvider {...form}>
        <form
          id={formId}
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (canSave && !isPending) submitForm();
          }}
        >
          <fieldset disabled={isPending} className="space-y-4">
            <SelectField<SaasFinanceValues>
              name="mode"
              tooltip={tTip("saasFinance.mode")}
              label={t("entryType")}
              options={[
                { value: "contract", label: t("createContract") },
                { value: "schedule", label: t("createSchedule") },
                { value: "receipt", label: t("recordReceipt") },
              ]}
              onValueChange={(value) => {
                form.clearErrors();
                form.setValue("amount", "");
                if (value === "schedule" && !form.getValues("dueDate")) {
                  form.setValue("dueDate", todayInBusinessZone());
                }
                if (value === "receipt" && !form.getValues("receivedDate")) {
                  form.setValue("receivedDate", todayInBusinessZone());
                }
              }}
            />
            <SelectField<SaasFinanceValues>
              name="subscriptionId"
              tooltip={tTip("saasFinance.subscription")}
              label={t("subscription")}
              options={subscriptions}
              searchable
              disabled={subscriptions.length === 0}
              onValueChange={() => {
                form.setValue("contractId", "");
                form.setValue("scheduleId", "");
              }}
              required
            />
            {needsContract && (
              <>
                <SelectField<SaasFinanceValues>
                  name="contractId"
                  tooltip={tTip("saasFinance.contract")}
                  label={t("contract")}
                  options={contracts.map((item) => ({
                    value: String(item.id),
                    label: t("contractOption", {
                      id: item.id,
                      date: formatDisplayDate(item.signedAt),
                      amount: formatVndCompact(item.contractValue),
                    }),
                  }))}
                  placeholder={contractsQuery.isLoading ? t("loading") : undefined}
                  disabled={!subscriptionId || !contracts.length}
                  onValueChange={() => form.setValue("scheduleId", "")}
                  required
                />
                {contractsQuery.isSuccess && !contracts.length && (
                  <p role="status" className="text-muted-foreground text-sm">
                    {t("noContracts")}
                  </p>
                )}
                {contractsQuery.isError && (
                  <ErrorState
                    error={contractsQuery.error}
                    onRetry={() => void contractsQuery.refetch()}
                  />
                )}
              </>
            )}
            {isSchedule && (
              <>
                <InputField<SaasFinanceValues>
                  name="title"
                  placeholder={tPh("scheduleTitle")}
                  label={t("scheduleTitle")}
                  required
                />
                <MoneyField<SaasFinanceValues>
                  name="amount"
                  tooltip={tTip("saasFinance.scheduleAmount")}
                  placeholder={tPh("money")}
                  label={t("scheduleAmount")}
                  required
                />
                <DatePickerField<SaasFinanceValues>
                  name="dueDate"
                  tooltip={tTip("saasFinance.dueDate")}
                  label={t("dueDate")}
                  required
                />
                <DatePickerField<SaasFinanceValues>
                  name="serviceFrom"
                  tooltip={tTip("saasFinance.serviceFrom")}
                  label={t("serviceFrom")}
                />
                <DatePickerField<SaasFinanceValues>
                  name="serviceTo"
                  tooltip={tTip("saasFinance.serviceTo")}
                  label={t("serviceTo")}
                />
                <TextareaField<SaasFinanceValues>
                  name="notes"
                  placeholder={tPh("notes")}
                  label={t("notes")}
                />
              </>
            )}
            {isReceipt && (
              <>
                <SelectField<SaasFinanceValues>
                  name="scheduleId"
                  tooltip={tTip("saasFinance.schedule")}
                  label={t("schedule")}
                  options={payableSchedules.map((item) => ({
                    value: String(item.id),
                    label: t("scheduleOption", {
                      title: item.title,
                      date: formatDisplayDate(item.dueDate),
                      amount: formatVndCompact(item.remainingAmount),
                    }),
                  }))}
                  placeholder={schedulesQuery.isLoading ? t("loading") : undefined}
                  disabled={!hasContract || !payableSchedules.length}
                  required
                />
                {schedulesQuery.isSuccess && !payableSchedules.length && (
                  <p role="status" className="text-muted-foreground text-sm">
                    {t("noSchedules")}
                  </p>
                )}
                <AppButton
                  type="button"
                  variant="outline"
                  disabled={!hasContract}
                  onClick={() =>
                    form.reset({
                      mode: "schedule",
                      subscriptionId,
                      contractId,
                      title: "",
                      amount: "",
                      dueDate: todayInBusinessZone(),
                      serviceFrom: "",
                      serviceTo: "",
                      notes: "",
                    })
                  }
                >
                  {t("createSchedule")}
                </AppButton>
                {schedulesQuery.isError && (
                  <ErrorState
                    error={schedulesQuery.error}
                    onRetry={() => void schedulesQuery.refetch()}
                  />
                )}
                <MoneyField<SaasFinanceValues>
                  name="amount"
                  tooltip={tTip("saasFinance.receiptAmount")}
                  placeholder={tPh("money")}
                  label={t("amount")}
                  required
                />
                <DatePickerField<SaasFinanceValues>
                  name="receivedDate"
                  tooltip={tTip("saasFinance.receivedDate")}
                  label={t("receivedDate")}
                  required
                />
              </>
            )}
            {mode === "contract" && (
              <>
                <MoneyField<SaasFinanceValues>
                  name="contractValue"
                  tooltip={tTip("saasFinance.contractValue")}
                  placeholder={tPh("money")}
                  label={t("contractValue")}
                  required
                />
                <DatePickerField<SaasFinanceValues>
                  name="signedAt"
                  tooltip={tTip("saasFinance.signedAt")}
                  label={t("signedAt")}
                  required
                />
                <SelectField<SaasFinanceValues>
                  name="billingCycle"
                  tooltip={tTip("catalog.packageBillingCycle")}
                  label={t("billingCycle")}
                  options={SAAS_BILLING_CYCLES.map((cycle) => ({
                    value: cycle,
                    label: t(`cycles.${cycle}`),
                  }))}
                  required
                />
              </>
            )}
          </fieldset>
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
