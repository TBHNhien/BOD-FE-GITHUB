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
  X,
  XCircle,
  Zap,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsInteger, parseAsNumberLiteral, parseAsStringLiteral, useQueryStates } from "nuqs";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { CustomerFormDrawer } from "@/features/crm";
import { partnerKeys, partnerQueries } from "@/features/partners";
import { productQueries } from "@/features/products";
import {
  SaasCategoryFormDrawer,
  saasCategoryQueries,
  type SaasCategoryRecord,
} from "@/features/saas-categories";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DATA_PAGE_SIZE_OPTIONS,
  DataListView,
  DataPagination,
  DatePickerField,
  FilterSelect,
  InputField,
  KpiTile,
  MoneyField,
  RowActionsMenu,
  SectionCard,
  SelectField,
  StatusBadge,
  TruncatedText,
  useConfirm,
  type StatusTone,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatDisplayDate, formatDisplayDateTime } from "@/shared/utils/date.utils";
import { formatNumber, formatVndCompact } from "@/shared/utils/format.utils";
import {
  SaasFinanceSectionSkeleton,
  SaasSubscriptionListSkeleton,
} from "./skeletons/DataEntrySkeleton";
import { SAAS_SUBSCRIPTION_STATUSES } from "../constants/data-entry.constants";
import { dataEntryQueries, refreshSaasSubscriptions } from "../queries/data-entry.queries";
import {
  SAAS_CATEGORY_NONE,
  SAAS_PARTNER_NONE,
  SAAS_PRODUCT_NONE,
  saasSubscriptionRowSchema,
  toSaasSubscriptionFormValues,
  toSaasSubscriptionPayload,
  type SaasSubscriptionFormValues,
} from "../schemas/data-entry.schema";
import {
  createSaasSubscription,
  deleteSaasSubscription,
  updateSaasSubscription,
} from "../services/data-entry.service";
import type {
  SaasPlanTier,
  SaasSubscriptionRecord,
  SaasSubscriptionStatus,
} from "../types/data-entry.type";
import { buildSaasSubscriptionAutofill } from "../utils/data-entry.autofill";
import { toPeriodStart } from "../utils/data-entry.utils";
import { SaasFinanceSection } from "./SaasFinanceSection";
import { useFastEntryForm } from "./use-fast-entry-form";

interface SaasTabProps {
  /** Tháng đang chọn: làm ngày bắt đầu mặc định của thuê bao mới. */
  month: string;
  canCreate: boolean;
  canUpdate: boolean;
  canDelete: boolean;
  /** Báo cho màn cha khi đang sửa / thêm dở một dòng thuê bao, để chặn mất dữ liệu khi đổi tab hoặc tháng. */
  onDirtyChange: (dirty: boolean) => void;
}

const subscriptionListParsers = {
  subStatus: parseAsStringLiteral(SAAS_SUBSCRIPTION_STATUSES),
  subPage: parseAsInteger.withDefault(1),
  subPageSize: parseAsNumberLiteral(DATA_PAGE_SIZE_OPTIONS).withDefault(DATA_PAGE_SIZE_OPTIONS[0]),
};

const CREATE_CUSTOMER_VALUE = "__create_customer__";
const CREATE_CATEGORY_VALUE = "__create_category__";

