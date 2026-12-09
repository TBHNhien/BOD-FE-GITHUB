"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useInfiniteQuery, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Check,
  CheckCircle2,
  Coins,
  Layers,
  PenLine,
  Plus,
  Repeat,
  ServerCog,
  X,
  XCircle,
  Zap,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { CustomerFormDrawer } from "@/features/crm";
import { partnerKeys, partnerQueries } from "@/features/partners";
import { productQueries } from "@/features/products";
import { saasCategoryQueries, type SaasCategoryRecord } from "@/features/saas-categories";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DataListView,
  DatePickerField,
  DetailFormSkeleton,
  ErrorState,
  FilterSelect,
  InputField,
  KpiTile,
  MoneyField,
  RowActionsMenu,
  SectionCard,
  SelectField,
  StatusBadge,
  TableSkeleton,
  TruncatedText,
  useConfirm,
  type StatusTone,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatDisplayDate, formatDisplayDateTime } from "@/shared/utils/date.utils";
import { formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import { SAAS_SUBSCRIPTION_STATUSES } from "../constants/data-entry.constants";
import {
  dataEntryQueries,
  refreshSaasCostsMonth,
  refreshSaasSubscriptions,
} from "../queries/data-entry.queries";
import {
  EMPTY_SAAS_COSTS_FORM,
  SAAS_CATEGORY_NONE,
  SAAS_PARTNER_NONE,
  SAAS_PRODUCT_NONE,
  saasCostsFormSchema,
  saasSubscriptionRowSchema,
  toSaasCostsFormValues,
  toSaasCostsUpsertPayload,
  toSaasSubscriptionFormValues,
  toSaasSubscriptionPayload,
  type SaasCostsFormValues,
  type SaasSubscriptionFormValues,
} from "../schemas/data-entry.schema";
import {
  createSaasSubscription,
  deleteSaasSubscription,
  saveSaasCostsMonth,
  updateSaasSubscription,
} from "../services/data-entry.service";
import type {
  ActiveTabController,
  SaasPlanTier,
  SaasSubscriptionRecord,
  SaasSubscriptionStatus,
} from "../types/data-entry.type";
import {
  buildSaasCostsAutofill,
  buildSaasSubscriptionAutofill,
} from "../utils/data-entry.autofill";
import {
  canonicalToNullableNumber,
  formatShortMonthLabel,
  nullableNumberToCanonical,
  shiftYearMonth,
  sumNullable,
  toPeriodStart,
} from "../utils/data-entry.utils";
import { AuditStampBar, ClearCardButton } from "./AuditStampBar";
import { applyPreviousMonthValues } from "./copy-previous-month";
import { DataEntryNumericField } from "./DataEntryNumericField";
import { useFastEntryForm } from "./use-fast-entry-form";

interface SaasTabProps {
  month: string;
  canCreate: boolean;
  canUpdate: boolean;
  canDelete: boolean;
  onRegisterController: (controller: ActiveTabController | null) => void;
}

const SAAS_COST_KEYS = ["infrastructure", "support", "rnd", "other"] as const;
const CREATE_CUSTOMER_VALUE = "__create_customer__";

const SUB_STATUS_TONE: Record<SaasSubscriptionStatus, StatusTone> = {
  ACTIVE: "success",
  CANCELED: "neutral",
};

const TIER_TONE: Record<SaasPlanTier, StatusTone> = {
  STARTER: "neutral",
  PRO: "info",
  ENTERPRISE: "warning",
};

const subscriptionBadgeText = (
  record: SaasSubscriptionRecord,
  tierText: (tier: SaasPlanTier) => string,
  uncategorized: string,
): string => {
  if (record.saasCategoryName) return record.saasCategoryName;
  if (record.planTier) return tierText(record.planTier);
  return uncategorized;
};

const subscriptionTierTone = (record: SaasSubscriptionRecord): StatusTone => {
  if (record.saasCategoryName) return "info";
  if (record.planTier) return TIER_TONE[record.planTier];
  return "neutral";
};

interface ProductOption {
  id: number;
  name: string;
}

interface PartnerOption {
  id: number;
  name: string;
  code?: string;
}

interface SubscriptionRowEditorProps {
  record: SaasSubscriptionRecord | null;
  defaultStartDate: string;
  focusKey: string;
  products: readonly ProductOption[];
  categories: readonly SaasCategoryRecord[];
  partners: readonly PartnerOption[];
  partnersHasMore?: boolean;
  partnersLoadingMore?: boolean;
  onLoadMorePartners?: () => void;
  productsHasMore?: boolean;
  productsLoadingMore?: boolean;
  onLoadMoreProducts?: () => void;
  canPickCategory: boolean;
  canPickPartner: boolean;
  canCreateCustomer: boolean;
  onClose: () => void;
  onSavedCreateNext?: () => void;
}

const withRetiredOption = (
  options: { value: string; label: string }[],
  value: string | null | undefined,
  label: string | null | undefined,
  retiredLabel: (name: string) => string,
) => {
  if (!value || options.some((option) => option.value === value)) return options;
  return [options[0]!, { value, label: retiredLabel(label ?? value) }, ...options.slice(1)];
};

const SubscriptionRowEditor = ({
  record,
  defaultStartDate,
  focusKey,
  products,
  categories,
  partners,
  partnersHasMore = false,
  partnersLoadingMore = false,
  onLoadMorePartners,
  productsHasMore = false,
  productsLoadingMore = false,
  onLoadMoreProducts,
  canPickCategory,
  canPickPartner,
  canCreateCustomer,
  onClose,
  onSavedCreateNext,
}: SubscriptionRowEditorProps) => {
  const t = useTranslations("dataEntry");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const isEdit = record !== null;
  const [customerDrawerOpen, setCustomerDrawerOpen] = useState(false);
  const lastPartnerIdRef = useRef(
    record?.partnerId != null ? String(record.partnerId) : SAAS_PARTNER_NONE,
  );

  const form = useForm<SaasSubscriptionFormValues>({
    resolver: zodResolver(saasSubscriptionRowSchema),
    defaultValues: toSaasSubscriptionFormValues(record, defaultStartDate),
  });

  const selectedPartnerId = useWatch({ control: form.control, name: "partnerId" });
  useEffect(() => {
    if (selectedPartnerId && selectedPartnerId !== CREATE_CUSTOMER_VALUE) {
      lastPartnerIdRef.current = selectedPartnerId;
    }
  }, [selectedPartnerId]);

  const selectedCategoryId = useWatch({ control: form.control, name: "saasCategoryId" });
  const selectedCategory = useMemo(
    () => categories.find((category) => String(category.id) === selectedCategoryId) ?? null,
    [categories, selectedCategoryId],
  );

  const categoryMode = useMemo(() => {
    if (!selectedCategoryId || selectedCategoryId === SAAS_CATEGORY_NONE) return "custom" as const;
    if (!selectedCategory) {
      if (record?.isCombo) return "combo" as const;
      if ((record?.products?.length ?? 0) === 0 && record?.productId) return "generic" as const;
      return "single" as const;
    }
    const count = selectedCategory.products?.length ?? 0;
    if (selectedCategory.isCombo || count >= 2) return "combo" as const;
    if (count === 1) return "single" as const;
    return "generic" as const;
  }, [record, selectedCategory, selectedCategoryId]);

  const productRequired = categoryMode === "custom" || categoryMode === "generic";
  const linkedCategoryProducts = (() => {
    if (selectedCategory?.products && selectedCategory.products.length > 0) {
      return selectedCategory.products;
    }
    if (record?.products && record.products.length > 0) {
      return record.products;
    }
    if (categoryMode === "single" && record?.productId != null) {
      return [
        {
          productId: record.productId,
          productCode: "",
          productName: record.productName ?? `#${record.productId}`,
          revenueSharePercent: 100,
        },
      ];
    }
    return [];
  })();

  useEffect(() => {
    if (categoryMode === "combo") {
      form.setValue("productId", SAAS_PRODUCT_NONE, { shouldValidate: true });
      return;
    }
    if (categoryMode === "single") {
      const only = selectedCategory?.products?.[0]?.productId ?? record?.productId ?? null;
      if (only != null) {
        form.setValue("productId", String(only), { shouldValidate: true });
      }
    }
  }, [categoryMode, form, record?.productId, selectedCategory]);

  useEffect(() => {
    if (!selectedCategory) return;
    if (selectedCategory.monthlyEquivalentPrice == null) return;
    const current = form.getValues("mrr");
    if (current.trim().length > 0 && isEdit) return;
    form.setValue("mrr", String(selectedCategory.monthlyEquivalentPrice), {
      shouldDirty: !isEdit,
    });
  }, [form, isEdit, selectedCategory]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => {
      if (productRequired && (!values.productId || values.productId === SAAS_PRODUCT_NONE)) {
        return Promise.resolve({
          result: false as const,
          data: null,
          message: t("saas.hints.productRequired"),
          statusCode: 400,
          errors: [{ field: "productId", message: t("saas.hints.productRequired") }],
        });
      }

      const payload = toSaasSubscriptionPayload({
        ...values,
        productId: categoryMode === "combo" ? SAAS_PRODUCT_NONE : values.productId,
      });

      return isEdit ? updateSaasSubscription(record.id, payload) : createSaasSubscription(payload);
    },
    successMessage: isEdit ? t("saas.updatedSuccess") : t("saas.createdSuccess"),
    onSuccess: async () => {
      await refreshSaasSubscriptions(queryClient);
      if (!isEdit && onSavedCreateNext) {
        onSavedCreateNext();
      } else {
        onClose();
      }
    },
  });

  const { formRef, handleKeyDown } = useFastEntryForm({
    focusKey,
    ready: true,
    onSubmit: submitForm,
  });

  const partnerOptions = withRetiredOption(
    [
      { value: SAAS_PARTNER_NONE, label: t("saas.placeholders.customerName") },
      ...partners.map((partner) => ({
        value: String(partner.id),
        label: partner.code ? `${partner.name} (${partner.code})` : partner.name,
      })),
    ],
    record?.partnerId ? String(record.partnerId) : null,
    record?.partnerName ?? record?.customerName,
    (name) => t("saas.partnerRetired", { name }),
  );

  const categoryOptions = withRetiredOption(
    [
      { value: SAAS_CATEGORY_NONE, label: t("saas.uncategorized") },
      ...categories.map((category) => ({
        value: String(category.id),
        label: category.isCombo ? `${category.name} · Combo` : category.name,
      })),
    ],
    record?.saasCategoryId ? String(record.saasCategoryId) : null,
    record?.saasCategoryName ?? record?.saasCategoryCode,
    (name) => t("saas.categoryRetired", { name }),
  );

  const productOptions = withRetiredOption(
    [
      { value: SAAS_PRODUCT_NONE, label: t("saas.placeholders.product") },
      ...products.map((product) => ({ value: String(product.id), label: product.name })),
    ],
    record?.productId ? String(record.productId) : null,
    record?.productName,
    (name) => t("saas.productRetired", { name }),
  );

  return (
    <>
      <FormProvider {...form}>
        <form
          ref={formRef}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              event.stopPropagation();
              onClose();
              return;
            }
            handleKeyDown(event);
          }}
          onSubmit={(event) => {
            event.preventDefault();
            event.stopPropagation();
            submitForm();
          }}
          className="bg-brand-soft/40 space-y-3 px-4 py-3.5"
        >
          <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {canPickPartner ? (
              <SelectField<SaasSubscriptionFormValues>
                name="partnerId"
                label={t("saas.fields.customerName")}
                required
                options={partnerOptions}
                pinnedOption={
                  canCreateCustomer
                    ? { value: CREATE_CUSTOMER_VALUE, label: `+ ${t("saas.createCustomer")}` }
                    : undefined
                }
                hasMore={partnersHasMore}
                isLoadingMore={partnersLoadingMore}
                loadingMoreLabel={tCommon("loading")}
                onLoadMore={onLoadMorePartners}
                onValueChange={(value) => {
                  if (value !== CREATE_CUSTOMER_VALUE) return;
                  form.setValue("partnerId", lastPartnerIdRef.current || SAAS_PARTNER_NONE, {
                    shouldValidate: true,
                  });
                  setCustomerDrawerOpen(true);
                }}
              />
            ) : (
              <p className="text-muted-foreground text-xs sm:col-span-2">
                {t("saas.hints.partnerNoAccess")}
              </p>
            )}
            {canPickCategory && (
              <SelectField<SaasSubscriptionFormValues>
                name="saasCategoryId"
                label={t("saas.fields.category")}
                options={categoryOptions}
              />
            )}
            {categoryMode === "combo" || categoryMode === "single" ? (
              <div className="space-y-1.5">
                <p className="text-foreground text-sm font-medium">{t("saas.fields.product")}</p>
                <div className="flex min-h-9 flex-wrap items-center gap-1.5">
                  {categoryMode === "combo" && (
                    <StatusBadge tone="info">{t("saas.comboBadge")}</StatusBadge>
                  )}
                  {linkedCategoryProducts.map((product) => {
                    const share = categoryMode === "single" ? 100 : product.revenueSharePercent;
                    return (
                      <StatusBadge key={product.productId} tone="neutral">
                        {product.productName}
                        {share != null ? ` · ${share}%` : ""}
                      </StatusBadge>
                    );
                  })}
                </div>
              </div>
            ) : (
              <SelectField<SaasSubscriptionFormValues>
                name="productId"
                label={t("saas.fields.product")}
                required={productRequired}
                options={productOptions}
                hasMore={productsHasMore}
                isLoadingMore={productsLoadingMore}
                loadingMoreLabel={tCommon("loading")}
                onLoadMore={onLoadMoreProducts}
              />
            )}
            <MoneyField<SaasSubscriptionFormValues>
              name="mrr"
              label={t("saas.fields.mrr")}
              placeholder={t("notEnteredPlaceholder")}
              helperText={
                selectedCategory?.monthlyEquivalentPrice != null
                  ? t("saas.hints.mrrSuggested", {
                      value: formatVndCurrency(selectedCategory.monthlyEquivalentPrice),
                    })
                  : undefined
              }
            />
            <DatePickerField<SaasSubscriptionFormValues>
              name="startDate"
              label={t("saas.fields.startDate")}
              required
            />
            <DatePickerField<SaasSubscriptionFormValues>
              name="endDate"
              label={t("saas.fields.endDate")}
            />
            <SelectField<SaasSubscriptionFormValues>
              name="status"
              label={t("saas.fields.status")}
              required
              options={SAAS_SUBSCRIPTION_STATUSES.map((s) => ({
                value: s,
                label: t(`saas.status.${s}`),
              }))}
            />
            <DatePickerField<SaasSubscriptionFormValues>
              name="renewedAt"
              label={t("saas.fields.renewedAt")}
            />
            <div className="sm:col-span-2 xl:col-span-4">
              <InputField<SaasSubscriptionFormValues>
                name="notes"
                label={t("saas.fields.notes")}
                placeholder={t("saas.placeholders.notes")}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2">
            {!isEdit && (
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                className="mr-auto"
                disabled={isPending}
                leftIcon={<Zap className="text-warning size-3.5" />}
                onClick={() =>
                  form.reset(
                    buildSaasSubscriptionAutofill(defaultStartDate, {
                      partner: partners[0],
                      product: products[0],
                      category: categories[0],
                    }),
                    { keepDefaultValues: false },
                  )
                }
              >
                {tCommon("autofill")}
              </AppButton>
            )}
            <AppButton
              type="button"
              variant="outline"
              size="sm"
              disabled={isPending}
              leftIcon={<X className="size-3.5" />}
              onClick={onClose}
            >
              {tCommon("cancel")}
            </AppButton>
            <AppButton
              type="submit"
              size="sm"
              loading={isPending}
              leftIcon={<Check className="size-3.5" />}
            >
              {isEdit ? tCommon("save") : t("plannedExpenses.actions.saveRow")}
            </AppButton>
          </div>
        </form>
      </FormProvider>
      {canCreateCustomer && (
        <CustomerFormDrawer
          open={customerDrawerOpen}
          onOpenChange={setCustomerDrawerOpen}
          redirectOnCreate={false}
          onSaved={(data) => {
            void queryClient.invalidateQueries({ queryKey: partnerKeys.all });
            if (data?.id) {
              form.setValue("partnerId", String(data.id), {
                shouldValidate: true,
                shouldDirty: true,
              });
            }
          }}
        />
      )}
    </>
  );
};

