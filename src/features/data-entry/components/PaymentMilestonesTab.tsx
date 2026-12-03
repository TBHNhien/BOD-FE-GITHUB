"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  CalendarClock,
  Check,
  CheckCircle2,
  HandCoins,
  PenLine,
  Plus,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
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
import {
  formatDisplayDate,
  formatDisplayDateTime,
  todayInBusinessZone,
} from "@/shared/utils/date.utils";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { PAYMENT_MILESTONE_STATUSES } from "../constants/data-entry.constants";
import { dataEntryQueries, refreshPaymentMilestones } from "../queries/data-entry.queries";
import {
  paymentMilestoneRowSchema,
  toPaymentMilestoneFormValues,
  toPaymentMilestonePayload,
  type PaymentMilestoneFormValues,
} from "../schemas/data-entry.schema";
import {
  createPaymentMilestone,
  deletePaymentMilestone,
  updatePaymentMilestone,
} from "../services/data-entry.service";
import type { PaymentMilestoneRecord, PaymentMilestoneStatus } from "../types/data-entry.type";
import { buildPaymentMilestoneAutofill } from "../utils/data-entry.autofill";
import { diffCalendarDays, parseYearMonth, toMonthEndDate } from "../utils/data-entry.utils";
import { useFastEntryForm } from "./use-fast-entry-form";

interface PaymentMilestonesTabProps {
  month: string;
  canCreate: boolean;
  canUpdate: boolean;
  canDelete: boolean;
  onDirtyChange: (dirty: boolean) => void;
}

const MILESTONE_TONE: Record<PaymentMilestoneStatus, StatusTone> = {
  PLANNED: "neutral",
  INVOICED: "info",
  PAID: "success",
};

interface ProjectOption {
  id: number;
  name: string;
}

interface PaymentMilestoneRowEditorProps {
  record: PaymentMilestoneRecord | null;
  defaultDueDate: string;
  focusKey: string;
  projects: readonly ProjectOption[];
  onClose: () => void;
  onSavedCreateNext?: () => void;
}

