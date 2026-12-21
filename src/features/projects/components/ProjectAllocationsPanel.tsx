"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { PieChart, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useFieldArray, useForm, useWatch } from "react-hook-form";
import {
  AppButton,
  ErrorState,
  InputField,
  MoneyField,
  FormSection,
  Skeleton,
  StatusBadge,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatNumber } from "@/shared/utils/format.utils";
import { useProjectDossierRefresh } from "../hooks/useProjectDossier";
import { projectQueries } from "../queries/project.queries";
import {
  ALLOCATIONS_FORM_DEFAULTS,
  allocationsSchema,
  toAllocationsFormValues,
  toAllocationsWrite,
  type AllocationsFormValues,
} from "../schemas/project-dossier.schema";
import { putPhaseAllocations } from "../services/project-dossier.service";
import type { ProjectDetail } from "../types/project.type";
import { moneyOrDash } from "../utils/project-dossier.utils";
import { DEFAULT_CURRENCY, inputMoneyToApi } from "../utils/project.money";

const toNumber = (input: string): number => Number(inputMoneyToApi(input) ?? "0");

export const ProjectAllocationsPanel = ({
  project,
  canUpdate,
}: {
  project: ProjectDetail;
  canUpdate: boolean;
}) => {
  const t = useTranslations("projects.allocations");
  const tPh = useTranslations("placeholders");
  const tStatus = useTranslations("projects.phaseStatus");
  const projectId = String(project.id);
  const refresh = useProjectDossierRefresh(projectId);

  const query = useQuery(projectQueries.allocations(projectId));

  const form = useForm<AllocationsFormValues>({
    resolver: zodResolver(allocationsSchema),
    disabled: !canUpdate,
    defaultValues: ALLOCATIONS_FORM_DEFAULTS,
  });
  const { fields } = useFieldArray({ control: form.control, name: "items" });
  const watchedItems = useWatch({ control: form.control, name: "items" });

  useEffect(() => {
    if (query.data) {
      form.reset(toAllocationsFormValues(query.data), { keepDirtyValues: true });
    }
  }, [form, query.data]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      putPhaseAllocations(projectId, toAllocationsWrite(values, project.projectRevision ?? 0)),
    successMessage: t("saved"),
    onSuccess: async () => {
      form.reset({ ...form.getValues(), reason: "" });
      await refresh();
    },
  });

  if (query.isPending) {
    return <Skeleton className="h-48 w-full rounded-2xl" />;
  }

  if (query.isError) {
    return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  }

  const data = query.data;
  if (data.items.length === 0) return null;

  const currency = data.currency ?? DEFAULT_CURRENCY;
  const isDirty = form.formState.isDirty;
  const contractAmount = data.contractValue === null ? null : Number(data.contractValue);
  const draftTotal = (watchedItems ?? []).reduce(
    (sum, item) => sum + toNumber(item.allocatedValue),
    0,
  );
  const allocatedTotal = isDirty
    ? draftTotal
    : (data.knownAllocatedValue ?? data.allocatedTotal ?? null);
  const unallocated = (() => {
    if (!isDirty) return data.unallocatedValue ?? null;
    return contractAmount === null ? null : contractAmount - draftTotal;
  })();
  const isComplete = isDirty
    ? unallocated !== null && Number(unallocated) === 0
    : Boolean(data.isComplete) && unallocated !== null && Number(unallocated) === 0;
  const itemByPhase = new Map(data.items.map((item) => [item.phaseId, item]));

  return (
    <FormSection
      title={t("title")}
      icon={<PieChart className="size-5" />}
      headerRight={
        canUpdate && (
          <AppButton
            type="button"
            size="sm"
            loading={isPending}
            disabled={!isDirty}
            leftIcon={<Save className="size-3.5" />}
            onClick={submitForm}
          >
            {t("save")}
          </AppButton>
        )
      }
    >
      <FormProvider {...form}>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (canUpdate) submitForm();
          }}
        >
          <dl className="grid grid-cols-2 gap-4 text-xs sm:grid-cols-4">
            <div>
              <dt className="text-muted-foreground font-medium">{t("contractValue")}</dt>
              <dd className="text-foreground text-base font-bold tabular-nums">
                {moneyOrDash(data.contractValue, currency)}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground font-medium">{t("allocatedTotal")}</dt>
              <dd className="text-foreground text-base font-bold tabular-nums">
                {moneyOrDash(allocatedTotal, currency)}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground font-medium">{t("unallocated")}</dt>
              <dd className="text-foreground text-base font-bold tabular-nums">
                {moneyOrDash(unallocated, currency)}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground font-medium">&nbsp;</dt>
              <dd>
                <StatusBadge
                  tone={isComplete ? "success" : "warning"}
                  className="whitespace-nowrap"
                >
                  {isComplete ? t("complete") : t("incomplete")}
                </StatusBadge>
              </dd>
            </div>
          </dl>

          <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {fields.map((field, index) => {
              const meta = itemByPhase.get(field.phaseId);
              const draftValue = toNumber(watchedItems?.[index]?.allocatedValue ?? "");
              const percent =
                contractAmount !== null && contractAmount > 0
                  ? (draftValue / contractAmount) * 100
                  : null;
              return (
                <li key={field.id} className="bg-muted/40 space-y-3 rounded-xl p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-muted-foreground font-mono text-xs font-semibold">
                        {meta?.code ?? meta?.phaseCode}
                      </p>
                      <p className="text-foreground text-sm font-semibold">
                        {meta?.name ?? meta?.phaseName}
                      </p>
                    </div>
                    {meta && (
                      <StatusBadge tone="neutral" className="whitespace-nowrap">
                        {tStatus(meta.status)}
                      </StatusBadge>
                    )}
                  </div>
                  <MoneyField<AllocationsFormValues>
                    name={`items.${index}.allocatedValue`}
                    placeholder={tPh("money")}
                    label={t("fields.allocatedValue")}
                    currency={currency}
                    helperText={
                      percent === null
                        ? undefined
                        : t("percentOfContract", {
                            percent: formatNumber(Math.round(percent * 10) / 10),
                          })
                    }
                  />
                  <p className="text-muted-foreground text-xs">
                    {t("acceptedAmount")}:{" "}
                    <span className="text-foreground font-semibold tabular-nums">
                      {moneyOrDash(
                        meta?.acceptedAmount ?? meta?.acceptedAmountCumulative ?? null,
                        currency,
                      )}
                    </span>
                  </p>
                </li>
              );
            })}
          </ul>

          {canUpdate && (
            <InputField<AllocationsFormValues>
              name="reason"
              placeholder={tPh("allocationReason")}
              label={t("fields.reason")}
            />
          )}
        </form>
      </FormProvider>
    </FormSection>
  );
};
