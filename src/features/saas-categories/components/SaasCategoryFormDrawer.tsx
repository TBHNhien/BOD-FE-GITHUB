"use client";

import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Layers, Package, Save, Sparkles } from "lucide-react";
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
  SelectField,
  Skeleton,
  SwitchField,
  TextareaField,
} from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { randomInt } from "@/shared/utils/autofill.utils";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { SAAS_BILLING_CYCLES } from "../constants/saas-category.constants";
import {
  refreshSaasCategoryConsumers,
  saasCategoryQueries,
} from "../queries/saas-category.queries";
import {
  SAAS_CATEGORY_FORM_DEFAULTS,
  SAAS_CATEGORY_FORM_FIELD_MAP,
  SAAS_PACKAGE_PRODUCT_NONE,
  previewMonthlyEquivalent,
  saasCategorySchema,
  toSaasCategoryFormValues,
  toSaasCategoryWrite,
  type SaasCategoryFormValues,
} from "../schemas/saas-category.schema";
import { createSaasCategory, updateSaasCategory } from "../services/saas-category.service";
import type { SaasCategoryRecord } from "../types/saas-category.type";

const FORM_ID = "saas-category-form";

const QUICK_TIER_PRESETS = [
  { name: "Free", price: "0" },
  { name: "Basic", price: "" },
  { name: "Plus", price: "" },
  { name: "Pro", price: "" },
  { name: "Enterprise", price: "" },
] as const;

export interface LockedSaasProduct {
  id: number;
  name: string;
  code?: string;
}

export interface SaasCategoryFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: SaasCategoryRecord | null;
  /** Cố định sản phẩm khi mở ngay trong trang Chi Tiết Sản Phẩm. */
  lockedProduct?: LockedSaasProduct;
  /** Thứ tự gợi ý cho gói mới (VD: số gói hiện tại + 1). */
  defaultSortOrder?: number;
  onSaved?: (record: SaasCategoryRecord | null) => void;
  /** Chế độ lưu tạm (màn tạo sản phẩm): không gọi API, trả giá trị form cho nơi gọi. */
  draft?: SaasCategoryDraftMode;
}

export interface SaasCategoryDraftMode {
  values?: SaasCategoryFormValues;
  onSave: (values: SaasCategoryFormValues) => void;
}

