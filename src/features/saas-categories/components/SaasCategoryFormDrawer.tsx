"use client";

import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Layers, Save, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { productQueries } from "@/features/products";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ErrorState,
  FormDrawer,
  InputField,
  MoneyField,
  MultiSelectField,
  SelectField,
  Skeleton,
  SwitchField,
  TextareaField,
} from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { randomInt } from "@/shared/utils/autofill.utils";
import { SAAS_BILLING_CYCLES } from "../constants/saas-category.constants";
import {
  refreshSaasCategoryConsumers,
  saasCategoryQueries,
} from "../queries/saas-category.queries";
import {
  SAAS_CATEGORY_FORM_DEFAULTS,
  SAAS_CATEGORY_FORM_FIELD_MAP,
  previewMonthlyEquivalent,
  saasCategorySchema,
  toSaasCategoryFormValues,
  toSaasCategoryWrite,
  type SaasCategoryFormValues,
} from "../schemas/saas-category.schema";
import { createSaasCategory, updateSaasCategory } from "../services/saas-category.service";
import type { SaasCategoryRecord } from "../types/saas-category.type";

const FORM_ID = "saas-category-form";

const SAMPLE_NAMES = ["Gói Doanh nghiệp", "Gói Khởi nghiệp", "Combo SME (HRM + CRM)"] as const;

export interface SaasCategoryFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: SaasCategoryRecord | null;
}

