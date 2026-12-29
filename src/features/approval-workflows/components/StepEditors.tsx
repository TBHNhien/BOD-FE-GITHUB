"use client";

import { calculateDonutShare } from "@/shared/utils/donut.utils";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  BadgeCheck,
  CalendarClock,
  FileCheck2,
  FilePen,
  FilePlus2,
  Flag,
  HandCoins,
  Hourglass,
  PenLine,
  PlayCircle,
  Plus,
  Trash2,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useFieldArray, useForm, useWatch } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import { EXPENSE_CATEGORY_COLORS } from "@/features/company-expenses";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import {
  AppButton,
  DatePickerField,
  DonutChart,
  DonutLegend,
  InputField,
  SelectField,
  TextareaField,
} from "@/shared/components";
import { formatVndCompact } from "@/shared/utils/format.utils";
import {
  CONTRACT_APPROVALS,
  DOCUMENT_STATUSES,
  QUOTATION_CATEGORIES,
} from "../constants/workflow.constants";
import { useStepForm } from "../hooks/useStepForm";
import {
  contractSchema,
  deploymentSchema,
  documentsSchema,
  proposalSchema,
  quotationSchema,
  toContractValues,
  toDeploymentValues,
  toDocumentsValues,
  toProposalValues,
  toQuotationValues,
  type ContractFormValues,
  type DeploymentFormValues,
  type DocumentsFormValues,
  type ProposalFormValues,
  type QuotationFormValues,
} from "../schemas/workflow.schema";
import type { ContractApproval, WorkflowProcess } from "../types/workflow.type";
import { quotationTotal } from "../utils/workflow.utils";
import { ProgressRing } from "./ProgressRing";
import { StepShell } from "./StepShell";
import { getDongSymbol } from "@/shared/utils/active-locale";

interface StepEditorProps {
  process: WorkflowProcess;
}

/** Sửa bước theo quyền cập nhật. shortcut: BE chưa có policy Workflow — tạm dùng Role.Update. */
const useCanEdit = () => usePermissions().can("Role.Update");

const FormBox = ({
  id,
  onSubmit,
  children,
}: {
  id: string;
  onSubmit: () => void;
  children: React.ReactNode;
}) => (
  <form
    id={id}
    onSubmit={(event) => {
      event.preventDefault();
      event.stopPropagation();
      onSubmit();
    }}
    className="space-y-5"
  >
    {children}
  </form>
);

export const ProposalStepEditor = ({ process }: StepEditorProps) => {
  const t = useTranslations("approvalWorkflows");
  const tPh = useTranslations("placeholders");
  const canEdit = useCanEdit();
  const form = useForm<ProposalFormValues>({
    resolver: zodResolver(proposalSchema),
    disabled: !canEdit,
    defaultValues: toProposalValues(process),
  });
  const step = useStepForm({
    process,
    stepKey: "PROPOSAL",
    form,
    toPatch: (proposal) => ({ proposal }),
  });

  return (
    <StepShell
      stepKey="PROPOSAL"
      status={process.stepStatus.PROPOSAL}
      formId="step-proposal"
      canEdit={canEdit}
      isPending={step.isPending}
      canReopen={step.canReopen}
      onSaveAndComplete={step.saveAndComplete}
      onReopen={step.reopen}
    >
      <FormProvider {...form}>
        <FormBox id="step-proposal" onSubmit={step.save}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <DatePickerField<ProposalFormValues>
              name="receivedDate"
              label={t("fields.receivedDate")}
              required
            />
            <InputField<ProposalFormValues>
              name="owner"
              placeholder={tPh("personName")}
              label={t("fields.owner")}
            />
          </div>
          <InputField<ProposalFormValues>
            name="contactPerson"
            placeholder={tPh("personName")}
            label={t("fields.contactPerson")}
          />
          <TextareaField<ProposalFormValues>
            name="requirement"
            label={t("fields.requirement")}
            placeholder={t("placeholders.requirement")}
            rows={6}
          />
        </FormBox>
      </FormProvider>
    </StepShell>
  );
};

