"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Save, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton, FormDrawer, InputField, SelectField } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { AI_OVER_BUDGET_ACTIONS } from "../constants/ai-usage.constants";
import { refreshAiUsage } from "../queries/ai-usage.queries";
import {
  AI_PRODUCT_BUDGET_FIELD_MAP,
  aiProductBudgetSchema,
  toAiProductBudgetFormValues,
  toAiProductBudgetPayload,
  type AiProductBudgetFormValues,
} from "../schemas/ai-budget.schema";
import { updateAiProductBudget } from "../services/ai-usage.service";
import type { AiProductUsageRow } from "../types/ai-usage.type";
import { formatUsd } from "../utils/ai-usage.format";

const FORM_ID = "ai-product-budget-form";

const BudgetFormBody = ({
  record,
  canEdit,
  onClose,
  onPendingChange,
}: {
  record: AiProductUsageRow;
  canEdit: boolean;
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}) => {
  const t = useTranslations("ai.budgetForm");
  const tPh = useTranslations("placeholders");
  const tActions = useTranslations("ai.overBudgetActions");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();

  const form = useForm<AiProductBudgetFormValues>({
    resolver: zodResolver(aiProductBudgetSchema),
    disabled: !canEdit,
    defaultValues: toAiProductBudgetFormValues(record),
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => updateAiProductBudget(record.productId, toAiProductBudgetPayload(values)),
    fieldMapping: AI_PRODUCT_BUDGET_FIELD_MAP,
    successMessage: t("savedSuccess"),
    onSuccess: async () => {
      await refreshAiUsage(queryClient);
      onClose();
    },
  });

  useEffect(() => onPendingChange(isPending), [isPending, onPendingChange]);

  return (
    <FormProvider {...form}>
      <form
        id={FORM_ID}
        onSubmit={(event) => {
          event.preventDefault();
          if (canEdit) submitForm();
        }}
        className="space-y-5"
      >
        <p className="text-muted-foreground text-xs leading-relaxed tabular-nums">
          {t("currentUsage", {
            used: formatUsd(record.monthToDateCost),
            forecast: formatUsd(record.forecastMonthCost),
          })}
        </p>
        <InputField<AiProductBudgetFormValues>
          name="monthlyBudget"
          tooltip={tTip("ai.monthlyBudget")}
          placeholder={tPh("monthlyBudget")}
          label={t("monthlyBudget")}
          type="number"
          min={0}
          unit="USD"
          required
        />
        <SelectField<AiProductBudgetFormValues>
          name="overBudgetAction"
          tooltip={tTip("ai.overBudgetAction")}
          label={t("overBudgetAction")}
          options={AI_OVER_BUDGET_ACTIONS.map((action) => ({
            value: action,
            label: tActions(action),
          }))}
          required
        />
        <p className="text-muted-foreground text-xs leading-relaxed">{t("actionHint")}</p>
      </form>
    </FormProvider>
  );
};

interface ProductBudgetFormDrawerProps {
  record: AiProductUsageRow | null;
  onOpenChange: (open: boolean) => void;
}

/** Đặt/sửa ngân sách AI tháng và hành động khi vượt ngưỡng cho một sản phẩm. */
export const ProductBudgetFormDrawer = ({ record, onOpenChange }: ProductBudgetFormDrawerProps) => {
  const t = useTranslations("ai.budgetForm");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const canEdit = can("AiAgent.Update");
  const [isPending, setPending] = useState(false);

  return (
    <FormDrawer
      open={record !== null}
      onOpenChange={onOpenChange}
      title={t("title")}
      description={record?.name}
      icon={<Wallet className="size-4" />}
      footer={
        <>
          <AppButton
            type="button"
            variant="outline"
            size="lg"
            className="flex-1 sm:flex-none"
            onClick={() => onOpenChange(false)}
          >
            {canEdit ? tCommon("cancel") : tCommon("close")}
          </AppButton>
          {canEdit && (
            <AppButton
              type="submit"
              form={FORM_ID}
              size="lg"
              loading={isPending}
              className="flex-1 sm:flex-none"
              leftIcon={<Save className="size-4" />}
            >
              {tCommon("save")}
            </AppButton>
          )}
        </>
      }
    >
      {record !== null && (
        <BudgetFormBody
          key={record.productId}
          record={record}
          canEdit={canEdit}
          onClose={() => onOpenChange(false)}
          onPendingChange={setPending}
        />
      )}
    </FormDrawer>
  );
};
