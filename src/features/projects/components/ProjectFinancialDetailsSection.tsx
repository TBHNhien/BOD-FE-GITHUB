"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CircleDollarSign, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { AppButton, InputField, SectionCard } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { randomInt } from "@/shared/utils/autofill.utils";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { PROJECT_COST_CATEGORIES } from "../constants/project.constants";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { saveProjectFinancialDetails } from "../services/project.service";

const VISIBLE_COST_CATEGORIES = ["PERSONNEL", "INFRA_CLOUD", "OPERATIONS", "OTHER"] as const;

const amount = z.number("Nhập số tiền.").min(0, "Số tiền không được âm.");

const costSchema = z.object({
  PERSONNEL: amount,
  INFRA_CLOUD: amount,
  OPERATIONS: amount,
  OTHER: amount,
});

type CostValues = z.infer<typeof costSchema>;

const EMPTY_COST: CostValues = {
  PERSONNEL: 0,
  INFRA_CLOUD: 0,
  OPERATIONS: 0,
  OTHER: 0,
};

const million = (min: number, max: number) => randomInt(min, max) * 1_000_000;

const buildCostAutofill = (): CostValues => ({
  PERSONNEL: million(80, 200),
  INFRA_CLOUD: million(10, 40),
  OPERATIONS: million(5, 25),
  OTHER: million(1, 10),
});

const toNumber = (value: number | string | null | undefined): number => {
  const parsed = typeof value === "number" ? value : Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
};

/**
 * Cơ cấu chi phí cấp dự án (đặt trong tab Thông tin chung):
 * Chỉ nhập 4 nhóm Nhân sự · Hạ tầng & Cloud · Vận hành · Khác.
 */
export const ProjectFinancialDetailsSection = ({
  projectId,
  projectRevision,
  canUpdate,
  personnelCost = null,
}: {
  projectId: string;
  projectRevision: number;
  canUpdate: boolean;
  /** Nhân sự tính từ form dự án (số lượng × chi phí mỗi thành viên); `null` = chưa sửa, giữ số đã lưu. */
  personnelCost?: number | null;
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
    for (const item of details.costBreakdown?.items ?? []) {
      const category = item.category ?? "";
      if ((VISIBLE_COST_CATEGORIES as readonly string[]).includes(category)) {
        next[category as (typeof VISIBLE_COST_CATEGORIES)[number]] = toNumber(item.amount);
      }
    }
    costForm.reset(next, { keepDirtyValues: true });
  }, [costForm, detailsQuery.data]);

  useEffect(() => {
    if (personnelCost === null) return;
    costForm.setValue("PERSONNEL", personnelCost, { shouldDirty: true });
  }, [costForm, personnelCost]);

  const costAction = useFormAction({
    form: costForm,
    action: (values) =>
      saveProjectFinancialDetails(projectId, {
        expectedProjectRevision: detailsQuery.data?.projectRevision ?? projectRevision,
        costBreakdown: {
          notes: detailsQuery.data?.costBreakdown?.notes ?? null,
          items: PROJECT_COST_CATEGORIES.map((category) => ({
            category,
            amount: (VISIBLE_COST_CATEGORIES as readonly string[]).includes(category)
              ? values[category as (typeof VISIBLE_COST_CATEGORIES)[number]]
              : 0,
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
  const breakdownTotal = VISIBLE_COST_CATEGORIES.reduce(
    (sum, category) => sum + (costValues[category] ?? 0),
    0,
  );

  return (
    <SectionCard
      title={t("costTitle")}
      titleIcon={CircleDollarSign}
      headerRight={
        canUpdate &&
        ENV.IS_LOCAL && (
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            leftIcon={<Zap className="text-warning size-3.5" />}
            onClick={() =>
              costForm.reset({
                ...buildCostAutofill(),
                PERSONNEL: costForm.getValues("PERSONNEL"),
              })
            }
          >
            {tCommon("autofill")}
          </AppButton>
        )
      }
    >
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
            {VISIBLE_COST_CATEGORIES.map((category) => (
              <InputField<CostValues>
                key={category}
                name={category}
                label={t(`categories.${category}`)}
                type="number"
                min={0}
                disabled={category === "PERSONNEL"}
                className="disabled:bg-muted disabled:text-muted-foreground caret-transparent select-none disabled:border-solid"
              />
            ))}
          </div>
          {canUpdate && (
            <AppButton type="submit" loading={costAction.isPending}>
              {tCommon("save")}
            </AppButton>
          )}
        </form>
      </FormProvider>
    </SectionCard>
  );
};