type DocumentsForm = ReturnType<typeof useForm<DocumentsFormValues>>;

/** Biểu tượng tình trạng từng tài liệu: bút = bản nháp, tick = bản chính thức. */
const DocStatusIcon = ({ form, index }: { form: DocumentsForm; index: number }) => {
  const status = useWatch({ control: form.control, name: `documents.${index}.status` });
  const isFinal = status === "final";
  const Icon = isFinal ? FileCheck2 : FilePen;
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-10 items-center justify-center md:mt-6",
        isFinal ? "text-success" : "text-warning",
      )}
    >
      <Icon className="size-5" />
    </span>
  );
};

/** Vòng "bản chính thức / tổng tài liệu" kèm 2 bộ đếm có biểu tượng. */
const DocumentsSummary = ({ form }: { form: DocumentsForm }) => {
  const t = useTranslations("approvalWorkflows");
  const documents = useWatch({ control: form.control, name: "documents" });
  if (documents.length === 0) return null;
  const final = documents.filter((d) => d.status === "final").length;

  return (
    <div className="bg-muted/50 flex items-center gap-5 rounded-xl p-4">
      <ProgressRing
        percent={(final / documents.length) * 100}
        label={`${final}/${documents.length}`}
      >{`${final}/${documents.length}`}</ProgressRing>
      <span
        className="text-success inline-flex items-center gap-1.5 text-sm font-semibold"
        title={t("documentStatus.final")}
      >
        <FileCheck2 className="size-5" />
        {final}
      </span>
      <span
        className="text-warning inline-flex items-center gap-1.5 text-sm font-semibold"
        title={t("documentStatus.draft")}
      >
        <FilePen className="size-5" />
        {documents.length - final}
      </span>
    </div>
  );
};

export const DocumentsStepEditor = ({ process }: StepEditorProps) => {
  const t = useTranslations("approvalWorkflows");
  const tPh = useTranslations("placeholders");
  const tTip = useTranslations("fieldTooltips");
  const canEdit = useCanEdit();
  const form = useForm<DocumentsFormValues>({
    resolver: zodResolver(documentsSchema),
    disabled: !canEdit,
    defaultValues: toDocumentsValues(process),
  });
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "documents" });
  const step = useStepForm({
    process,
    stepKey: "DOCUMENTS",
    form,
    toPatch: ({ documents }) => ({ documents }),
  });

  return (
    <StepShell
      stepKey="DOCUMENTS"
      status={process.stepStatus.DOCUMENTS}
      formId="step-documents"
      canEdit={canEdit}
      isPending={step.isPending}
      canReopen={step.canReopen}
      onSaveAndComplete={step.saveAndComplete}
      onReopen={step.reopen}
    >
      <FormProvider {...form}>
        <FormBox id="step-documents" onSubmit={step.save}>
          <DocumentsSummary form={form} />
          {fields.length === 0 && (
            <p className="text-muted-foreground flex items-center gap-2 text-sm">
              <FilePlus2 className="size-5" />
              {t("emptyDocuments")}
            </p>
          )}
          {fields.map((field, index) => (
            <div
              key={field.id}
              className="grid grid-cols-1 gap-3 md:grid-cols-[auto_1fr_12rem_auto]"
            >
              <DocStatusIcon form={form} index={index} />
              <InputField<DocumentsFormValues>
                name={`documents.${index}.name`}
                placeholder={tPh("documentName2")}
                label={t("fields.documentName")}
              />
              <SelectField<DocumentsFormValues>
                name={`documents.${index}.status`}
                tooltip={tTip("workflow.documentStatus")}
                label={t("fields.documentStatus")}
                options={DOCUMENT_STATUSES.map((s) => ({
                  value: s,
                  label: t(`documentStatus.${s}`),
                }))}
              />
              {canEdit && (
                <AppButton
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="md:mt-6"
                  aria-label={t("removeRow")}
                  onClick={() => remove(index)}
                >
                  <Trash2 className="size-4" />
                </AppButton>
              )}
            </div>
          ))}
          {canEdit && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<Plus className="size-4" />}
              onClick={() => append({ name: "", status: "draft" })}
            >
              {t("addDocument")}
            </AppButton>
          )}
        </FormBox>
      </FormProvider>
    </StepShell>
  );
};