const PaymentMilestoneRowEditor = ({
  record,
  defaultDueDate,
  focusKey,
  projects,
  onClose,
  onSavedCreateNext,
}: PaymentMilestoneRowEditorProps) => {
  const t = useTranslations("dataEntry");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const isEdit = record !== null;

  const form = useForm<PaymentMilestoneFormValues>({
    resolver: zodResolver(paymentMilestoneRowSchema),
    defaultValues: toPaymentMilestoneFormValues(record, defaultDueDate),
  });

  const selectedProjectId = useWatch({ control: form.control, name: "projectId" });
  const watchedStatus = useWatch({ control: form.control, name: "status" });

  useEffect(() => {
    if (!selectedProjectId) return;
    const found = projects.find((p) => String(p.id) === selectedProjectId);
    if (found) {
      form.setValue("projectName", found.name, { shouldValidate: true });
    }
  }, [form, projects, selectedProjectId]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      isEdit
        ? updatePaymentMilestone(record.id, toPaymentMilestonePayload(values))
        : createPaymentMilestone(toPaymentMilestonePayload(values)),
    successMessage: isEdit
      ? t("paymentMilestones.updatedSuccess")
      : t("paymentMilestones.createdSuccess"),
    onSuccess: async () => {
      await refreshPaymentMilestones(queryClient);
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

  const hasProjects = projects.length > 0;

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
          {hasProjects ? (
            <SelectField<PaymentMilestoneFormValues>
              name="projectId"
              label={t("paymentMilestones.fields.project")}
              required
              placeholder={t("paymentMilestones.placeholders.project")}
              options={projects.map((p) => ({ value: String(p.id), label: p.name }))}
            />
          ) : (
            <InputField<PaymentMilestoneFormValues>
              name="projectName"
              label={t("paymentMilestones.fields.project")}
              required
              placeholder={t("paymentMilestones.placeholders.project")}
            />
          )}
          <InputField<PaymentMilestoneFormValues>
            name="title"
            label={t("paymentMilestones.fields.title")}
            required
            placeholder={t("paymentMilestones.placeholders.title")}
          />
          <DatePickerField<PaymentMilestoneFormValues>
            name="dueDate"
            label={t("paymentMilestones.fields.dueDate")}
            required
          />
          <MoneyField<PaymentMilestoneFormValues>
            name="amount"
            label={t("paymentMilestones.fields.amount")}
            placeholder={t("notEnteredPlaceholder")}
          />
          <SelectField<PaymentMilestoneFormValues>
            name="status"
            label={t("paymentMilestones.fields.status")}
            required
            options={PAYMENT_MILESTONE_STATUSES.map((s) => ({
              value: s,
              label: t(`paymentMilestones.status.${s}`),
            }))}
          />
          <DatePickerField<PaymentMilestoneFormValues>
            name="paidDate"
            label={t("paymentMilestones.fields.paidDate")}
            required={watchedStatus === "PAID"}
          />
          <MoneyField<PaymentMilestoneFormValues>
            name="paidAmount"
            label={t("paymentMilestones.fields.paidAmount")}
            placeholder={t("notEnteredPlaceholder")}
          />
          <InputField<PaymentMilestoneFormValues>
            name="notes"
            label={t("paymentMilestones.fields.notes")}
            placeholder={t("paymentMilestones.placeholders.notes")}
          />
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
                form.reset(buildPaymentMilestoneAutofill(defaultDueDate, projects[0]), {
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

export const PaymentMilestonesTab = ({
  month,
  canCreate,
  canUpdate,
  canDelete,
  onDirtyChange,
}: PaymentMilestonesTabProps) => {
  const t = useTranslations("dataEntry");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const [scope, setScope] = useState<"month" | "all">("all");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draftKey, setDraftKey] = useState<number | null>(null);
  const draftSeq = useRef(0);

  const canReadProjects = can("Project.ReadAll");
  const projectsQuery = useQuery({
    ...dataEntryQueries.projectOptions(),
    enabled: canReadProjects,
  });
  const projectOptions = useMemo<ProjectOption[]>(
    () => (projectsQuery.data?.items ?? []).map((p) => ({ id: p.id, name: p.name })),
    [projectsQuery.data],
  );

  const query = useQuery(
    dataEntryQueries.paymentMilestones({
      month: scope === "month" ? month : "all",
      status: statusFilter || undefined,
    }),
  );

  const items = useMemo(() => query.data?.items ?? [], [query.data]);
  const today = todayInBusinessZone();
  const { year, month: monthNum } = parseYearMonth(month);
  const defaultDueDate = toMonthEndDate(month);

  useEffect(() => {
    onDirtyChange(editingId !== null || draftKey !== null);
  }, [draftKey, editingId, onDirtyChange]);

  useEffect(() => () => onDirtyChange(false), [onDirtyChange]);

  const kpis = useMemo(() => {
    let collected = 0;
    let upcoming90d = 0;
    let overdue = 0;
    let totalPlanned = 0;

    for (const item of items) {
      const amt = item.amount ?? 0;
      totalPlanned += amt;
      if (item.status === "PAID") {
        collected += item.paidAmount ?? amt;
      } else {
        const days = diffCalendarDays(today, item.dueDate);
        if (days < 0) {
          overdue += amt;
        } else if (days <= 90) {
          upcoming90d += amt;
        }
      }
    }

    return { collected, upcoming90d, overdue, totalPlanned };
  }, [items, today]);

  const openNewDraft = useCallback(() => {
    setEditingId(null);
    draftSeq.current += 1;
    setDraftKey(draftSeq.current);
  }, []);

  const requestDelete = (record: PaymentMilestoneRecord) =>
    confirmDestructive({
      title: t("paymentMilestones.deleteTitle", { title: record.title }),
      description: t("paymentMilestones.deleteDescription"),
      onConfirm: async () => {
        const res = await deletePaymentMilestone(record.id);
        if (handleApiResponse(res, { successMessage: t("paymentMilestones.deletedSuccess") })) {
          await refreshPaymentMilestones(queryClient);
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
          label={t("paymentMilestones.kpi.collected")}
          value={formatVndCurrency(kpis.collected)}
          icon={<CheckCircle2 />}
          iconTone="success"
        />
        <KpiTile
          label={t("paymentMilestones.kpi.upcoming90d")}
          value={formatVndCurrency(kpis.upcoming90d)}
          icon={<CalendarClock />}
          iconTone="info"
        />
        <KpiTile
          label={t("paymentMilestones.kpi.overdue")}
          value={formatVndCurrency(kpis.overdue)}
          icon={<AlertTriangle />}
          iconTone="warning"
          accent={kpis.overdue > 0 ? "warning" : undefined}
        />
        <KpiTile
          label={t("paymentMilestones.kpi.totalPlanned")}
          value={formatVndCurrency(kpis.totalPlanned)}
          icon={<Wallet />}
          iconTone="primary"
        />
      </div>

      <SectionCard
        titleIcon={HandCoins}
        title={t("paymentMilestones.cardTitle")}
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
                {t("paymentMilestones.scopeMonth", { month: monthNum, year })}
              </AppButton>
              <AppButton
                type="button"
                size="sm"
                variant={scope === "all" ? "default" : "outline"}
                onClick={() => setScope("all")}
                className="h-7 px-3 text-xs"
              >
                {t("paymentMilestones.scopeAll")}
              </AppButton>
            </div>
            <FilterSelect
              value={statusFilter}
              onChange={setStatusFilter}
              options={PAYMENT_MILESTONE_STATUSES.map((s) => ({
                value: s,
                label: t(`paymentMilestones.status.${s}`),
              }))}
              placeholder={t("paymentMilestones.allStatuses")}
              allLabel={t("paymentMilestones.allStatuses")}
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
                <PaymentMilestoneRowEditor
                  record={null}
                  defaultDueDate={defaultDueDate}
                  focusKey={`milestone-draft-${draftKey}`}
                  projects={projectOptions}
                  onClose={() => setDraftKey(null)}
                  onSavedCreateNext={openNewDraft}
                />
              </li>
            )}

            {items.map((record) => {
              const isOverdue =
                record.status !== "PAID" && diffCalendarDays(today, record.dueDate) < 0;

              return editingId === record.id ? (
                <li key={record.id}>
                  <PaymentMilestoneRowEditor
                    record={record}
                    defaultDueDate={defaultDueDate}
                    focusKey={`milestone-edit-${record.id}`}
                    projects={projectOptions}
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
                      <span className="text-foreground text-sm font-semibold">{record.title}</span>
                      <StatusBadge tone={MILESTONE_TONE[record.status]}>
                        {t(`paymentMilestones.status.${record.status}`)}
                      </StatusBadge>
                      {isOverdue && (
                        <StatusBadge tone="danger">
                          {t("paymentMilestones.overdueBadge")}
                        </StatusBadge>
                      )}
                    </div>
                    <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums">
                      <span className="text-foreground/85 font-medium">{record.projectName}</span>
                      <span>
                        {t("paymentMilestones.fields.dueDate")}: {formatDisplayDate(record.dueDate)}
                      </span>
                      {Boolean(record.paidDate) && (
                        <span>
                          {t("paymentMilestones.fields.paidDate")}:{" "}
                          {formatDisplayDate(record.paidDate)}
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
                        {record.amount === null
                          ? t("notEntered")
                          : formatVndCurrency(record.amount)}
                      </p>
                      {record.paidAmount !== null && (
                        <p className="text-success text-xs font-semibold">
                          {t("paymentMilestones.fields.paidAmount")}:{" "}
                          {formatVndCurrency(record.paidAmount)}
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
              );
            })}
          </ul>
        </DataListView>
      </SectionCard>
    </div>
  );
};
