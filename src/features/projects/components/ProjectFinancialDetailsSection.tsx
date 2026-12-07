"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CircleDollarSign, Wallet, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import {
  AppButton,
  DatePickerField,
  InputField,
  SectionCard,
  TextareaField,
} from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { randomInt } from "@/shared/utils/autofill.utils";
import { todayInBusinessZone } from "@/shared/utils/date.utils";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { PROJECT_COST_CATEGORIES } from "../constants/project.constants";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { saveProjectFinancialDetails } from "../services/project.service";

const amount = z.number("Nhập số tiền.").min(0, "Số tiền không được âm.");

const costSchema = z.object({
  reportDate: z.string(),
  notes: z.string().trim(),
  PERSONNEL: amount,
  INFRA_CLOUD: amount,
  EQUIPMENT_IOT: amount,
  OUTSOURCE: amount,
  OPERATIONS: amount,
  OTHER: amount,
});

const arSchema = z.object({
  reportDate: z.string(),
  amount,
  notes: z.string().trim(),
});

type CostValues = z.infer<typeof costSchema>;
type ArValues = z.infer<typeof arSchema>;

const EMPTY_COST: CostValues = {
  reportDate: "",
  notes: "",
  PERSONNEL: 0,
  INFRA_CLOUD: 0,
  EQUIPMENT_IOT: 0,
  OUTSOURCE: 0,
  OPERATIONS: 0,
  OTHER: 0,
};

const million = (min: number, max: number) => randomInt(min, max) * 1_000_000;

const buildCostAutofill = (): CostValues => ({
  reportDate: todayInBusinessZone(),
  notes: "Cơ cấu chi phí mẫu để kiểm tra trên máy local.",
  PERSONNEL: million(80, 200),
  INFRA_CLOUD: million(10, 40),
  EQUIPMENT_IOT: million(5, 30),
  OUTSOURCE: million(20, 80),
  OPERATIONS: million(5, 25),
  OTHER: million(1, 10),
});

const buildArAutofill = (): ArValues => ({
  reportDate: todayInBusinessZone(),
  amount: million(50, 300),
  notes: "Công nợ phải thu mẫu theo số liệu kế toán kiểm thử.",
});

const toNumber = (value: number | string | null | undefined): number => {
  const parsed = typeof value === "number" ? value : Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
};

