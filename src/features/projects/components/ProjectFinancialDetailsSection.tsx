"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CircleDollarSign, Wallet, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { AppButton, InputField, SectionCard, TextareaField } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { randomInt } from "@/shared/utils/autofill.utils";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { PROJECT_COST_CATEGORIES } from "../constants/project.constants";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { saveProjectFinancialDetails } from "../services/project.service";

const amount = z.number("Nhập số tiền.").min(0, "Số tiền không được âm.");

const costSchema = z.object({
  notes: z.string().trim(),
  PERSONNEL: amount,
  INFRA_CLOUD: amount,
  EQUIPMENT_IOT: amount,
  OUTSOURCE: amount,
  OPERATIONS: amount,
  OTHER: amount,
});

type CostValues = z.infer<typeof costSchema>;

const EMPTY_COST: CostValues = {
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
  notes: "Cơ cấu chi phí mẫu để kiểm tra trên máy local.",
  PERSONNEL: million(80, 200),
  INFRA_CLOUD: million(10, 40),
  EQUIPMENT_IOT: million(5, 30),
  OUTSOURCE: million(20, 80),
  OPERATIONS: million(5, 25),
  OTHER: million(1, 10),
});

const toNumber = (value: number | string | null | undefined): number => {
  const parsed = typeof value === "number" ? value : Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
};

const toKnownNumber = (value: number | string | null | undefined): number | null => {
  if (value === null || value === undefined || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

/**
 * Tài chính cấp dự án (FE_PROJECT_RECEIPT_FINANCE_CONTRACT):
 * - Cơ cấu chi phí: nhập 6 nhóm, tổng 6 nhóm là tổng chi phí Project (không cộng chi phí Phase).
 * - Công nợ: CHỈ ĐỌC, BE tổng hợp từ công nợ các Phase thật; không còn form nhập tay.
 */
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

  const costForm = useForm<CostValues>({
    resolver: zodResolver(costSchema),
    disabled: !canUpdate,
    defaultValues: EMPTY_COST,
  });

  useEffect(() => {
    const details = detailsQuery.data;
    if (!details) return;
    const next = { ...EMPTY_COST };
    next.notes = details.costBreakdown?.notes ?? "";
    for (const item of details.costBreakdown?.items ?? []) {
      const category = item.category ?? "";
      if ((PROJECT_COST_CATEGORIES as readonly string[]).includes(category)) {
        next[category as (typeof PROJECT_COST_CATEGORIES)[number]] = toNumber(item.amount);
      }
    }
    costForm.reset(next, { keepDirtyValues: true });
  }, [costForm, detailsQuery.data]);

  const costAction = useFormAction({
    form: costForm,
    action: (values) =>
      saveProjectFinancialDetails(projectId, {
        expectedProjectRevision: detailsQuery.data?.projectRevision ?? projectRevision,
        costBreakdown: {
          notes: values.notes.trim() || null,
          items: PROJECT_COST_CATEGORIES.map((category) => ({
            category,
            amount: values[category],
          })),
        },
      }),
    successMessage: t("costSaved"),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: projectKeys.financialDetails(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true }),
        queryClient.invalidateQueries({ queryKey: projectKeys.overview(projectId) }),
      ]);
    },
  });

  const costValues = useWatch({ control: costForm.control });
  const breakdownTotal = PROJECT_COST_CATEGORIES.reduce(
    (sum, category) => sum + (costValues[category] ?? 0),
    0,
  );

  const ar = detailsQuery.data?.accountsReceivable ?? null;
  const arAmount = toKnownNumber(ar?.amount);
  const knownPhaseCount = toKnownNumber(ar?.knownPhaseCount);
  const phaseCount = toKnownNumber(ar?.phaseCount);

  return (
    <div className="space-y-4">
      {canUpdate && ENV.IS_LOCAL && (
        <AppButton
          type="button"
          variant="outline"
          leftIcon={<Zap className="text-warning size-4" />}
          onClick={() => costForm.reset(buildCostAutofill())}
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
              {t("breakdownTotal", { value: formatVndCurrency(breakdownTotal) })}
            </p>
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
            <TextareaField<CostValues> name="notes" label={t("notes")} rows={2} />
            {canUpdate && (
              <AppButton type="submit" loading={costAction.isPending}>
                {tCommon("save")}
              </AppButton>
            )}
          </form>
        </FormProvider>
      </SectionCard>

      <SectionCard title={t("arTitle")} titleIcon={Wallet}>
        <div className="space-y-2">
          <p className="text-foreground text-2xl font-bold tabular-nums">
            {arAmount === null ? t("arUnknown") : formatVndCurrency(arAmount)}
          </p>
          <p className="text-muted-foreground text-xs">{t("arReadOnlyHint")}</p>
          {arAmount === null && knownPhaseCount !== null && (
            <p className="text-muted-foreground text-xs">
              {t("arPartial", { known: knownPhaseCount, total: phaseCount ?? knownPhaseCount })}
            </p>
          )}
        </div>
      </SectionCard>
    </div>
  );
};