const SUB_STATUS_TONE: Record<SaasSubscriptionStatus, StatusTone> = {
  NEW: "info",
  ACTIVE: "success",
  RENEWED: "success",
  INACTIVE: "neutral",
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
  canCreateCategory: boolean;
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
  canCreateCategory,
  onClose,
  onSavedCreateNext,
}: SubscriptionRowEditorProps) => {
  const t = useTranslations("dataEntry");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();
  const isEdit = record !== null;
  const [customerDrawerOpen, setCustomerDrawerOpen] = useState(false);
  const [categoryDrawerOpen, setCategoryDrawerOpen] = useState(false);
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

  const selectedProductId = useWatch({ control: form.control, name: "productId" });
  const selectedCategoryId = useWatch({ control: form.control, name: "saasCategoryId" });
  const lastCategoryIdRef = useRef(
    record?.saasCategoryId != null ? String(record.saasCategoryId) : SAAS_CATEGORY_NONE,
  );
  useEffect(() => {
    if (selectedCategoryId && selectedCategoryId !== CREATE_CATEGORY_VALUE) {
      lastCategoryIdRef.current = selectedCategoryId;
    }
  }, [selectedCategoryId]);

  const numericProductId =
    selectedProductId && selectedProductId !== SAAS_PRODUCT_NONE ? Number(selectedProductId) : null;
  const selectedProduct = products.find((product) => product.id === numericProductId) ?? null;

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

  // Đổi sản phẩm thì xóa lựa chọn gói cũ nếu gói đó không thuộc sản phẩm mới.
  useEffect(() => {
    if (!selectedCategoryId || selectedCategoryId === SAAS_CATEGORY_NONE) return;
    if (numericProductId == null) {
      form.setValue("saasCategoryId", SAAS_CATEGORY_NONE, { shouldValidate: true });
      return;
    }
    const matched = categories.find((category) => String(category.id) === selectedCategoryId);
    if (matched && matched.productId !== numericProductId) {
      form.setValue("saasCategoryId", SAAS_CATEGORY_NONE, { shouldValidate: true });
    }
  }, [categories, form, numericProductId, selectedCategoryId]);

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
      if (!values.productId || values.productId === SAAS_PRODUCT_NONE) {
        return Promise.resolve({
          result: false as const,
          data: null,
          message: t("saas.hints.productRequired"),
          statusCode: 400,
          errors: [{ field: "productId", message: t("saas.hints.productRequired") }],
        });
      }

      const payload = toSaasSubscriptionPayload(values);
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
        label: partner.name,
      })),
    ],
    record?.partnerId ? String(record.partnerId) : null,
    record?.partnerName ?? record?.customerName,
    (name) => t("saas.partnerRetired", { name }),
  );

  const categoryOptions = withRetiredOption(
    [
      {
        value: SAAS_CATEGORY_NONE,
        label:
          numericProductId == null
            ? t("saas.pickProductFirst")
            : productCategories.length === 0
              ? t("saas.noProductPackages")
              : t("saas.uncategorized"),
      },
      ...productCategories.map((category) => ({
        value: String(category.id),
        label:
          category.price != null
            ? `${category.name} (${category.price === 0 ? t("saas.freeShort") : formatVndCompact(category.price)})`
            : category.name,
      })),
    ],
    record?.saasCategoryId && numericProductId === record.productId
      ? String(record.saasCategoryId)
      : null,
    record?.saasCategoryName,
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
                tooltip={tTip("subscription.partner")}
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
            <SelectField<SaasSubscriptionFormValues>
              name="productId"
              tooltip={tTip("subscription.product")}
              label={t("saas.fields.product")}
              required
              options={productOptions}
              hasMore={productsHasMore}
              isLoadingMore={productsLoadingMore}
              loadingMoreLabel={tCommon("loading")}
              onLoadMore={onLoadMoreProducts}
            />
            {canPickCategory && (
              <SelectField<SaasSubscriptionFormValues>
                name="saasCategoryId"
                tooltip={tTip("subscription.category")}
                label={t("saas.fields.category")}
                options={categoryOptions}
                disabled={numericProductId == null}
                pinnedOption={
                  canCreateCategory && numericProductId != null
                    ? { value: CREATE_CATEGORY_VALUE, label: `+ ${t("saas.createCategory")}` }
                    : undefined
                }
                onValueChange={(value) => {
                  if (value !== CREATE_CATEGORY_VALUE) return;
                  form.setValue("saasCategoryId", lastCategoryIdRef.current || SAAS_CATEGORY_NONE, {
                    shouldValidate: true,
                  });
                  setCategoryDrawerOpen(true);
                }}
              />
            )}
            <MoneyField<SaasSubscriptionFormValues>
              name="mrr"
              tooltip={tTip("subscription.mrr")}
              label={t("saas.fields.mrr")}
              placeholder={t("notEnteredPlaceholder")}
              helperText={
                selectedCategory?.monthlyEquivalentPrice != null
                  ? t("saas.hints.mrrSuggested", {
                      value: formatVndCompact(selectedCategory.monthlyEquivalentPrice),
                    })
                  : undefined
              }
            />
            {Boolean(record?.isClosedWon || record?.commissionAmount) && (
              <MoneyField<SaasSubscriptionFormValues>
                name="commissionAmount"
                tooltip={tTip("subscription.commissionAmount")}
                label={t("saas.fields.commissionAmount")}
                placeholder={t("notEnteredPlaceholder")}
              />
            )}
            <DatePickerField<SaasSubscriptionFormValues>
              name="startDate"
              tooltip={tTip("subscription.startDate")}
              label={t("saas.fields.startDate")}
              required
            />
            <DatePickerField<SaasSubscriptionFormValues>
              name="endDate"
              tooltip={tTip("subscription.endDate")}
              label={t("saas.fields.endDate")}
            />
            <SelectField<SaasSubscriptionFormValues>
              name="status"
              tooltip={tTip("subscription.status")}
              label={t("saas.fields.status")}
              required
              options={SAAS_SUBSCRIPTION_STATUSES.map((s) => ({
                value: s,
                label: t(`saas.status.${s}`),
              }))}
            />
            <DatePickerField<SaasSubscriptionFormValues>
              name="renewedAt"
              tooltip={tTip("subscription.renewedAt")}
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
                onClick={() => {
                  const sampleProduct = products[0];
                  const sampleCategory = sampleProduct
                    ? categories.find((c) => c.productId === sampleProduct.id)
                    : undefined;
                  form.reset(
                    buildSaasSubscriptionAutofill(defaultStartDate, {
                      partner: partners[0],
                      product: sampleProduct,
                      category: sampleCategory,
                    }),
                    { keepDefaultValues: false },
                  );
                }}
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
              {isEdit ? tCommon("save") : t("saas.saveRow")}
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
      {canCreateCategory && numericProductId != null && (
        <SaasCategoryFormDrawer
          open={categoryDrawerOpen}
          onOpenChange={setCategoryDrawerOpen}
          record={null}
          lockedProduct={{
            id: numericProductId,
            name: selectedProduct?.name ?? record?.productName ?? `#${numericProductId}`,
          }}
          defaultSortOrder={productCategories.length + 1}
          onSaved={(saved) => {
            if (!saved?.id) return;
            form.setValue("saasCategoryId", String(saved.id), {
              shouldValidate: true,
              shouldDirty: true,
            });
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
  onDirtyChange,
}: SaasTabProps) => {
  const t = useTranslations("dataEntry");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const [subscriptionList, setSubscriptionList] = useQueryStates(subscriptionListParsers, {
    history: "replace",
    clearOnDefault: true,
  });
  const { subStatus, subPage, subPageSize } = subscriptionList;
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draftKey, setDraftKey] = useState<number | null>(null);
  const draftSeq = useRef(0);

  const canReadProducts = can("Product.ReadAll");
  const canReadCategories = can("SaasCategory.ReadAll");
  const canReadPartners = can("Partner.ReadAll");
  const canCreateCustomer = can("CrmCustomer.Create");
  const canCreateCategory = can("SaasCategory.Create");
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
    }));
  }, [partnersQuery.data]);
  const loadMorePartners = useCallback(() => {
    if (!partnersQuery.hasNextPage || partnersQuery.isFetchingNextPage) return;
    void partnersQuery.fetchNextPage();
  }, [partnersQuery]);

  const subsQuery = useQuery(dataEntryQueries.subscriptions({ status: subStatus ?? undefined }));
  const subscriptionPage = useQuery(
    dataEntryQueries.subscriptionPage({
      status: subStatus ?? undefined,
      page: Math.max(1, subPage),
      pageSize: subPageSize,
    }),
  );

  const subs = useMemo(() => subsQuery.data?.items ?? [], [subsQuery.data]);
  const totalSubscriptions = subscriptionPage.data?.total ?? 0;
  const lastPage = Math.max(1, subscriptionPage.data?.totalPages ?? 1);
  const page = Math.min(Math.max(subPage, 1), lastPage);
  const visibleSubscriptions = subscriptionPage.data?.items ?? [];

  useEffect(() => {
    if (subscriptionPage.data && page !== subPage) {
      void setSubscriptionList({ subPage: page });
    }
  }, [page, setSubscriptionList, subPage, subscriptionPage.data]);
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

  const isRowDirty = editingId !== null || draftKey !== null;

  useEffect(() => {
    onDirtyChange(isRowDirty);
  }, [isRowDirty, onDirtyChange]);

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
          value={formatVndCompact(subKpis.activeMrr)}
          icon={<Repeat />}
          iconTone="primary"
        />
        <KpiTile
          label={t("saas.kpi.activeArr")}
          value={formatVndCompact(subKpis.activeArr)}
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
              value={subStatus ?? ""}
              onChange={(value) =>
                void setSubscriptionList({
                  subStatus: SAAS_SUBSCRIPTION_STATUSES.find((status) => status === value) ?? null,
                  subPage: 1,
                })
              }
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
          loading={subscriptionPage.isLoading || Boolean(subscriptionPage.data && page !== subPage)}
          error={subscriptionPage.error}
          isEmpty={visibleSubscriptions.length === 0 && draftKey === null}
          onRetry={() => void subscriptionPage.refetch()}
          loadingFallback={<SaasSubscriptionListSkeleton />}
          emptyAction={addButton}
          pagination={
            totalSubscriptions > 0 && (
              <DataPagination
                page={page}
                pageSize={subPageSize}
                total={totalSubscriptions}
                disabled={isRowDirty}
                onPageChange={(nextPage) => void setSubscriptionList({ subPage: nextPage })}
                onPageSizeChange={(size) => {
                  const pageSize = DATA_PAGE_SIZE_OPTIONS.find((option) => option === size);
                  if (pageSize) void setSubscriptionList({ subPage: 1, subPageSize: pageSize });
                }}
              />
            )
          }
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
                  canCreateCategory={canCreateCategory}
                  onClose={() => setDraftKey(null)}
                  onSavedCreateNext={openNewDraft}
                />
              </li>
            )}

            {visibleSubscriptions.map((record) =>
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
                    canCreateCategory={canCreateCategory}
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
                        {record.mrr === null ? t("notEntered") : formatVndCompact(record.mrr)}
                      </p>
                      {record.mrr !== null && (
                        <p className="text-muted-foreground text-xs">
                          ARR: {formatVndCompact(record.mrr * 12)}
                        </p>
                      )}
                      {record.listPrice != null && (
                        <p className="text-muted-foreground text-xs">
                          {t("saas.fields.listPrice")}: {formatVndCompact(record.listPrice)}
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

      {subsQuery.isLoading ? (
        <SaasFinanceSectionSkeleton canCreate={canCreate} canDelete={canDelete} />
      ) : (
        <SaasFinanceSection canCreate={canCreate} canDelete={canDelete} month={month} />
      )}
    </div>
  );
};