export const ProjectFinancialDetailsSection = ({
  projectId,
  projectRevision,
  canUpdate,
}: {
  projectId: string;
  projectRevision: number;
  canUpdate: boolean;
}) => {
  const t = useTranslations("projects.financialDetails");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const detailsQuery = useQuery(projectQueries.financialDetails(projectId));
  const phasesQuery = useQuery(projectQueries.phases(projectId));

  const costForm = useForm<CostValues>({
    resolver: zodResolver(costSchema),
    disabled: !canUpdate,
    defaultValues: EMPTY_COST,
  });
  const arForm = useForm<ArValues>({
    resolver: zodResolver(arSchema),
    disabled: !canUpdate,
    defaultValues: { reportDate: "", amount: 0, notes: "" },
  });

  useEffect(() => {
    const details = detailsQuery.data;
    if (!details) return;
    const next = { ...EMPTY_COST };
    next.reportDate = details.costBreakdown?.reportDate?.slice(0, 10) ?? "";
    next.notes = details.costBreakdown?.notes ?? "";
    for (const item of details.costBreakdown?.items ?? []) {
      const category = item.category ?? "";
      if ((PROJECT_COST_CATEGORIES as readonly string[]).includes(category)) {
        next[category as (typeof PROJECT_COST_CATEGORIES)[number]] = toNumber(item.amount);
      }
    }
    costForm.reset(next, { keepDirtyValues: true });
    arForm.reset(
      {
        reportDate: details.accountsReceivable?.reportDate?.slice(0, 10) ?? "",
        amount: toNumber(details.accountsReceivable?.amount),
        notes: details.accountsReceivable?.notes ?? "",
      },
      { keepDirtyValues: true },
    );
  }, [arForm, costForm, detailsQuery.data]);

  const refresh = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: projectKeys.financialDetails(projectId) }),
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true }),
    ]);
  };

  const costAction = useFormAction({
    form: costForm,
    action: (values) =>
      saveProjectFinancialDetails(projectId, {
        expectedProjectRevision: detailsQuery.data?.projectRevision ?? projectRevision,
        costBreakdown: {
          reportDate: values.reportDate.trim() || null,
          notes: values.notes.trim() || null,
          items: PROJECT_COST_CATEGORIES.map((category) => ({
            category,
            amount: values[category],
          })),
        },
      }),
    successMessage: t("costSaved"),
    onSuccess: refresh,
  });

  const arAction = useFormAction({
    form: arForm,
    action: (values) =>
      saveProjectFinancialDetails(projectId, {
        expectedProjectRevision: detailsQuery.data?.projectRevision ?? projectRevision,
        accountsReceivable: {
          reportDate: values.reportDate.trim() || null,
          amount: values.amount,
          notes: values.notes.trim() || null,
        },
      }),
    successMessage: t("arSaved"),
    onSuccess: refresh,
  });

  const costValues = useWatch({ control: costForm.control });
  const breakdownTotal = PROJECT_COST_CATEGORIES.reduce(
    (sum, category) => sum + (costValues[category] ?? 0),
    0,
  );
  const phaseTotal = (phasesQuery.data ?? [])
    .filter((phase) => !phase.isGeneralFinance)
    .reduce((sum, phase) => sum + toNumber(phase.latestFinance?.actualCostCumulative), 0);
  const showMismatch = breakdownTotal > 0 && Math.abs(breakdownTotal - phaseTotal) >= 1;

  const fillSample = () => {
    costForm.reset(buildCostAutofill());
    arForm.reset(buildArAutofill());
  };

  return (
    <div className="space-y-4">
      {canUpdate && ENV.IS_LOCAL && (
        <AppButton
          type="button"
          variant="outline"
          leftIcon={<Zap className="text-warning size-4" />}
          onClick={fillSample}
        >
          {tCommon("autofill")}
        </AppButton>
      )}
      <SectionCard title={t("costTitle")} titleIcon={CircleDollarSign}>
        <FormProvider {...costForm}>
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (canUpdate) costAction.submitForm();
            }}
          >
            <p className="text-muted-foreground text-xs">
              {t("phaseCostTotal", { value: formatVndCurrency(phaseTotal) })}
              {" · "}
              {t("breakdownTotal", { value: formatVndCurrency(breakdownTotal) })}
            </p>
            {showMismatch && (
              <p className="border-warning/50 bg-warning-soft/25 text-foreground rounded-xl border px-3 py-2 text-xs">
                {t("mismatch")}
              </p>
            )}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PROJECT_COST_CATEGORIES.map((category) => (
                <InputField<CostValues>
                  key={category}
                  name={category}
                  label={t(`categories.${category}`)}
                  type="number"
                  min={0}
                />
              ))}
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <DatePickerField<CostValues> name="reportDate" label={t("reportDate")} />
              <TextareaField<CostValues> name="notes" label={t("notes")} rows={2} />
            </div>
            {canUpdate && (
              <AppButton type="submit" loading={costAction.isPending}>
                {tCommon("save")}
              </AppButton>
            )}
          </form>
        </FormProvider>
      </SectionCard>

      <SectionCard title={t("arTitle")} titleIcon={Wallet}>
        <FormProvider {...arForm}>
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (canUpdate) arAction.submitForm();
            }}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InputField<ArValues> name="amount" label={t("arAmount")} type="number" min={0} />
              <DatePickerField<ArValues> name="reportDate" label={t("reportDate")} />
            </div>
            <TextareaField<ArValues> name="notes" label={t("notes")} rows={2} />
            {canUpdate && (
              <AppButton type="submit" loading={arAction.isPending}>
                {tCommon("save")}
              </AppButton>
            )}
          </form>
        </FormProvider>
      </SectionCard>
    </div>
  );
};