const SaasCategoryFormBody = ({
  record,
  canEdit,
  onClose,
  onPendingChange,
}: {
  record: SaasCategoryRecord | null;
  canEdit: boolean;
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}) => {
  const t = useTranslations("saasCategories");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const isEdit = record !== null;
  const { can } = usePermissions();
  const canReadProducts = can("Product.ReadAll");

  const detail = useQuery({
    ...saasCategoryQueries.detail(String(record?.id ?? "")),
    enabled: isEdit && can("SaasCategory.Read"),
  });
  const productsQuery = useQuery({
    ...productQueries.list({ page: 1, pageSize: 100 }),
    enabled: canReadProducts,
  });
  const source = detail.data ?? record;

  const form = useForm<SaasCategoryFormValues>({
    resolver: zodResolver(saasCategorySchema),
    disabled: !canEdit,
    defaultValues: source ? toSaasCategoryFormValues(source) : SAAS_CATEGORY_FORM_DEFAULTS,
  });

  const productIds = useWatch({ control: form.control, name: "productIds" });
  const price = useWatch({ control: form.control, name: "price" });
  const billingCycle = useWatch({ control: form.control, name: "billingCycle" });
  useEffect(() => {
    if (detail.data) form.reset(toSaasCategoryFormValues(detail.data), { keepDirtyValues: true });
  }, [detail.data, form]);

  const productOptions = useMemo(
    () =>
      (productsQuery.data?.items ?? []).map((product) => ({
        value: product.id,
        label: product.name,
      })),
    [productsQuery.data],
  );

  const productNameById = (() => {
    const map = new Map<number, string>();
    for (const option of productOptions) map.set(option.value, option.label);
    if (source?.products) {
      for (const linked of source.products) {
        if (!map.has(linked.productId)) map.set(linked.productId, linked.productName);
      }
    }
    return map;
  })();

  const monthlyPreview = previewMonthlyEquivalent(price ?? "", billingCycle);
  const isCombo = (productIds?.length ?? 0) >= 2;
  const shareError =
    form.formState.errors.shareByProductId?.message ??
    form.formState.errors.shareByProductId?.root?.message;

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      isEdit
        ? updateSaasCategory(record.id, toSaasCategoryWrite(values))
        : createSaasCategory(toSaasCategoryWrite(values)),
    fieldMapping: SAAS_CATEGORY_FORM_FIELD_MAP,
    successMessage: isEdit ? t("updatedSuccess") : t("createdSuccess"),
    onSuccess: async () => {
      await refreshSaasCategoryConsumers(queryClient);
      onClose();
    },
  });

  useEffect(() => onPendingChange(isPending), [isPending, onPendingChange]);

  if (isEdit && detail.isError && !record) {
    return <ErrorState error={detail.error} onRetry={() => void detail.refetch()} />;
  }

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
        {isEdit && detail.isPending && detail.fetchStatus === "fetching" && (
          <Skeleton className="h-1 w-full rounded-full" />
        )}
        {ENV.IS_LOCAL && !isEdit && canEdit && (
          <AppButton
            type="button"
            variant="outline"
            leftIcon={<Sparkles className="size-4" />}
            onClick={() =>
              form.reset({
                ...SAAS_CATEGORY_FORM_DEFAULTS,
                name: SAMPLE_NAMES[randomInt(0, SAMPLE_NAMES.length - 1)] ?? SAMPLE_NAMES[0],
                description: "Gói dịch vụ SaaS dùng cho khách hàng trong kỳ báo cáo.",
                price: String(randomInt(2, 12) * 1_000_000),
                billingCycle: "MONTHLY",
                sortOrder: String(randomInt(1, 9)),
                isActive: true,
                productIds: productOptions.slice(0, 1).map((item) => item.value),
                shareByProductId: {},
              })
            }
          >
            {tCommon("autofill")}
          </AppButton>
        )}
        <div className="space-y-1.5">
          <p className="text-foreground text-sm font-medium">{t("fields.code")}</p>
          <p className="text-muted-foreground text-sm">
            {isEdit ? record.code : tCommon("codeAutoGenerated")}
          </p>
        </div>
        <InputField<SaasCategoryFormValues>
          name="name"
          label={t("fields.name")}
          placeholder={t("placeholders.name")}
          required
        />
        <TextareaField<SaasCategoryFormValues>
          name="description"
          label={t("fields.description")}
          placeholder={t("placeholders.description")}
          rows={3}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <MoneyField<SaasCategoryFormValues> name="price" label={t("fields.price")} />
          <SelectField<SaasCategoryFormValues>
            name="billingCycle"
            label={t("fields.billingCycle")}
            options={SAAS_BILLING_CYCLES.map((cycle) => ({
              value: cycle,
              label: t(`billingCycle.${cycle}`),
            }))}
          />
        </div>
        {monthlyPreview !== null && (
          <p className="text-muted-foreground text-xs tabular-nums">
            {t("hints.monthlyEquivalent", { value: formatVndCurrency(monthlyPreview) })}
          </p>
        )}
        {canReadProducts ? (
          <MultiSelectField<SaasCategoryFormValues>
            name="productIds"
            label={t("fields.products")}
            options={productOptions}
            placeholder={t("placeholders.products")}
            helperText={isCombo ? t("hints.combo") : t("hints.products")}
            loading={productsQuery.isLoading}
          />
        ) : (
          <p className="text-muted-foreground text-xs">{t("hints.productsNoAccess")}</p>
        )}
        {isCombo && (
          <div className="space-y-3">
            <p className="text-foreground text-sm font-medium">{t("fields.revenueShare")}</p>
            <p className="text-muted-foreground text-xs">{t("hints.revenueShare")}</p>
            {(productIds ?? []).map((productId) => (
              <InputField<SaasCategoryFormValues>
                key={productId}
                name={`shareByProductId.${productId}`}
                label={productNameById.get(productId) ?? `#${productId}`}
                type="number"
                min={0}
                max={100}
                placeholder={t("placeholders.revenueShare")}
              />
            ))}
            {Boolean(shareError) && (
              <p className="text-destructive text-xs">{String(shareError)}</p>
            )}
          </div>
        )}
        <InputField<SaasCategoryFormValues>
          name="sortOrder"
          label={t("fields.sortOrder")}
          placeholder={t("placeholders.sortOrder")}
        />
        <SwitchField<SaasCategoryFormValues>
          name="isActive"
          label={t("fields.isActive")}
          description={t("hints.isActive")}
        />
      </form>
    </FormProvider>
  );
};

export const SaasCategoryFormDrawer = ({
  open,
  onOpenChange,
  record,
}: SaasCategoryFormDrawerProps) => {
  const t = useTranslations("saasCategories");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const isEdit = record !== null;
  const canEdit = isEdit ? can("SaasCategory.Update") : can("SaasCategory.Create");
  const [isPending, setPending] = useState(false);

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("editTitle") : t("createTitle")}
      description={isEdit ? record.code : t("createDescription")}
      icon={<Layers className="size-4" />}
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
        <SaasCategoryFormBody
          key={record?.id ?? "create"}
          record={record}
          canEdit={canEdit}
          onClose={() => onOpenChange(false)}
          onPendingChange={setPending}
        />
      )}
    </FormDrawer>
  );
};
