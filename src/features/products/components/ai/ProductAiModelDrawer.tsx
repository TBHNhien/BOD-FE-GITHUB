"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Cpu, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import {
  AppButton,
  FormDrawer,
  InputField,
  MoneyField,
  SelectField,
  TextareaField,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { invalidateProductAiData } from "../../queries/product-ai.queries";
import {
  productAiModelSchema,
  type ProductAiModelFormValues,
} from "../../schemas/product-ai.schema";
import { createProductAiModel, updateProductAiModel } from "../../services/product-ai.service";
import { PRODUCT_AI_MODEL_STATUS, type ProductAiModel } from "../../types/product-ai.type";
import {
  PRODUCT_AI_MODEL_FORM_DEFAULTS,
  toProductAiModelFormValues,
  toProductAiModelPayload,
} from "../../utils/product-ai.form";

const FORM_ID = "product-ai-model-form";
const CURRENCY_OPTIONS = ["USD", "VND"] as const;

const ModelFormBody = ({
  productId,
  record,
  canEdit,
  onClose,
  onPendingChange,
}: {
  productId: string;
  record: ProductAiModel | null;
  canEdit: boolean;
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}) => {
  const t = useTranslations("products.ai.modelForm");
  const tModels = useTranslations("products.ai.models");
  const tStatus = useTranslations("products.ai.statusLabels");
  const queryClient = useQueryClient();
  const isEdit = record !== null;

  const form = useForm<ProductAiModelFormValues>({
    resolver: zodResolver(productAiModelSchema),
    disabled: !canEdit,
    defaultValues: record ? toProductAiModelFormValues(record) : PRODUCT_AI_MODEL_FORM_DEFAULTS,
  });

  const currency = useWatch({ control: form.control, name: "currency" });
  const currencyOptions = [...new Set([...CURRENCY_OPTIONS, ...(record ? [record.currency] : [])])];

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => {
      const payload = toProductAiModelPayload(values);
      return record
        ? updateProductAiModel(productId, record.id, payload)
        : createProductAiModel(productId, payload);
    },
    successMessage: isEdit ? tModels("updatedSuccess") : tModels("createdSuccess"),
    onSuccess: async () => {
      await invalidateProductAiData(queryClient, productId);
      onClose();
    },
  });

  useEffect(() => onPendingChange(isPending), [isPending, onPendingChange]);

  const statusOptions = [
    PRODUCT_AI_MODEL_STATUS.ACTIVE,
    PRODUCT_AI_MODEL_STATUS.INACTIVE,
    PRODUCT_AI_MODEL_STATUS.DEPRECATED,
  ].map((status) => ({ value: status, label: tStatus(status) }));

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
        <InputField<ProductAiModelFormValues>
          name="name"
          label={t("fields.name")}
          placeholder={t("hints.name")}
          required
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <InputField<ProductAiModelFormValues>
            name="provider"
            label={t("fields.provider")}
            placeholder={t("hints.provider")}
            required
          />
          <InputField<ProductAiModelFormValues>
            name="modelName"
            label={t("fields.modelName")}
            placeholder={t("hints.modelName")}
            required
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField<ProductAiModelFormValues>
            name="status"
            label={t("fields.status")}
            options={statusOptions}
            required
          />
          <InputField<ProductAiModelFormValues>
            name="externalKey"
            label={t("fields.externalKey")}
            helperText={t("hints.externalKey")}
          />
        </div>
        <SelectField<ProductAiModelFormValues>
          name="currency"
          label={t("fields.currency")}
          options={currencyOptions.map((code) => ({ value: code, label: code }))}
          required
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <MoneyField<ProductAiModelFormValues>
            name="inputPricePerMillion"
            label={t("fields.inputPrice")}
            currency={currency}
            maxFractionDigits={6}
            helperText={t("hints.price")}
          />
          <MoneyField<ProductAiModelFormValues>
            name="cachedInputPricePerMillion"
            label={t("fields.cachedInputPrice")}
            currency={currency}
            maxFractionDigits={6}
            helperText={t("hints.price")}
          />
          <MoneyField<ProductAiModelFormValues>
            name="outputPricePerMillion"
            label={t("fields.outputPrice")}
            currency={currency}
            maxFractionDigits={6}
            helperText={t("hints.price")}
          />
        </div>
        <TextareaField<ProductAiModelFormValues>
          name="description"
          label={t("fields.description")}
          placeholder={t("hints.description")}
          rows={3}
        />
      </form>
    </FormProvider>
  );
};

export interface ProductAiModelDrawerProps {
  productId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: ProductAiModel | null;
  canEdit: boolean;
}

export const ProductAiModelDrawer = ({
  productId,
  open,
  onOpenChange,
  record,
  canEdit,
}: ProductAiModelDrawerProps) => {
  const t = useTranslations("products.ai.modelForm");
  const tCommon = useTranslations("common");
  const isEdit = record !== null;
  const [isPending, setPending] = useState(false);

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("editTitle") : t("createTitle")}
      description={isEdit ? t("editDescription") : t("createDescription")}
      icon={<Cpu className="size-4" />}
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
        <ModelFormBody
          key={record?.id ?? "create"}
          productId={productId}
          record={record}
          canEdit={canEdit}
          onClose={() => onOpenChange(false)}
          onPendingChange={setPending}
        />
      )}
    </FormDrawer>
  );
};