export const SaasTab = ({
  month,
  canCreate,
  canUpdate,
  canDelete,
  onRegisterController,
}: SaasTabProps) => {
  const t = useTranslations("dataEntry");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const canWrite = canCreate || canUpdate;
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draftKey, setDraftKey] = useState<number | null>(null);
  const draftSeq = useRef(0);

  const canReadProducts = can("Product.ReadAll");
  const canReadCategories = can("SaasCategory.ReadAll");
  const canReadPartners = can("Partner.ReadAll");
  const canCreateCustomer = can("CrmCustomer.Create");
  const productsQuery = useInfiniteQuery({
    ...productQueries.options(),
    enabled: canReadProducts,
  });
  const categoryQuery = useQuery({
    ...saasCategoryQueries.list({ isActive: true }),
    enabled: canReadCategories,
  });
  const partnersQuery = useInfiniteQuery({
    ...partnerQueries.activeOptions(),
    enabled: canReadPartners,
  });
  const productOptions = useMemo<ProductOption[]>(() => {
    const items = (productsQuery.data?.pages ?? []).flatMap((page) => page.items);
    return [...new Map(items.map((product) => [product.id, product])).values()].map((product) => ({
      id: product.id,
      name: product.name,
    }));
  }, [productsQuery.data]);
  const loadMoreProducts = useCallback(() => {
    if (!productsQuery.hasNextPage || productsQuery.isFetchingNextPage) return;
    void productsQuery.fetchNextPage();
  }, [productsQuery]);
  const categoryOptions = useMemo<SaasCategoryRecord[]>(
    () => categoryQuery.data ?? [],
    [categoryQuery.data],
  );
  const partnerOptions = useMemo<PartnerOption[]>(() => {
    const items = (partnersQuery.data?.pages ?? []).flatMap((page) => page.items);
    return [...new Map(items.map((partner) => [partner.id, partner])).values()].map((partner) => ({
      id: partner.id,
      name: partner.name,
      code: partner.code,
    }));
  }, [partnersQuery.data]);
  const loadMorePartners = useCallback(() => {
    if (!partnersQuery.hasNextPage || partnersQuery.isFetchingNextPage) return;
    void partnersQuery.fetchNextPage();
  }, [partnersQuery]);

  const subsQuery = useQuery(dataEntryQueries.subscriptions({ status: statusFilter || undefined }));
  const costsQuery = useQuery(dataEntryQueries.saasCosts(month));

  const subs = useMemo(() => subsQuery.data?.items ?? [], [subsQuery.data]);
  const costRecord = costsQuery.data;
  const prevCost = costRecord?.previousMonth ?? null;
  const prevMonthLabel = formatShortMonthLabel(shiftYearMonth(month, -1));

  const costForm = useForm<SaasCostsFormValues>({
    resolver: zodResolver(saasCostsFormSchema),
    defaultValues: EMPTY_SAAS_COSTS_FORM,
    disabled: !canWrite,
  });

  useEffect(() => {
    if (!costRecord) return;
    costForm.reset(toSaasCostsFormValues(costRecord));
  }, [costForm, costRecord]);

  const { submitForm: submitCosts, isPending: isSavingCosts } = useFormAction({
    form: costForm,
    action: (values) => saveSaasCostsMonth(month, toSaasCostsUpsertPayload(month, values)),
    successMessage: t("saas.costsSavedSuccess", { month: formatShortMonthLabel(month) }),
    onSuccess: (saved) => {
      costForm.reset(toSaasCostsFormValues(saved));
      void refreshSaasCostsMonth(queryClient, month);
    },
  });

  const { formRef: costFormRef, handleKeyDown: handleCostKeyDown } = useFastEntryForm({
    focusKey: `saas-costs-${month}`,
    ready: Boolean(costRecord),
    disabled: !canWrite,
    onSubmit: submitCosts,
  });

  const watchedCosts = useWatch({ control: costForm.control });
  const liveCost = useMemo(() => {
    const infrastructure = canonicalToNullableNumber(watchedCosts.infrastructure ?? "");
    const support = canonicalToNullableNumber(watchedCosts.support ?? "");
    const rnd = canonicalToNullableNumber(watchedCosts.rnd ?? "");
    const other = canonicalToNullableNumber(watchedCosts.other ?? "");
    return { total: sumNullable([infrastructure, support, rnd, other]) };
  }, [watchedCosts]);

  const subKpis = useMemo(() => {
    const activeSubs = subs.filter((s) => s.status === "ACTIVE");
    const canceledSubs = subs.filter((s) => s.status === "CANCELED");
    const activeMrr = activeSubs.reduce((sum, s) => sum + (s.mrr ?? 0), 0);
    return {
      activeMrr,
      activeArr: activeMrr * 12,
      activeCount: activeSubs.length,
      canceledCount: canceledSubs.length,
    };
  }, [subs]);

  const hasPreviousMonthData = useMemo(() => {
    if (!prevCost) return false;
    return [prevCost.infrastructure, prevCost.support, prevCost.rnd, prevCost.other].some(
      (v) => v !== null,
    );
  }, [prevCost]);

  const handleCopyPrevious = useCallback(() => {
    const prevValues = prevCost
      ? {
          infrastructure: nullableNumberToCanonical(prevCost.infrastructure),
          support: nullableNumberToCanonical(prevCost.support),
          rnd: nullableNumberToCanonical(prevCost.rnd),
          other: nullableNumberToCanonical(prevCost.other),
        }
      : null;

    applyPreviousMonthValues({
      form: costForm,
      prevValues,
      prevMonthLabel,
      confirmDestructive,
      messages: {
        empty: t("copyPrevEmpty", { month: prevMonthLabel }),
        confirmTitle: t("copyPrevConfirmTitle"),
        confirmDescription: t("copyPrevConfirmDescription"),
        confirmOverwrite: t("copyPrevOverwrite"),
        cancel: tCommon("cancel"),
        filledEmptyOnly: (count) => t("copyPrevFilledEmptyOnly", { count, month: prevMonthLabel }),
        copiedAll: t("copyPrevCopied", { month: prevMonthLabel }),
      },
    });
  }, [confirmDestructive, costForm, prevCost, prevMonthLabel, t, tCommon]);

  const isCostDirty = costForm.formState.isDirty;
  const isRowDirty = editingId !== null || draftKey !== null;
  const isDirty = isCostDirty || isRowDirty;
  const lastSavedAt = costRecord?.updatedAt ?? null;
  const updatedBy = costRecord?.updatedBy ?? null;

  useEffect(() => {
    onRegisterController({
      isDirty,
      isSaving: isSavingCosts,
      canSave: canWrite && isCostDirty && !isSavingCosts,
      hasPreviousMonthData,
      lastSavedAt,
      updatedBy,
      save: submitCosts,
      copyFromPrevious: handleCopyPrevious,
    });
  }, [
    canWrite,
    handleCopyPrevious,
    hasPreviousMonthData,
    isCostDirty,
    isDirty,
    isSavingCosts,
    lastSavedAt,
    onRegisterController,
    submitCosts,
    updatedBy,
  ]);

  const openNewDraft = useCallback(() => {
    setEditingId(null);
    draftSeq.current += 1;
    setDraftKey(draftSeq.current);
  }, []);

  const customerLabel = (record: SaasSubscriptionRecord) =>
    record.partnerName ?? record.customerName;

  const productLabel = (record: SaasSubscriptionRecord) => {
    if (record.isCombo && record.products.length > 0) {
      return record.products.map((product) => product.productName).join(" · ");
    }
    return record.productName;
  };

  const requestDelete = (record: SaasSubscriptionRecord) =>
    confirmDestructive({
      title: t("saas.deleteTitle", { customer: customerLabel(record) }),
      description: t("saas.deleteDescription"),
      onConfirm: async () => {
        const res = await deleteSaasSubscription(record.id);
        if (handleApiResponse(res, { successMessage: t("saas.deletedSuccess") })) {
          await refreshSaasSubscriptions(queryClient);
        }
      },
    });

  const addButton = canCreate ? (
    <AppButton size="sm" leftIcon={<Plus className="size-4" />} onClick={openNewDraft}>
      {t("addRow")}
    </AppButton>
  ) : null;

  return (
    <div className="space-y-6">
      {/* Dải KPI MRR/ARR live */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiTile
          label={t("saas.kpi.activeMrr")}
          value={formatVndCurrency(subKpis.activeMrr)}
          icon={<Repeat />}
          iconTone="primary"
        />
        <KpiTile
          label={t("saas.kpi.activeArr")}
          value={formatVndCurrency(subKpis.activeArr)}
          icon={<Coins />}
          iconTone="success"
        />
        <KpiTile
          label={t("saas.kpi.activeCount")}
          value={formatNumber(subKpis.activeCount)}
          icon={<CheckCircle2 />}
          iconTone="info"
        />
        <KpiTile
          label={t("saas.kpi.canceledCount")}
          value={formatNumber(subKpis.canceledCount)}
          icon={<XCircle />}
          iconTone="warning"
        />
      </div>

      {/* Phần (a): Danh sách thuê bao CRUD */}
      <SectionCard
        titleIcon={Layers}
        title={t("saas.subscriptionsCard")}
        headerRight={
          <div className="flex flex-wrap items-center gap-2">
            <FilterSelect
              value={statusFilter}
              onChange={setStatusFilter}
              options={SAAS_SUBSCRIPTION_STATUSES.map((s) => ({
                value: s,
                label: t(`saas.status.${s}`),
              }))}
              placeholder={t("saas.allStatuses")}
              allLabel={t("saas.allStatuses")}
              className="w-40"
            />
            {addButton}
          </div>
        }
      >
        <DataListView
          loading={subsQuery.isLoading}
          error={subsQuery.error}
          isEmpty={subs.length === 0 && draftKey === null}
          onRetry={() => void subsQuery.refetch()}
          loadingFallback={<TableSkeleton rows={4} />}
          emptyAction={addButton}
        >
          <ul className="border-border divide-border divide-y border-t">
            {draftKey !== null && (
              <li key={`draft-${draftKey}`}>
                <SubscriptionRowEditor
                  record={null}
                  defaultStartDate={toPeriodStart(month)}
                  focusKey={`sub-draft-${draftKey}`}
                  products={productOptions}
                  categories={categoryOptions}
                  partners={partnerOptions}
                  partnersHasMore={partnersQuery.hasNextPage}
                  partnersLoadingMore={partnersQuery.isFetchingNextPage}
                  onLoadMorePartners={loadMorePartners}
                  productsHasMore={productsQuery.hasNextPage}
                  productsLoadingMore={productsQuery.isFetchingNextPage}
                  onLoadMoreProducts={loadMoreProducts}
                  canPickCategory={canReadCategories}
                  canPickPartner={canReadPartners}
                  canCreateCustomer={canCreateCustomer}
                  onClose={() => setDraftKey(null)}
                  onSavedCreateNext={openNewDraft}
                />
              </li>
            )}

            {subs.map((record) =>
              editingId === record.id ? (
                <li key={record.id}>
                  <SubscriptionRowEditor
                    record={record}
                    defaultStartDate={toPeriodStart(month)}
                    focusKey={`sub-edit-${record.id}`}
                    products={productOptions}
                    categories={categoryOptions}
                    partners={partnerOptions}
                    partnersHasMore={partnersQuery.hasNextPage}
                    partnersLoadingMore={partnersQuery.isFetchingNextPage}
                    onLoadMorePartners={loadMorePartners}
                    productsHasMore={productsQuery.hasNextPage}
                    productsLoadingMore={productsQuery.isFetchingNextPage}
                    onLoadMoreProducts={loadMoreProducts}
                    canPickCategory={canReadCategories}
                    canPickPartner={canReadPartners}
                    canCreateCustomer={canCreateCustomer}
                    onClose={() => setEditingId(null)}
                  />
                </li>
              ) : (
                <li
                  key={record.id}
                  onDoubleClick={canUpdate ? () => setEditingId(record.id) : undefined}
                  className="hover:bg-muted/35 flex flex-col gap-3 py-3.5 transition-colors lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-foreground text-sm font-semibold">
                        {customerLabel(record)}
                      </span>
                      {record.isCombo && (
                        <StatusBadge tone="info">{t("saas.comboBadge")}</StatusBadge>
                      )}
                      <StatusBadge tone={subscriptionTierTone(record)}>
                        {subscriptionBadgeText(
                          record,
                          (tier) => t(`saas.tiers.${tier}`),
                          t("saas.uncategorized"),
                        )}
                      </StatusBadge>
                      <StatusBadge tone={SUB_STATUS_TONE[record.status]}>
                        {t(`saas.status.${record.status}`)}
                      </StatusBadge>
                    </div>
                    <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums">
                      <span className="text-foreground/85 font-medium">{productLabel(record)}</span>
                      <span>
                        {t("saas.fields.startDate")}: {formatDisplayDate(record.startDate)}
                      </span>
                      {Boolean(record.renewedAt) && (
                        <span>
                          {t("saas.fields.renewedAt")}: {formatDisplayDate(record.renewedAt)}
                        </span>
                      )}
                      {Boolean(record.endDate) && (
                        <span>
                          {t("saas.fields.endDate")}: {formatDisplayDate(record.endDate)}
                        </span>
                      )}
                      {Boolean(record.updatedAt) && (
                        <span className="inline-flex items-center gap-1">
                          <PenLine aria-hidden className="size-3" />
                          {formatDisplayDateTime(record.updatedAt)}
                        </span>
                      )}
                    </div>
                    {Boolean(record.notes) && (
                      <TruncatedText
                        text={record.notes!}
                        lines={1}
                        className="text-muted-foreground text-xs"
                      />
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
                    <div className="text-right tabular-nums">
                      <p className="text-foreground text-base font-bold">
                        {record.mrr === null ? t("notEntered") : formatVndCurrency(record.mrr)}
                      </p>
                      {record.mrr !== null && (
                        <p className="text-muted-foreground text-xs">
                          ARR: {formatVndCurrency(record.mrr * 12)}
                        </p>
                      )}
                      {record.listPrice != null && (
                        <p className="text-muted-foreground text-xs">
                          {t("saas.fields.listPrice")}: {formatVndCurrency(record.listPrice)}
                        </p>
                      )}
                    </div>

                    {(canUpdate || canDelete) && (
                      <RowActionsMenu
                        onEdit={canUpdate ? () => setEditingId(record.id) : undefined}
                        onDelete={canDelete ? () => requestDelete(record) : undefined}
                      />
                    )}
                  </div>
                </li>
              ),
            )}
          </ul>
        </DataListView>
      </SectionCard>

      {/* Phần (b): Form chi phí sản phẩm theo tháng */}
      {costsQuery.isLoading ? (
        <DetailFormSkeleton />
      ) : costsQuery.error || !costRecord ? (
        <ErrorState error={costsQuery.error} onRetry={() => void costsQuery.refetch()} />
      ) : (
        <FormProvider {...costForm}>
          <form
            ref={costFormRef}
            onKeyDown={handleCostKeyDown}
            onSubmit={(event) => {
              event.preventDefault();
              submitCosts();
            }}
            className="space-y-4"
          >
            <SectionCard
              titleIcon={ServerCog}
              title={t("saas.costsCard")}
              headerRight={
                <div className="flex items-center gap-3">
                  <span className="text-muted-foreground text-xs tabular-nums">
                    {t("saas.kpi.totalMonthlyCost")}:{" "}
                    <strong className="text-foreground font-bold">
                      {liveCost.total === null ? "—" : formatVndCurrency(liveCost.total)}
                    </strong>
                  </span>
                  {canWrite && (
                    <ClearCardButton
                      title={t("saas.costsCard")}
                      onClear={() => {
                        for (const key of SAAS_COST_KEYS) {
                          costForm.setValue(key, "", { shouldDirty: true });
                        }
                      }}
                    />
                  )}
                </div>
              }
            >
              <div className="@container">
                <div className="grid grid-cols-1 gap-4 @min-[36rem]:grid-cols-2 @min-[62rem]:grid-cols-4">
                  {SAAS_COST_KEYS.map((key) => (
                    <DataEntryNumericField<SaasCostsFormValues>
                      key={key}
                      name={key}
                      label={t(`saas.fields.${key}`)}
                    />
                  ))}
                </div>
              </div>
            </SectionCard>

            <AuditStampBar
              canWrite={canWrite}
              onAutofill={() => {
                costForm.reset(buildSaasCostsAutofill(), { keepDefaultValues: true });
              }}
            />
          </form>
        </FormProvider>
      )}
    </div>
  );
};