const QuotationSummary = ({ form }: { form: ReturnType<typeof useForm<QuotationFormValues>> }) => {
  const t = useTranslations("approvalWorkflows");
  const tCategory = useTranslations("companyExpenses.category");
  const items = useWatch({ control: form.control, name: "items" });
  const total = quotationTotal(items);
  const rows = QUOTATION_CATEGORIES.map((category) => ({
    category,
    sub: quotationTotal(items.filter((i) => i.category === category)),
  })).filter((row) => row.sub > 0);
  if (total === 0) return null;

  return (
    <div className="bg-muted/50 flex flex-col items-center gap-5 rounded-xl p-4 sm:flex-row">
      <DonutChart
        size={140}
        thickness={28}
        showPercent
        ariaLabel={t("quotationTotal")}
        segments={rows.map(({ category, sub }) => ({
          label: tCategory(category),
          value: sub,
          color: EXPENSE_CATEGORY_COLORS[category],
        }))}
        center={
          <span className="text-foreground text-sm font-extrabold tabular-nums">
            {formatVndCompact(total)}
          </span>
        }
      />
      <DonutLegend
        items={rows.map(({ category, sub }) => ({
          key: category,
          label: tCategory(category),
          color: EXPENSE_CATEGORY_COLORS[category],
          value: formatVndCompact(sub),
          share: calculateDonutShare(sub, total),
        }))}
      />
    </div>
  );
};

export const QuotationStepEditor = ({ process }: StepEditorProps) => {
  const tPh = useTranslations("placeholders");
  const t = useTranslations("approvalWorkflows");
  const tCategory = useTranslations("companyExpenses.category");
  const tTip = useTranslations("fieldTooltips");
  const canEdit = useCanEdit();
  const form = useForm<QuotationFormValues>({
    resolver: zodResolver(quotationSchema),
    disabled: !canEdit,
    defaultValues: toQuotationValues(process),
  });
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "items" });
  const step = useStepForm({
    process,
    stepKey: "QUOTATION",
    form,
    toPatch: (values) => ({ quotation: values }),
  });

  return (
    <StepShell
      stepKey="QUOTATION"
      status={process.stepStatus.QUOTATION}
      formId="step-quotation"
      canEdit={canEdit}
      isPending={step.isPending}
      canReopen={step.canReopen}
      onSaveAndComplete={step.saveAndComplete}
      onReopen={step.reopen}
    >
      <FormProvider {...form}>
        <FormBox id="step-quotation" onSubmit={step.save}>
          {fields.length === 0 && (
            <p className="text-muted-foreground text-sm">{t("emptyQuotation")}</p>
          )}
          {fields.map((field, index) => (
            <div
              key={field.id}
              className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_12rem_11rem_auto]"
            >
              <InputField<QuotationFormValues>
                name={`items.${index}.name`}
                placeholder={tPh("itemName")}
                label={t("fields.itemName")}
              />
              <SelectField<QuotationFormValues>
                name={`items.${index}.category`}
                tooltip={tTip("workflow.itemCategory")}
                label={t("fields.itemCategory")}
                options={QUOTATION_CATEGORIES.map((c) => ({ value: c, label: tCategory(c) }))}
              />
              <InputField<QuotationFormValues>
                name={`items.${index}.amount`}
                placeholder={tPh("money")}
                type="number"
                unit={getDongSymbol()}
                label={t("fields.itemAmount")}
              />
              {canEdit && (
                <AppButton
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="md:mt-6"
                  aria-label={t("removeRow")}
                  onClick={() => remove(index)}
                >
                  <Trash2 className="size-4" />
                </AppButton>
              )}
            </div>
          ))}
          {canEdit && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<Plus className="size-4" />}
              onClick={() => append({ name: "", category: "PERSONNEL", amount: 0 })}
            >
              {t("addItem")}
            </AppButton>
          )}
          <QuotationSummary form={form} />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <DatePickerField<QuotationFormValues>
              name="sentDate"
              tooltip={tTip("workflow.sentDate")}
              label={t("fields.sentDate")}
            />
            <InputField<QuotationFormValues>
              name="validDays"
              tooltip={tTip("workflow.validDays")}
              placeholder={tPh("validDays")}
              type="number"
              unit={t("dayUnit")}
              label={t("fields.validDays")}
            />
          </div>
        </FormBox>
      </FormProvider>
    </StepShell>
  );
};

