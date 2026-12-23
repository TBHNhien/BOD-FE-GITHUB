"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, Building2, Layers, Plus, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import {
  SAAS_SUBSCRIPTION_STATUSES,
  createSaasSubscription,
  dataEntryQueries,
  deleteSaasSubscription,
  refreshSaasSubscriptions,
  updateSaasSubscription,
  type SaasSubscriptionRecord,
  type SaasSubscriptionStatus,
} from "@/features/data-entry";
import { productQueries } from "@/features/products";
import { saasCategoryQueries } from "@/features/saas-categories";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DatePickerField,
  ErrorState,
  FormDrawer,
  InputField,
  MoneyField,
  RowActionsMenu,
  SectionCard,
  SelectField,
  SkeletonStatus,
  StatusBadge,
  useConfirm,
  type StatusTone,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatVndCompact } from "@/shared/utils/format.utils";
import { crmKeys } from "../queries/crm.queries";
import { formatCrmDate } from "./crm-ui";
import { CrmLinkRowsSkeleton } from "./skeletons/CrmSkeletonParts";

const NONE_VALUE = "__none__";
const FORM_ID = "customer-saas-subscription-form";

const STATUS_TONE: Record<SaasSubscriptionStatus, StatusTone> = {
  NEW: "info",
  ACTIVE: "success",
  RENEWED: "success",
  INACTIVE: "neutral",
  CANCELED: "neutral",
};

const subscriptionFormSchema = z.object({
  productId: z
    .string()
    .trim()
    .refine(
      (value) => value !== "" && value !== NONE_VALUE && /^\d+$/.test(value),
      "Vui lòng chọn sản phẩm MebiOS.",
    ),
  saasCategoryId: z
    .string()
    .refine((value) => /^\d+$/.test(value), "Vui lòng chọn gói dịch vụ MebiOS."),
  mrr: z
    .string()
    .trim()
    .refine((value) => value === "" || (/^\d+(\.\d{1,2})?$/.test(value) && Number(value) >= 0), {
      message: "MRR không hợp lệ.",
    }),
  commissionAmount: z
    .string()
    .trim()
    .refine((value) => value === "" || /^\d{1,17}(\.\d{1,2})?$/.test(value), {
      message: "Hoa hồng không hợp lệ.",
    }),
  startDate: z.string().trim().min(1, "Vui lòng chọn ngày bắt đầu."),
  endDate: z.string().trim().optional(),
  status: z.enum(SAAS_SUBSCRIPTION_STATUSES),
  renewedAt: z.string().trim().optional(),
  notes: z.string().trim().max(2000).optional(),
});

type SubscriptionFormValues = z.infer<typeof subscriptionFormSchema>;

const todayIso = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

interface SubscriptionDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customerId: number;
  customerName: string;
  record: SaasSubscriptionRecord | null;
}