const SaasCategoryFormBody = ({
  record,
  lockedProduct,
  defaultSortOrder = 0,
  canEdit,
  onClose,
  onSaved,
  onPendingChange,
  draft,
}: {
  record: SaasCategoryRecord | null;
  lockedProduct?: LockedSaasProduct;
  defaultSortOrder?: number;
  canEdit: boolean;
  onClose: () => void;
  onSaved?: (record: SaasCategoryRecord | null) => void;
  onPendingChange: (pending: boolean) => void;
  draft?: SaasCategoryDraftMode;
}) => {
  const t = useTranslations("saasCategories");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();
  const isEdit = record !== null;
  const { can } = usePermissions();
  const canReadProducts = !lockedProduct && can("Product.ReadAll");

  const detail = useQuery({
    ...saasCategoryQueries.detail(String(record?.id ?? "")),
    enabled: isEdit && can("SaasCategory.Read"),
  });
  const productsQuery = useQuery({
    ...productQueries.list({ page: 1, pageSize: 100 }),
    enabled: canReadProducts,
  });
  const source = detail.data ?? record;

  const initialDefaults: SaasCategoryFormValues = draft?.values
    ? draft.values
    : source
      ? toSaasCategoryFormValues(source)
      : {
          ...SAAS_CATEGORY_FORM_DEFAULTS,
          productId: lockedProduct ? String(lockedProduct.id) : SAAS_PACKAGE_PRODUCT_NONE,
          sortOrder: String(Math.max(0, defaultSortOrder)),
        };

  const form = useForm<SaasCategoryFormValues>({
    resolver: zodResolver(saasCategorySchema),
    disabled: !canEdit,
    defaultValues: initialDefaults,
  });

  const price = useWatch({ control: form.control, name: "price" });
  const billingCycle = useWatch({ control: form.control, name: "billingCycle" });
  const currentName = useWatch({ control: form.control, name: "name" });

  useEffect(() => {
    if (detail.data) form.reset(toSaasCategoryFormValues(detail.data), { keepDirtyValues: true });
  }, [detail.data, form]);

  const productOptions = useMemo(() => {
    const base = [
      { value: SAAS_PACKAGE_PRODUCT_NONE, label: t("placeholders.product") },
      ...(productsQuery.data?.items ?? []).map((product) => ({
        value: String(product.id),
        label: product.code ? `${product.name} (${product.code})` : product.name,
      })),
    ];
    if (
      source &&
      source.productId > 0 &&
      !base.some((opt) => opt.value === String(source.productId))
    ) {
      base.splice(1, 0, {
        value: String(source.productId),
        label: source.productName || `#${source.productId}`,
      });
    }
    return base;
  }, [productsQuery.data, source, t]);

  const monthlyPreview = previewMonthlyEquivalent(price ?? "", billingCycle);

  const { submitForm, isPending } = useFormAction({
    form,
    action: async (values) => {
      if (draft) {
        draft.onSave(values);
        return { result: true, statusCode: 200, message: "", data: null };
      }
      return isEdit
        ? updateSaasCategory(record.id, toSaasCategoryWrite(values))
        : createSaasCategory(toSaasCategoryWrite(values));
    },
    fieldMapping: SAAS_CATEGORY_FORM_FIELD_MAP,
    successMessage: draft ? undefined : isEdit ? t("updatedSuccess") : t("createdSuccess"),
    onSuccess: async (saved) => {
      if (!draft) await refreshSaasCategoryConsumers(queryClient);
      onSaved?.(saved ?? null);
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
        className="space-y-4"
      >
        {isEdit && detail.isPending && detail.fetchStatus === "fetching" && (
          <Skeleton className="h-1 w-full rounded-full" />
        )}

        {ENV.IS_LOCAL && !isEdit && canEdit && (
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            leftIcon={<Sparkles className="size-4" />}
            onClick={() => {
              const preset = QUICK_TIER_PRESETS[randomInt(0, QUICK_TIER_PRESETS.length - 1)]!;
              const firstProductId = lockedProduct
                ? String(lockedProduct.id)
                : (productsQuery.data?.items?.[0]?.id?.toString() ?? SAAS_PACKAGE_PRODUCT_NONE);
              form.reset({
                ...SAAS_CATEGORY_FORM_DEFAULTS,
                productId: firstProductId,
                name: preset.name,
                description: `Gói ${preset.name} dành cho khách hàng MebiOS.`,
                price: preset.price || String(randomInt(2, 15) * 1_000_000),
                billingCycle: "MONTHLY",
                sortOrder: String(Math.max(0, defaultSortOrder)),
                isActive: true,
              });
            }}
          >
            {tCommon("autofill")}
          </AppButton>
        )}

        {/* Sản phẩm sở hữu gói */}
        {lockedProduct ? (
          <div className="border-border bg-muted/35 flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5">
            <span className="bg-brand-soft text-primary flex size-8 shrink-0 items-center justify-center rounded-lg">
              <Package className="size-4" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-muted-foreground text-[11px] font-medium">{t("fields.product")}</p>
              <p className="text-foreground truncate text-sm font-semibold">
                {lockedProduct.name}
                {lockedProduct.code ? (
                  <span className="text-muted-foreground ml-1.5 font-mono text-xs font-normal">
                    ({lockedProduct.code})
                  </span>
                ) : null}
              </p>
            </div>
          </div>
        ) : canReadProducts ? (
          <SelectField<SaasCategoryFormValues>
            name="productId"
            label={t("fields.product")}
            required
            options={productOptions}
          />
        ) : (
          <p className="text-muted-foreground text-xs">{t("hints.productsNoAccess")}</p>
        )}

        {/* Gợi ý nhanh tên gói phổ biến khi tạo mới */}
        {!isEdit && canEdit && (
          <div className="space-y-1.5">
            <p className="text-muted-foreground text-xs font-medium">{t("quickPresets")}</p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_TIER_PRESETS.map((preset) => {
                const selected = currentName.trim().toLowerCase() === preset.name.toLowerCase();
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => {
                      form.setValue("name", preset.name, {
                        shouldValidate: true,
                        shouldDirty: true,
                      });
                      if (preset.price !== "") {
                        form.setValue("price", preset.price, {
                          shouldValidate: true,
                          shouldDirty: true,
                        });
                      }
                    }}
                    className={
                      selected
                        ? "border-primary bg-primary text-primary-foreground cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors"
                        : "border-border bg-background text-foreground hover:border-primary/50 hover:bg-brand-soft/40 cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors"
                    }
                  >
                    {preset.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <InputField<SaasCategoryFormValues>
          name="name"
          label={t("fields.name")}
          placeholder={t("placeholders.name")}
          required
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <MoneyField<SaasCategoryFormValues>
            name="price"
            tooltip={tTip("catalog.packagePrice")}
            placeholder={tPh("money")}
            label={t("fields.price")}
          />
          <SelectField<SaasCategoryFormValues>
            name="billingCycle"
            tooltip={tTip("catalog.packageBillingCycle")}
            label={t("fields.billingCycle")}
            options={SAAS_BILLING_CYCLES.map((cycle) => ({
              value: cycle,
              label: t(`billingCycle.${cycle}`),
            }))}
          />
        </div>
        {monthlyPreview !== null && (
          <p className="text-muted-foreground -mt-2 text-xs tabular-nums">
            {monthlyPreview === 0
              ? t("freePlanLabel")
              : t("hints.monthlyEquivalent", { value: formatVndCurrency(monthlyPreview) })}
          </p>
        )}

        <TextareaField<SaasCategoryFormValues>
          name="description"
          label={t("fields.description")}
          placeholder={t("placeholders.description")}
          rows={3}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField<SaasCategoryFormValues>
            name="sortOrder"
            tooltip={tTip("catalog.sortOrder")}
            label={t("fields.sortOrder")}
            placeholder={t("placeholders.sortOrder")}
          />
          {isEdit && (
            <div className="space-y-1.5">
              <p className="text-foreground text-sm font-medium">{t("fields.code")}</p>
              <p className="border-border bg-muted/40 text-muted-foreground flex h-9 items-center rounded-xl border px-3 font-mono text-xs">
                {record.code}
              </p>
            </div>
          )}
        </div>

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
  lockedProduct,
  defaultSortOrder = 0,
  onSaved,
  draft,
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
      description={
        isEdit
          ? record.code
          : lockedProduct
            ? t("createForProductDescription", { product: lockedProduct.name })
            : t("createDescription")
      }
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
          key={`${record?.id ?? "create"}-${lockedProduct?.id ?? "any"}`}
          record={record}
          lockedProduct={lockedProduct}
          defaultSortOrder={defaultSortOrder}
          canEdit={canEdit}
          onClose={() => onOpenChange(false)}
          onSaved={onSaved}
          onPendingChange={setPending}
          draft={draft}
        />
      )}
    </FormDrawer>
  );
};
