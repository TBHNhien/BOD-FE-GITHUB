"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  ListChecks,
  PenLine,
  Plus,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import {
  companyExpenseCategoryQueries,
  resolveExpenseCategoryColor,
} from "@/features/company-expenses";
import { handleApiResponse } from "@/shared/api/handle-api";
import {
  AppButton,
  DataListView,
  DatePickerField,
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
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatDisplayDate, formatDisplayDateTime } from "@/shared/utils/date.utils";
import { formatDecimal, formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import { PLANNED_EXPENSE_STATUSES } from "../constants/data-entry.constants";
import { dataEntryQueries, refreshPlannedExpenses } from "../queries/data-entry.queries";
import {
  plannedExpenseRowSchema,
  toPlannedExpenseFormValues,
  toPlannedExpensePayload,
  type PlannedExpenseFormValues,
} from "../schemas/data-entry.schema";
import {
  approvePlannedExpense,
  createPlannedExpense,
  deletePlannedExpense,
  rejectPlannedExpense,
  updatePlannedExpense,
} from "../services/data-entry.service";
import type { PlannedExpenseApprovalStatus, PlannedExpenseRecord } from "../types/data-entry.type";
import { buildPlannedExpenseAutofill } from "../utils/data-entry.autofill";
import { parseYearMonth, toMonthEndDate } from "../utils/data-entry.utils";
import { useFastEntryForm } from "./use-fast-entry-form";

interface PlannedExpensesTabProps {
  month: string;
  canCreate: boolean;
  canUpdate: boolean;
  canDelete: boolean;
  onDirtyChange: (dirty: boolean) => void;
}

const APPROVAL_TONE: Record<PlannedExpenseApprovalStatus, StatusTone> = {
  PENDING: "warning",
  APPROVED: "success",
  REJECTED: "danger",
};

interface PlannedExpenseRowEditorProps {
  record: PlannedExpenseRecord | null;
  defaultDueDate: string;
  focusKey: string;
  onClose: () => void;
  onSavedCreateNext?: () => void;
}

const PlannedExpenseRowEditor = ({
  record,
  defaultDueDate,
  focusKey,
  onClose,
  onSavedCreateNext,
}: PlannedExpenseRowEditorProps) => {
  const t = useTranslations("dataEntry");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const isEdit = record !== null;
  const categoriesQuery = useQuery(companyExpenseCategoryQueries.list({ isActive: true }));
  const categories = useMemo(() => categoriesQuery.data ?? [], [categoriesQuery.data]);

  const form = useForm<PlannedExpenseFormValues>({
    resolver: zodResolver(plannedExpenseRowSchema),
    defaultValues: toPlannedExpenseFormValues(record, defaultDueDate),
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      isEdit
        ? updatePlannedExpense(record.id, toPlannedExpensePayload(values))
        : createPlannedExpense(toPlannedExpensePayload(values)),
    successMessage: isEdit
      ? t("plannedExpenses.updatedSuccess")
      : t("plannedExpenses.createdSuccess"),
    onSuccess: async () => {
      await refreshPlannedExpenses(queryClient);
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
        <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.4fr)_11rem_10rem_11rem_minmax(0,1.2fr)]">
          <InputField<PlannedExpenseFormValues>
            name="title"
            label={t("plannedExpenses.fields.title")}
            required
            placeholder={t("plannedExpenses.placeholders.title")}
          />
          <SelectField<PlannedExpenseFormValues>
            name="categoryId"
            label={t("plannedExpenses.fields.category")}
            required
            options={categories.map((c) => ({ value: String(c.id), label: c.name }))}
          />
          <DatePickerField<PlannedExpenseFormValues>
            name="dueDate"
            label={t("plannedExpenses.fields.dueDate")}
            required
          />
          <MoneyField<PlannedExpenseFormValues>
            name="amount"
            label={t("plannedExpenses.fields.amount")}
            placeholder={t("notEnteredPlaceholder")}
          />
          <div className="sm:col-span-2 xl:col-span-1">
            <InputField<PlannedExpenseFormValues>
              name="notes"
              label={t("plannedExpenses.fields.notes")}
              placeholder={t("plannedExpenses.placeholders.notes")}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          {ENV.IS_LOCAL && !isEdit && (
            <AppButton
              type="button"
              variant="outline"
              size="sm"
              className="mr-auto"
              disabled={isPending}
              leftIcon={<Zap className="text-warning size-3.5" />}
              onClick={() =>
                form.reset(
                  buildPlannedExpenseAutofill(
                    defaultDueDate,
                    categories.map((c) => c.id),
                  ),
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
  );
};

export const PlannedExpensesTab = ({
  month,
  canCreate,
  canUpdate,
  canDelete,
  onDirtyChange,
}: PlannedExpensesTabProps) => {
  const t = useTranslations("dataEntry");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const { confirmDestructive } = useConfirm();

  const [scope, setScope] = useState<"month" | "all">("month");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draftKey, setDraftKey] = useState<number | null>(null);
  const draftSeq = useRef(0);

  const query = useQuery(
    dataEntryQueries.plannedExpenses({
      month: scope === "month" ? month : "all",
      status: statusFilter || undefined,
    }),
  );

  const items = useMemo(() => query.data?.items ?? [], [query.data]);
  const categoryList = useQuery(companyExpenseCategoryQueries.list());
  const categoryNames = useMemo(
    () => new Map((categoryList.data ?? []).map((c) => [c.id, c.name] as const)),
    [categoryList.data],
  );
  const { year, month: monthNum } = parseYearMonth(month);
  const defaultDueDate = toMonthEndDate(month);

  useEffect(() => {
    onDirtyChange(editingId !== null || draftKey !== null);
  }, [draftKey, editingId, onDirtyChange]);

  useEffect(() => () => onDirtyChange(false), [onDirtyChange]);

  const kpis = useMemo(() => {
    const total = items.reduce((sum, item) => sum + (item.amount ?? 0), 0);
    const approved = items
      .filter((item) => item.approvalStatus === "APPROVED")
      .reduce((sum, item) => sum + (item.amount ?? 0), 0);
    const pending = items
      .filter((item) => item.approvalStatus === "PENDING")
      .reduce((sum, item) => sum + (item.amount ?? 0), 0);
    const approvedPercent = total > 0 ? (approved / total) * 100 : null;
    return { total, approved, pending, approvedPercent, count: items.length };
  }, [items]);

  const openNewDraft = useCallback(() => {
    setEditingId(null);
    draftSeq.current += 1;
    setDraftKey(draftSeq.current);
  }, []);

  const requestApprove = (record: PlannedExpenseRecord) =>
    confirmDestructive({
      title: t("plannedExpenses.confirmApproveTitle", { title: record.title }),
      description: t("plannedExpenses.confirmApproveDescription", {
        amount: record.amount === null ? t("notEntered") : formatVndCurrency(record.amount),
      }),
      confirmText: t("plannedExpenses.actions.approve"),
      cancelText: tCommon("cancel"),
      onConfirm: async () => {
        const res = await approvePlannedExpense(record.id);
        if (handleApiResponse(res, { successMessage: t("plannedExpenses.approvedSuccess") })) {
          await refreshPlannedExpenses(queryClient);
        }
      },
    });

  const requestReject = (record: PlannedExpenseRecord) =>
    confirmDestructive({
      title: t("plannedExpenses.confirmRejectTitle", { title: record.title }),
      description: t("plannedExpenses.confirmRejectDescription"),
      confirmText: t("plannedExpenses.actions.reject"),
      cancelText: tCommon("cancel"),
      onConfirm: async () => {
        const res = await rejectPlannedExpense(record.id);
        if (handleApiResponse(res, { successMessage: t("plannedExpenses.rejectedSuccess") })) {
          await refreshPlannedExpenses(queryClient);
        }
      },
    });

  const requestDelete = (record: PlannedExpenseRecord) =>
    confirmDestructive({
      title: t("plannedExpenses.deleteTitle", { title: record.title }),
      description: t("plannedExpenses.deleteDescription"),
      onConfirm: async () => {
        const res = await deletePlannedExpense(record.id);
        if (handleApiResponse(res, { successMessage: t("plannedExpenses.deletedSuccess") })) {
          await refreshPlannedExpenses(queryClient);
        }
      },
    });

  const addButton = canCreate ? (
    <AppButton size="sm" leftIcon={<Plus className="size-4" />} onClick={openNewDraft}>
      {t("addRow")}
    </AppButton>
  ) : null;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiTile
          label={t("plannedExpenses.kpi.total")}
          value={formatVndCurrency(kpis.total)}
          icon={<Wallet />}
          iconTone="primary"
        />
        <KpiTile
          label={t("plannedExpenses.kpi.approved")}
          value={formatVndCurrency(kpis.approved)}
          hint={
            kpis.approvedPercent !== null ? `${formatDecimal(kpis.approvedPercent)}%` : undefined
          }
          icon={<CheckCircle2 />}
          iconTone="success"
        />
        <KpiTile
          label={t("plannedExpenses.kpi.pending")}
          value={formatVndCurrency(kpis.pending)}
          icon={<Clock />}
          iconTone="warning"
        />
        <KpiTile
          label={t("plannedExpenses.kpi.count")}
          value={formatNumber(kpis.count)}
          icon={<ListChecks />}
          iconTone="info"
        />
      </div>

      <SectionCard
        titleIcon={CalendarClock}
        title={t("plannedExpenses.cardTitle")}
        headerRight={
          <div className="flex flex-wrap items-center gap-2">
            <div className="bg-muted/60 border-border inline-flex h-9 items-center gap-1 rounded-full border p-0.5">
              <AppButton
                type="button"
                size="sm"
                variant={scope === "month" ? "default" : "outline"}
                onClick={() => setScope("month")}
                className="h-7 px-3 text-xs"
              >
                {t("plannedExpenses.scopeMonth", { month: monthNum, year })}
              </AppButton>
              <AppButton
                type="button"
                size="sm"
                variant={scope === "all" ? "default" : "outline"}
                onClick={() => setScope("all")}
                className="h-7 px-3 text-xs"
              >
                {t("plannedExpenses.scopeAll")}
              </AppButton>
            </div>
            <FilterSelect
              value={statusFilter}
              onChange={setStatusFilter}
              options={PLANNED_EXPENSE_STATUSES.map((s) => ({
                value: s,
                label: t(`plannedExpenses.status.${s}`),
              }))}
              placeholder={t("plannedExpenses.allStatuses")}
              allLabel={t("plannedExpenses.allStatuses")}
              className="w-40"
            />
            {addButton}
          </div>
        }
      >
        <DataListView
          loading={query.isLoading}
          error={query.error}
          isEmpty={items.length === 0 && draftKey === null}
          onRetry={() => void query.refetch()}
          loadingFallback={<TableSkeleton rows={4} />}
          emptyAction={addButton}
        >
          <ul className="border-border divide-border divide-y border-t">
            {draftKey !== null && (
              <li key={`draft-${draftKey}`}>
                <PlannedExpenseRowEditor
                  record={null}
                  defaultDueDate={defaultDueDate}
                  focusKey={`planned-draft-${draftKey}`}
                  onClose={() => setDraftKey(null)}
                  onSavedCreateNext={openNewDraft}
                />
              </li>
            )}

            {items.map((record) =>
              editingId === record.id ? (
                <li key={record.id}>
                  <PlannedExpenseRowEditor
                    record={record}
                    defaultDueDate={defaultDueDate}
                    focusKey={`planned-edit-${record.id}`}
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
                      <span
                        aria-hidden
                        className="size-2.5 shrink-0 rounded-xs"
                        style={{
                          background: resolveExpenseCategoryColor(
                            record.categoryId,
                            record.categoryCode,
                          ),
                        }}
                      />
                      <span className="text-foreground text-sm font-semibold">{record.title}</span>
                      <StatusBadge tone={APPROVAL_TONE[record.approvalStatus]}>
                        {t(`plannedExpenses.status.${record.approvalStatus}`)}
                      </StatusBadge>
                    </div>
                    <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums">
                      <span>{categoryNames.get(record.categoryId) ?? record.categoryName}</span>
                      <span>
                        {t("plannedExpenses.fields.dueDate")}: {formatDisplayDate(record.dueDate)}
                      </span>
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

                  <div className="flex flex-wrap items-center justify-between gap-2.5 lg:justify-end">
                    <p
                      className={
                        record.amount === null
                          ? "text-muted-foreground text-sm font-medium"
                          : "text-foreground text-base font-bold tabular-nums"
                      }
                    >
                      {record.amount === null ? t("notEntered") : formatVndCurrency(record.amount)}
                    </p>

                    {canUpdate && record.approvalStatus === "PENDING" && (
                      <div className="flex items-center gap-1.5">
                        <AppButton
                          type="button"
                          variant="outline"
                          size="sm"
                          leftIcon={<Check className="text-success size-3.5" />}
                          onClick={() => requestApprove(record)}
                        >
                          {t("plannedExpenses.actions.approve")}
                        </AppButton>
                        <AppButton
                          type="button"
                          variant="outline"
                          size="sm"
                          leftIcon={<X className="text-destructive size-3.5" />}
                          onClick={() => requestReject(record)}
                        >
                          {t("plannedExpenses.actions.reject")}
                        </AppButton>
                      </div>
                    )}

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
    </div>
  );
};
