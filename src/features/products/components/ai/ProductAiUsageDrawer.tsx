"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Activity, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import {
  AppButton,
  DatePickerField,
  FormDrawer,
  InputField,
  MoneyField,
  SelectField,
  TextareaField,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { invalidateProductAiData } from "../../queries/product-ai.queries";
import {
  productAiUsageSchema,
  type ProductAiUsageFormValues,
} from "../../schemas/product-ai.schema";
import { createProductAiUsage, updateProductAiUsage } from "../../services/product-ai.service";
import type { ProductAiModel, ProductAiUsage } from "../../types/product-ai.type";
import {
  buildProductAiUsageCreateDefaults,
  toProductAiUsageFormValues,
  toProductAiUsagePayload,
} from "../../utils/product-ai.form";
import { estimateUsageCost, formatAiMoney } from "../../utils/product-ai.format";

const FORM_ID = "product-ai-usage-form";

const UsageFormBody = ({
  productId,
  models,
  record,
  canEdit,
  onClose,
  onPendingChange,
}: {
  productId: string;
  models: readonly ProductAiModel[];
  record: ProductAiUsage | null;
  canEdit: boolean;
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}) => {
  const t = useTranslations("products.ai.usageForm");
  const tUsage = useTranslations("products.ai.usage");
  const queryClient = useQueryClient();
  const isEdit = record !== null;

  const form = useForm<ProductAiUsageFormValues>({
    resolver: zodResolver(productAiUsageSchema),
    disabled: !canEdit,
    defaultValues: record
      ? toProductAiUsageFormValues(record)
      : buildProductAiUsageCreateDefaults(models[0] ? String(models[0].id) : ""),
  });

  const selectedModelId = useWatch({ control: form.control, name: "productAiModelId" });
  const inputTokens = useWatch({ control: form.control, name: "inputTokens" });
  const cachedInputTokens = useWatch({ control: form.control, name: "cachedInputTokens" });
  const outputTokens = useWatch({ control: form.control, name: "outputTokens" });
  const costText = useWatch({ control: form.control, name: "cost" });

  const selectedModel = models.find((model) => String(model.id) === selectedModelId);
  const currency = selectedModel?.currency ?? "USD";
  const estimatedCost = selectedModel
    ? estimateUsageCost({
        inputTokens: Number(inputTokens) || 0,
        cachedInputTokens: Number(cachedInputTokens) || 0,
        outputTokens: Number(outputTokens) || 0,
        inputPricePerMillion: selectedModel.inputPricePerMillion,
        cachedInputPricePerMillion: selectedModel.cachedInputPricePerMillion,
        outputPricePerMillion: selectedModel.outputPricePerMillion,
      })
    : null;
  const costHelper =
    !costText && estimatedCost !== null
      ? t("hints.costEstimate", { value: formatAiMoney(estimatedCost, currency) })
      : t("hints.cost");

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => {
      const payload = toProductAiUsagePayload(values);
      return record
        ? updateProductAiUsage(productId, record.id, payload)
        : createProductAiUsage(productId, payload);
    },
    successMessage: isEdit ? tUsage("updatedSuccess") : tUsage("createdSuccess"),
    onSuccess: async () => {
      await invalidateProductAiData(queryClient, productId);
      onClose();
    },
  });

  useEffect(() => onPendingChange(isPending), [isPending, onPendingChange]);

  const modelOptions = models.map((model) => ({
    value: String(model.id),
    label: `${model.name} · ${model.modelName}`,
  }));

  return (
    <FormProvider {...form}>
      <form
        id={FORM_ID}
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (canEdit) submitForm();
        }}
        className="space-y-5"
      >
        <SelectField<ProductAiUsageFormValues>
          name="productAiModelId"
          label={t("fields.model")}
          options={modelOptions}
          placeholder={t("hints.modelPlaceholder")}
          required
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <DatePickerField<ProductAiUsageFormValues>
            name="usageDate"
            label={t("fields.date")}
            required
          />
          <InputField<ProductAiUsageFormValues>
            name="taskName"
            label={t("fields.task")}
            placeholder={t("hints.task")}
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <InputField<ProductAiUsageFormValues>
            name="requestCount"
            label={t("fields.requests")}
            type="number"
            min={0}
            step={1}
          />
          <InputField<ProductAiUsageFormValues>
            name="errorCount"
            label={t("fields.errors")}
            type="number"
            min={0}
            step={1}
          />
          <InputField<ProductAiUsageFormValues>
            name="inputTokens"
            label={t("fields.inputTokens")}
            type="number"
            min={0}
            step={1}
          />
          <InputField<ProductAiUsageFormValues>
            name="cachedInputTokens"
            label={t("fields.cachedTokens")}
            type="number"
            min={0}
            step={1}
          />
          <InputField<ProductAiUsageFormValues>
            name="outputTokens"
            label={t("fields.outputTokens")}
            type="number"
            min={0}
            step={1}
          />
        </div>

        <div className="space-y-1.5">
          <MoneyField<ProductAiUsageFormValues>
            name="cost"
            label={t("fields.cost")}
            currency={currency}
            maxFractionDigits={6}
            helperText={costHelper}
          />
          <p className="text-muted-foreground text-xs">{t("hints.currency", { currency })}</p>
        </div>

        <TextareaField<ProductAiUsageFormValues>
          name="notes"
          label={t("fields.notes")}
          placeholder={t("hints.notes")}
          rows={3}
        />
      </form>
    </FormProvider>
  );
};

export interface ProductAiUsageDrawerProps {
  productId: string;
  models: readonly ProductAiModel[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: ProductAiUsage | null;
  canEdit: boolean;
}

export const ProductAiUsageDrawer = ({
  productId,
  models,
  open,
  onOpenChange,
  record,
  canEdit,
}: ProductAiUsageDrawerProps) => {
  const t = useTranslations("products.ai.usageForm");
  const tCommon = useTranslations("common");
  const isEdit = record !== null;
  const [isPending, setPending] = useState(false);

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("editTitle") : t("createTitle")}
      description={isEdit ? t("editDescription") : t("createDescription")}
      icon={<Activity className="size-4" />}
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
              {isEdit ? tCommon("save") : tCommon("createSubmit")}
            </AppButton>
          )}
        </>
      }
    >
      {open && (
        <UsageFormBody
          key={record?.id ?? "create"}
          productId={productId}
          models={models}
          record={record}
          canEdit={canEdit}
          onClose={() => onOpenChange(false)}
          onPendingChange={setPending}
        />
      )}
    </FormDrawer>
  );
};