const APPROVAL_VISUAL: Record<ContractApproval, { icon: LucideIcon; active: string }> = {
  draft: { icon: PenLine, active: "border-primary bg-brand-soft text-primary" },
  pending: { icon: Hourglass, active: "border-warning bg-warning-soft text-warning" },
  approved: { icon: BadgeCheck, active: "border-success bg-success-soft text-success" },
  rejected: { icon: XCircle, active: "border-destructive bg-destructive/10 text-destructive" },
};

/** Chọn trạng thái duyệt hợp đồng bằng 4 ô biểu tượng (thay ô chọn dạng chữ). */
const ApprovalTrack = ({
  form,
  disabled,
}: {
  form: ReturnType<typeof useForm<ContractFormValues>>;
  disabled: boolean;
}) => {
  const t = useTranslations("approvalWorkflows");
  const value = useWatch({ control: form.control, name: "approvalStatus" });

  return (
    <div
      role="radiogroup"
      aria-label={t("fields.approvalStatus")}
      className="grid grid-cols-4 gap-2"
    >
      {CONTRACT_APPROVALS.map((status) => {
        const { icon: Icon, active } = APPROVAL_VISUAL[status];
        const selected = value === status;
        return (
          <button
            key={status}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            onClick={() => form.setValue("approvalStatus", status, { shouldDirty: true })}
            className={cn(
              "focus-visible:ring-ring/50 flex flex-col items-center gap-1.5 rounded-2xl border-2 p-3 text-xs font-semibold transition-colors outline-none focus-visible:ring-2 disabled:cursor-not-allowed",
              selected
                ? active
                : "border-border text-muted-foreground enabled:hover:border-primary/35",
            )}
          >
            <Icon className="size-6" />
            {t(`approval.${status}`)}
          </button>
        );
      })}
    </div>
  );
};

export const ContractStepEditor = ({ process }: StepEditorProps) => {
  const tPh = useTranslations("placeholders");
  const t = useTranslations("approvalWorkflows");
  const tTip = useTranslations("fieldTooltips");
  const canEdit = useCanEdit();
  const form = useForm<ContractFormValues>({
    resolver: zodResolver(contractSchema),
    disabled: !canEdit,
    defaultValues: toContractValues(process),
  });
  const step = useStepForm({
    process,
    stepKey: "CONTRACT",
    form,
    toPatch: (contract) => ({ contract }),
  });

  return (
    <StepShell
      stepKey="CONTRACT"
      status={process.stepStatus.CONTRACT}
      formId="step-contract"
      canEdit={canEdit}
      isPending={step.isPending}
      canReopen={step.canReopen}
      onSaveAndComplete={step.saveAndComplete}
      onReopen={step.reopen}
    >
      <FormProvider {...form}>
        <FormBox id="step-contract" onSubmit={step.save}>
          <p
            title={t("contractValueTitle")}
            className="bg-muted/50 text-foreground inline-flex items-center gap-2 rounded-full px-4 py-2 text-lg font-extrabold tabular-nums"
          >
            <HandCoins className="text-primary size-5" />
            {formatVndCompact(quotationTotal(process.quotation.items))}
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InputField<ContractFormValues>
              name="contractNo"
              placeholder={tPh("contractNumber")}
              label={t("fields.contractNo")}
            />
            <DatePickerField<ContractFormValues> name="signedDate" label={t("fields.signedDate")} />
            <InputField<ContractFormValues>
              name="approver"
              tooltip={tTip("workflow.approver")}
              placeholder={tPh("personName")}
              label={t("fields.approver")}
            />
          </div>
          <ApprovalTrack form={form} disabled={!canEdit} />
        </FormBox>
      </FormProvider>
    </StepShell>
  );
};