const CustomerSaasSubscriptionDrawer = ({
  open,
  onOpenChange,
  customerId,
  customerName,
  record,
}: SubscriptionDrawerProps) => {
  const t = useTranslations("crm");
  const tEntry = useTranslations("dataEntry");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const isEdit = record !== null;

  const canReadProducts = can("Product.ReadAll");
  const canReadCategories = can("SaasCategory.ReadAll");

  const productsQuery = useQuery({
    ...productQueries.list({ page: 1, pageSize: 100 }),
    enabled: open && canReadProducts,
  });
  const categoriesQuery = useQuery({
    ...saasCategoryQueries.list({ isActive: true }),
    enabled: open && canReadCategories,
  });

  const products = useMemo(() => productsQuery.data?.items ?? [], [productsQuery.data]);
  const categories = useMemo(() => categoriesQuery.data ?? [], [categoriesQuery.data]);

  const form = useForm<SubscriptionFormValues>({
    resolver: zodResolver(subscriptionFormSchema),
    defaultValues: {
      productId: NONE_VALUE,
      saasCategoryId: NONE_VALUE,
      mrr: "",
      commissionAmount: "",
      startDate: todayIso(),
      endDate: "",
      status: "ACTIVE",
      renewedAt: "",
      notes: "",
    },
  });

  useEffect(() => {
    if (!open) return;
    if (record) {
      form.reset({
        productId: record.productId != null ? String(record.productId) : NONE_VALUE,
        saasCategoryId: record.saasCategoryId != null ? String(record.saasCategoryId) : NONE_VALUE,
        mrr: record.mrr != null ? String(record.mrr) : "",
        commissionAmount: record.commissionAmount != null ? String(record.commissionAmount) : "",
        startDate: record.startDate || todayIso(),
        endDate: record.endDate ?? "",
        status: record.status,
        renewedAt: record.renewedAt ?? "",
        notes: record.notes ?? "",
      });
      return;
    }
    form.reset({
      productId: NONE_VALUE,
      saasCategoryId: NONE_VALUE,
      mrr: "",
      commissionAmount: "",
      startDate: todayIso(),
      endDate: "",
      status: "ACTIVE",
      renewedAt: "",
      notes: "",
    });
  }, [form, open, record]);

  const selectedProductId = useWatch({ control: form.control, name: "productId" });
  const selectedCategoryId = useWatch({ control: form.control, name: "saasCategoryId" });

  const numericProductId =
    selectedProductId && selectedProductId !== NONE_VALUE ? Number(selectedProductId) : null;

  const productCategories = useMemo(
    () =>
      numericProductId == null
        ? []
        : categories.filter((category) => category.productId === numericProductId),
    [categories, numericProductId],
  );

  const selectedCategory = useMemo(
    () => productCategories.find((category) => String(category.id) === selectedCategoryId) ?? null,
    [productCategories, selectedCategoryId],
  );

  useEffect(() => {
    if (!selectedCategoryId || selectedCategoryId === NONE_VALUE) return;
    if (numericProductId == null) {
      form.setValue("saasCategoryId", NONE_VALUE, { shouldValidate: true });
      return;
    }
    const matched = categories.find((category) => String(category.id) === selectedCategoryId);
    if (matched && matched.productId !== numericProductId) {
      form.setValue("saasCategoryId", NONE_VALUE, { shouldValidate: true });
    }
  }, [categories, form, numericProductId, selectedCategoryId]);

  useEffect(() => {
    if (!selectedCategory || selectedCategory.monthlyEquivalentPrice == null) return;
    const current = form.getValues("mrr");
    if (current.trim().length > 0 && isEdit) return;
    form.setValue("mrr", String(selectedCategory.monthlyEquivalentPrice), {
      shouldDirty: !isEdit,
    });
  }, [form, isEdit, selectedCategory]);

  const productOptions = useMemo(() => {
    const base = [
      { value: NONE_VALUE, label: tEntry("saas.placeholders.product") },
      ...products.map((product) => ({
        value: String(product.id),
        label: product.name,
      })),
    ];
    if (
      record?.productId != null &&
      !base.some((option) => option.value === String(record.productId))
    ) {
      base.splice(1, 0, {
        value: String(record.productId),
        label: record.productName || `#${record.productId}`,
      });
    }
    return base;
  }, [products, record, tEntry]);

  const categoryOptions = useMemo(() => {
    const base = [
      {
        value: NONE_VALUE,
        label:
          numericProductId == null
            ? tEntry("saas.pickProductFirst")
            : productCategories.length === 0
              ? tEntry("saas.noProductPackages")
              : tEntry("saas.uncategorized"),
      },
      ...productCategories.map((category) => ({
        value: String(category.id),
        label:
          category.price != null
            ? `${category.name} (${category.price === 0 ? tEntry("saas.freeShort") : formatVndCompact(category.price)})`
            : category.name,
      })),
    ];
    if (
      record?.saasCategoryId != null &&
      numericProductId === record.productId &&
      !base.some((option) => option.value === String(record.saasCategoryId))
    ) {
      base.splice(1, 0, {
        value: String(record.saasCategoryId),
        label: record.saasCategoryName ?? `#${record.saasCategoryId}`,
      });
    }
    return base;
  }, [numericProductId, productCategories, record, tEntry]);

  const { submitForm, isPending } = useFormAction({
    form,
    fieldMapping: {
      ProductId: "productId",
      SaasCategoryId: "saasCategoryId",
      Mrr: "mrr",
      CommissionAmount: "commissionAmount",
      StartDate: "startDate",
      EndDate: "endDate",
      Status: "status",
      RenewedAt: "renewedAt",
    },
    action: (values) => {
      const mrrTrimmed = values.mrr.trim();
      const payload = {
        partnerId: customerId,
        productId: Number(values.productId),
        saasCategoryId:
          values.saasCategoryId && values.saasCategoryId !== NONE_VALUE
            ? Number(values.saasCategoryId)
            : null,
        mrr: mrrTrimmed === "" ? null : Number(mrrTrimmed),
        commissionAmount: values.commissionAmount === "" ? null : Number(values.commissionAmount),
        startDate: values.startDate.trim(),
        endDate: values.endDate?.trim() || null,
        status: values.status,
        renewedAt: values.renewedAt?.trim() || null,
        notes: values.notes?.trim() || null,
      };
      return isEdit ? updateSaasSubscription(record.id, payload) : createSaasSubscription(payload);
    },
    successMessage: isEdit
      ? t("customers.saasAttach.updateSuccess")
      : t("customers.saasAttach.createSuccess"),
    onSuccess: async () => {
      await Promise.all([
        refreshSaasSubscriptions(queryClient),
        queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() }),
      ]);
      onOpenChange(false);
    },
  });

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("customers.saasAttach.editTitle") : t("customers.saasAttach.createTitle")}
      description={customerName}
      icon={<Layers className="size-4" aria-hidden />}
      footer={
        <>
          <AppButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton
            type="submit"
            form={FORM_ID}
            loading={isPending}
            leftIcon={<Save className="size-4" />}
          >
            {isEdit ? tCommon("save") : t("customers.saasAttach.submit")}
          </AppButton>
        </>
      }
    >
      <FormProvider {...form}>
        <form
          id={FORM_ID}
          onSubmit={(event) => {
            event.preventDefault();
            submitForm();
          }}
          className="space-y-4"
        >
          <div className="border-border bg-muted/35 flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5">
            <span className="bg-brand-soft text-primary flex size-8 shrink-0 items-center justify-center rounded-lg">
              <Building2 className="size-4" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-muted-foreground text-[11px] font-medium">
                {tEntry("saas.fields.customerName")}
              </p>
              <p className="text-foreground truncate text-sm font-semibold">{customerName}</p>
            </div>
          </div>

          <SelectField<SubscriptionFormValues>
            name="productId"
            tooltip={tTip("subscription.product")}
            label={tEntry("saas.fields.product")}
            required
            options={productOptions}
          />

          {canReadCategories && (
            <SelectField<SubscriptionFormValues>
              name="saasCategoryId"
              tooltip={tTip("subscription.category")}
              label={tEntry("saas.fields.category")}
              required
              options={categoryOptions}
              disabled={numericProductId == null}
            />
          )}

          <MoneyField<SubscriptionFormValues>
            name="mrr"
            tooltip={t("tooltips.mrr")}
            label={tEntry("saas.fields.mrr")}
            placeholder={tEntry("notEnteredPlaceholder")}
            helperText={
              selectedCategory?.monthlyEquivalentPrice != null
                ? tEntry("saas.hints.mrrSuggested", {
                    value: formatVndCompact(selectedCategory.monthlyEquivalentPrice),
                  })
                : undefined
            }
          />

          {Boolean(record?.isClosedWon || record?.commissionAmount) && (
            <MoneyField<SubscriptionFormValues>
              name="commissionAmount"
              tooltip={tTip("subscription.commissionAmount")}
              label={tEntry("saas.fields.commissionAmount")}
              placeholder={tEntry("notEnteredPlaceholder")}
            />
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DatePickerField<SubscriptionFormValues>
              name="startDate"
              tooltip={tTip("subscription.startDate")}
              label={tEntry("saas.fields.startDate")}
              required
            />
            <DatePickerField<SubscriptionFormValues>
              name="endDate"
              tooltip={tTip("subscription.endDate")}
              label={tEntry("saas.fields.endDate")}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SelectField<SubscriptionFormValues>
              name="status"
              tooltip={tTip("subscription.status")}
              label={tEntry("saas.fields.status")}
              required
              options={SAAS_SUBSCRIPTION_STATUSES.map((status) => ({
                value: status,
                label: tEntry(`saas.status.${status}`),
              }))}
            />
            <DatePickerField<SubscriptionFormValues>
              name="renewedAt"
              tooltip={tTip("subscription.renewedAt")}
              label={tEntry("saas.fields.renewedAt")}
            />
          </div>

          <InputField<SubscriptionFormValues>
            name="notes"
            label={tEntry("saas.fields.notes")}
            placeholder={tEntry("saas.placeholders.notes")}
          />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};

interface CustomerSaasSubscriptionsTabProps {
  customerId: number;
  customerName: string;
}

export const CustomerSaasSubscriptionsTab = ({
  customerId,
  customerName,
}: CustomerSaasSubscriptionsTabProps) => {
  const t = useTranslations("crm");
  const tEntry = useTranslations("dataEntry");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const canReadSubs = can("SaasSubscription.ReadAll");
  const canCreateSub = can("SaasSubscription.Create");
  const canUpdateSub = can("SaasSubscription.Update");
  const canDeleteSub = can("SaasSubscription.Delete");

  const [drawer, setDrawer] = useState<{ open: boolean; record: SaasSubscriptionRecord | null }>({
    open: false,
    record: null,
  });

  const subsQuery = useQuery({
    ...dataEntryQueries.subscriptions({ partnerId: customerId }),
    enabled: canReadSubs && customerId > 0,
  });

  const items = subsQuery.data?.items ?? [];

  const handleDelete = (record: SaasSubscriptionRecord) => {
    confirmDestructive({
      title: t("customers.saasAttach.deleteTitle", { product: record.productName }),
      description: t("customers.saasAttach.deleteDescription"),
      onConfirm: async () => {
        const res = await deleteSaasSubscription(record.id);
        if (handleApiResponse(res, { successMessage: t("customers.saasAttach.deleteSuccess") })) {
          await Promise.all([
            refreshSaasSubscriptions(queryClient),
            queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() }),
          ]);
        }
      },
    });
  };

  return (
    <>
      <SectionCard
        title={t("customers.saasSection")}
        titleIcon={Layers}
        headerRight={
          canCreateSub ? (
            <AppButton
              type="button"
              size="sm"
              leftIcon={<Plus className="size-4" />}
              onClick={() => setDrawer({ open: true, record: null })}
            >
              {t("customers.saasAttach.button")}
            </AppButton>
          ) : undefined
        }
      >
        {!canReadSubs ? (
          <p className="text-muted-foreground text-sm">{t("customers.saasAttach.noAccess")}</p>
        ) : subsQuery.isLoading ? (
          <SkeletonStatus label="Đang tải gói MebiOS của khách hàng...">
            <CrmLinkRowsSkeleton rows={3} withSubtitle />
          </SkeletonStatus>
        ) : subsQuery.error ? (
          <ErrorState error={subsQuery.error} onRetry={() => void subsQuery.refetch()} />
        ) : items.length === 0 ? (
          <div className="border-border bg-muted/20 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed px-6 py-8 text-center">
            <span className="bg-brand-soft text-primary flex size-11 items-center justify-center rounded-2xl">
              <Layers className="size-5" aria-hidden />
            </span>
            <p className="text-muted-foreground text-sm">{t("customers.emptySaas")}</p>
            {canCreateSub && (
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                leftIcon={<Plus className="size-4" />}
                onClick={() => setDrawer({ open: true, record: null })}
              >
                {t("customers.saasAttach.button")}
              </AppButton>
            )}
          </div>
        ) : (
          <ul className="divide-border divide-y">
            {items.map((sub) => (
              <li
                key={sub.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {sub.productId != null && can("Product.Read") ? (
                      <Link
                        href={PATHS.PRODUCTS.DETAIL(sub.productId)}
                        className="text-foreground hover:text-primary inline-flex items-center gap-1 text-sm font-bold"
                      >
                        {sub.productName}
                        <ArrowRight className="size-3.5" aria-hidden />
                      </Link>
                    ) : (
                      <span className="text-foreground text-sm font-bold">{sub.productName}</span>
                    )}
                    <StatusBadge tone={sub.saasCategoryName ? "info" : "neutral"}>
                      {sub.saasCategoryName ?? tEntry("saas.uncategorized")}
                    </StatusBadge>
                    <StatusBadge tone={STATUS_TONE[sub.status]}>
                      {tEntry(`saas.status.${sub.status}`)}
                    </StatusBadge>
                  </div>
                  <p className="text-muted-foreground text-xs tabular-nums">
                    {tEntry("saas.fields.startDate")}: {formatCrmDate(sub.startDate)}
                    {sub.endDate ? ` → ${formatCrmDate(sub.endDate)}` : ""}
                    {sub.notes ? ` · ${sub.notes}` : ""}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-foreground text-sm font-extrabold tabular-nums">
                      {sub.mrr != null ? formatVndCompact(sub.mrr) : "—"}
                      {sub.mrr != null && (
                        <span className="text-muted-foreground ml-1 text-xs font-normal">
                          / {t("customers.saasAttach.monthUnit")}
                        </span>
                      )}
                    </p>
                    {sub.mrr != null && (
                      <p className="text-muted-foreground text-[11px] tabular-nums">
                        ARR: {formatVndCompact(sub.mrr * 12)}
                      </p>
                    )}
                  </div>
                  {(canUpdateSub || canDeleteSub) && (
                    <RowActionsMenu
                      onEdit={() => setDrawer({ open: true, record: sub })}
                      readOnly={!canUpdateSub}
                      onDelete={canDeleteSub ? () => handleDelete(sub) : undefined}
                    />
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>

      <CustomerSaasSubscriptionDrawer
        open={drawer.open}
        onOpenChange={(open) => setDrawer((prev) => ({ ...prev, open }))}
        customerId={customerId}
        customerName={customerName}
        record={drawer.record}
      />
    </>
  );
};
