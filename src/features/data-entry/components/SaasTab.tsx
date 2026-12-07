"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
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
import { saasCategoryQueries } from "@/features/saas-categories";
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
  TextareaField,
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

interface CategoryOption {
  id: number;
  name: string;
}

interface SubscriptionRowEditorProps {
  record: SaasSubscriptionRecord | null;
  defaultStartDate: string;
  focusKey: string;
  products: readonly ProductOption[];
  categories: readonly CategoryOption[];
  canPickCategory: boolean;
  onClose: () => void;
  onSavedCreateNext?: () => void;
}

const categorySelectOptions = (
  categories: readonly CategoryOption[],
  record: SaasSubscriptionRecord | null,
  noneLabel: string,
  retiredLabel: (name: string) => string,
) => {
  const options = [
    { value: SAAS_CATEGORY_NONE, label: noneLabel },
    ...categories.map((category) => ({ value: String(category.id), label: category.name })),
  ];
  if (
    record?.saasCategoryId != null &&
    !categories.some((category) => category.id === record.saasCategoryId)
  ) {
    const name =
      record.saasCategoryName ?? record.saasCategoryCode ?? String(record.saasCategoryId);
    options.splice(1, 0, {
      value: String(record.saasCategoryId),
      label: retiredLabel(name),
    });
  }
  return options;
};

const SubscriptionRowEditor = ({
  record,
  defaultStartDate,
  focusKey,
  products,
  categories,
  canPickCategory,
  onClose,
  onSavedCreateNext,
}: SubscriptionRowEditorProps) => {
  const t = useTranslations("dataEntry");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const isEdit = record !== null;

  const form = useForm<SaasSubscriptionFormValues>({
    resolver: zodResolver(saasSubscriptionRowSchema),
    defaultValues: toSaasSubscriptionFormValues(record, defaultStartDate),
  });

  const selectedProductId = useWatch({ control: form.control, name: "productId" });

  useEffect(() => {
    if (!selectedProductId) return;
    const found = products.find((p) => String(p.id) === selectedProductId);
    if (found) {
      form.setValue("productName", found.name, { shouldValidate: true });
    }
  }, [form, products, selectedProductId]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      isEdit
        ? updateSaasSubscription(record.id, toSaasSubscriptionPayload(values))
        : createSaasSubscription(toSaasSubscriptionPayload(values)),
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

  const hasProducts = products.length > 0;

  return (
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
          {hasProducts ? (
            <SelectField<SaasSubscriptionFormValues>
              name="productId"
              label={t("saas.fields.product")}
              required
              placeholder={t("saas.placeholders.product")}
              options={products.map((p) => ({ value: String(p.id), label: p.name }))}
            />
          ) : (
            <InputField<SaasSubscriptionFormValues>
              name="productName"
              label={t("saas.fields.product")}
              required
              placeholder={t("saas.placeholders.product")}
            />
          )}
          <InputField<SaasSubscriptionFormValues>
            name="customerName"
            label={t("saas.fields.customerName")}
            required
            placeholder={t("saas.placeholders.customerName")}
          />
          {canPickCategory && (
            <SelectField<SaasSubscriptionFormValues>
              name="saasCategoryId"
              label={t("saas.fields.category")}
              placeholder={t("saas.uncategorized")}
              options={categorySelectOptions(categories, record, t("saas.uncategorized"), (name) =>
                t("saas.categoryRetired", { name }),
              )}
            />
          )}
          <MoneyField<SaasSubscriptionFormValues>
            name="mrr"
            label={t("saas.fields.mrr")}
            placeholder={t("notEnteredPlaceholder")}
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
                form.reset(buildSaasSubscriptionAutofill(defaultStartDate, products[0]), {
                  keepDefaultValues: false,
                })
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
  const productsQuery = useQuery({
    ...dataEntryQueries.productOptions(),
    enabled: canReadProducts,
  });
  const categoryQuery = useQuery({
    ...saasCategoryQueries.list({ isActive: true }),
    enabled: canReadCategories,
  });
  const productOptions = useMemo<ProductOption[]>(
    () => (productsQuery.data?.items ?? []).map((p) => ({ id: p.id, name: p.name })),
    [productsQuery.data],
  );
  const categoryOptions = useMemo<CategoryOption[]>(
    () => (categoryQuery.data ?? []).map((category) => ({ id: category.id, name: category.name })),
    [categoryQuery.data],
  );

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
    const total = sumNullable([infrastructure, support, rnd, other]);
    const warnOtherNote = (other ?? 0) > 0 && (watchedCosts.notes ?? "").trim().length === 0;
    return { total, warnOtherNote };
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
          notes: prevCost.notes ?? "",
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

  const requestDelete = (record: SaasSubscriptionRecord) =>
    confirmDestructive({
      title: t("saas.deleteTitle", { customer: record.customerName }),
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
                  canPickCategory={canReadCategories}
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
                    canPickCategory={canReadCategories}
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
                        {record.customerName}
                      </span>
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
                      <span className="text-foreground/85 font-medium">{record.productName}</span>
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
                        costForm.setValue("infrastructure", "", { shouldDirty: true });
                        costForm.setValue("support", "", { shouldDirty: true });
                        costForm.setValue("rnd", "", { shouldDirty: true });
                        costForm.setValue("other", "", { shouldDirty: true });
                        costForm.setValue("notes", "", { shouldDirty: true });
                      }}
                    />
                  )}
                </div>
              }
            >
              <div className="@container space-y-4">
                <div className="grid grid-cols-1 gap-4 @min-[36rem]:grid-cols-2 @min-[62rem]:grid-cols-4">
                  <DataEntryNumericField<SaasCostsFormValues>
                    name="infrastructure"
                    label={t("saas.fields.infrastructure")}
                    previousValue={prevCost?.infrastructure ?? null}
                  />
                  <DataEntryNumericField<SaasCostsFormValues>
                    name="support"
                    label={t("saas.fields.support")}
                    previousValue={prevCost?.support ?? null}
                  />
                  <DataEntryNumericField<SaasCostsFormValues>
                    name="rnd"
                    label={t("saas.fields.rnd")}
                    previousValue={prevCost?.rnd ?? null}
                  />
                  <DataEntryNumericField<SaasCostsFormValues>
                    name="other"
                    label={t("saas.fields.other")}
                    previousValue={prevCost?.other ?? null}
                  />
                </div>
                <div className="space-y-1.5">
                  <TextareaField<SaasCostsFormValues>
                    name="notes"
                    label={t("saas.fields.costNotes")}
                    rows={2}
                    placeholder={t("saas.placeholders.costNotes")}
                  />
                  {liveCost.warnOtherNote && (
                    <p className="text-warning inline-flex items-center gap-1.5 text-xs font-medium">
                      <AlertTriangle aria-hidden className="size-3.5 shrink-0" />
                      {t("saas.otherNotesWarning")}
                    </p>
                  )}
                </div>
              </div>
            </SectionCard>

            <AuditStampBar
              audit={costRecord}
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