/** Dòng thời gian dự án: biểu tượng bắt đầu → cờ kết thúc, số ngày ở giữa. Chỉ hiện khi đủ 2 mốc ngày hợp lệ. */
const DeploymentTimeline = ({
  form,
}: {
  form: ReturnType<typeof useForm<DeploymentFormValues>>;
}) => {
  const t = useTranslations("approvalWorkflows");
  const [startDate, plannedEndDate] = useWatch({
    control: form.control,
    name: ["startDate", "plannedEndDate"],
  });
  if (!startDate || !plannedEndDate || plannedEndDate < startDate) return null;
  const days = Math.round((Date.parse(plannedEndDate) - Date.parse(startDate)) / 86_400_000);

  return (
    <div className="bg-muted/50 space-y-3 rounded-xl p-4">
      <div className="flex items-center gap-3">
        <PlayCircle className="text-primary size-6 shrink-0" />
        <span aria-hidden className="bg-primary/30 relative h-1.5 flex-1 rounded-full">
          <span className="bg-primary absolute inset-y-0 left-0 w-1/3 rounded-full" />
        </span>
        <Flag className="text-success size-6 shrink-0" />
      </div>
      <div className="text-muted-foreground flex items-center justify-between gap-3 text-xs tabular-nums">
        <span>{formatDisplayDate(startDate)}</span>
        <span className="text-foreground inline-flex items-center gap-1 font-semibold">
          <CalendarClock className="size-3.5" />
          {t("durationDays", { days })}
        </span>
        <span>{formatDisplayDate(plannedEndDate)}</span>
      </div>
    </div>
  );
};

export const DeploymentStepEditor = ({ process }: StepEditorProps) => {
  const tPh = useTranslations("placeholders");
  const t = useTranslations("approvalWorkflows");
  const canEdit = useCanEdit();
  const form = useForm<DeploymentFormValues>({
    resolver: zodResolver(deploymentSchema),
    disabled: !canEdit,
    defaultValues: toDeploymentValues(process),
  });
  const step = useStepForm({
    process,
    stepKey: "DEPLOYMENT",
    form,
    toPatch: (deployment) => ({ deployment }),
  });

  return (
    <StepShell
      stepKey="DEPLOYMENT"
      status={process.stepStatus.DEPLOYMENT}
      formId="step-deployment"
      canEdit={canEdit}
      isPending={step.isPending}
      canReopen={step.canReopen}
      onSaveAndComplete={step.saveAndComplete}
      onReopen={step.reopen}
    >
      <FormProvider {...form}>
        <FormBox id="step-deployment" onSubmit={step.save}>
          <DeploymentTimeline form={form} />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InputField<DeploymentFormValues>
              name="projectName"
              placeholder={tPh("projectName")}
              label={t("fields.projectName")}
            />
            <InputField<DeploymentFormValues>
              name="manager"
              placeholder={tPh("personName")}
              label={t("fields.manager")}
            />
            <DatePickerField<DeploymentFormValues> name="startDate" label={t("fields.startDate")} />
            <DatePickerField<DeploymentFormValues>
              name="plannedEndDate"
              label={t("fields.plannedEndDate")}
            />
          </div>
        </FormBox>
      </FormProvider>
    </StepShell>
  );
};
