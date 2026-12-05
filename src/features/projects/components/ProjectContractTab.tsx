"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FilePenLine, FileText, PenLine, Plus, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import {
  AppButton,
  DatePickerField,
  EmptyState,
  ErrorState,
  FormSection,
  InputField,
  MoneyField,
  SelectField,
  Skeleton,
  TextareaField,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { PROJECT_CONTRACT_STATUS_LIST } from "../constants/project.constants";
import { useProjectDossierRefresh } from "../hooks/useProjectDossier";
import { projectKeys, projectQueries } from "../queries/project.queries";
import {
  CONTRACT_FORM_DEFAULTS,
  CONTRACT_FORM_FIELD_MAP,
  contractSchema,
  toContractFormValues,
  toContractWrite,
  type ContractFormValues,
} from "../schemas/project.schema";
import { signProjectContract } from "../services/project-dossier.service";
import { upsertProjectContract } from "../services/project.service";
import type { ProjectDetail } from "../types/project.type";
import { buildContractAutofillValues } from "../utils/project-dossier.autofill";
import { moneyOrDash } from "../utils/project-dossier.utils";
import { EM_DASH } from "../utils/project.metrics";
import { formatProjectMoney } from "../utils/project.money";
import { ProjectContractCorrectionDrawer } from "./ProjectContractCorrectionDrawer";
import { ProjectDocumentFilesPanel } from "./ProjectDocumentFilesPanel";
import { ProjectSignDrawer } from "./ProjectSignDrawer";

export const ProjectContractTab = ({
  project,
  canUpdate,
  canConfirm,
  canCorrect,
  onBindSubmit,
}: {
  project: ProjectDetail;
  canUpdate: boolean;
  /** `Project.DocumentConfirm` — cho phép ghi nhận ký hợp đồng nháp. */
  canConfirm: boolean;
  /** `Project.DocumentCorrect` — cho phép sửa sai hợp đồng đã ký. */
  canCorrect: boolean;
  onBindSubmit?: (submit: (() => void) | null) => void;
}) => {
  const t = useTranslations("projects.contract");
  const tDossier = useTranslations("projects.dossier");
  const tStatus = useTranslations("projects.contractStatus");
  const tProjects = useTranslations("projects");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const projectId = String(project.id);
  const [isComposing, setIsComposing] = useState(false);
  const [signOpen, setSignOpen] = useState(false);
  const [correctionOpen, setCorrectionOpen] = useState(false);
  const refreshDossier = useProjectDossierRefresh(projectId);

  const contractQuery = useQuery(projectQueries.contract(projectId));
  const isLocked = contractQuery.data != null && contractQuery.data.status !== "DRAFT";
  const canEdit = canUpdate && !isLocked;

  const form = useForm<ContractFormValues>({
    resolver: zodResolver(contractSchema),
    disabled: !canEdit,
    defaultValues: CONTRACT_FORM_DEFAULTS,
  });

  const [status, contractValue, taxAmount, currency] = useWatch({
    control: form.control,
    name: ["status", "contractValue", "taxAmount", "currency"],
  });

  useEffect(() => {
    if (contractQuery.isSuccess && contractQuery.data) {
      form.reset(toContractFormValues(contractQuery.data), { keepDirtyValues: true });
    }
  }, [contractQuery.data, contractQuery.isSuccess, form]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      upsertProjectContract(projectId, toContractWrite(values, project.projectRevision ?? 0)),
    fieldMapping: CONTRACT_FORM_FIELD_MAP,
    successMessage: tProjects("contractSaved"),
    onSuccess: async (saved) => {
      form.reset(toContractFormValues(saved));
      setIsComposing(false);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: projectKeys.contract(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true }),
        queryClient.invalidateQueries({ queryKey: projectKeys.finances(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.financeLatest(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
      ]);
    },
  });

  useEffect(() => {
    if (!onBindSubmit) return;
    onBindSubmit(canEdit ? submitForm : null);
    return () => onBindSubmit(null);
  }, [canEdit, onBindSubmit, submitForm]);

  const statusOptions = PROJECT_CONTRACT_STATUS_LIST.map((code) => ({
    value: code,
    label: tStatus(code),
  }));

  const currencyLocked = Boolean(project.latestFinance);
  const previewTotal = (() => {
    const value = Number(contractValue || 0);
    const tax = taxAmount ? Number(taxAmount) : null;
    if (!Number.isFinite(value)) return null;
    if (tax === null || !Number.isFinite(tax)) return null;
    return value + tax;
  })();

  if (contractQuery.isPending) {
    return <Skeleton className="h-64 w-full rounded-2xl" />;
  }

  if (contractQuery.isError) {
    return <ErrorState error={contractQuery.error} onRetry={() => void contractQuery.refetch()} />;
  }

  // Khi đã có hợp đồng từ BE thì luôn hiện form; isComposing chỉ dùng lúc thêm mới.
  const showForm = contractQuery.data !== null || isComposing;

  if (!showForm) {
    return (
      <EmptyState
        title={t("emptyTitle")}
        description={t("emptyDescription")}
        action={
          canUpdate ? (
            <AppButton
              type="button"
              leftIcon={<Plus className="size-4" />}
              onClick={() => {
                form.reset({
                  ...CONTRACT_FORM_DEFAULTS,
                  name: project.name,
                  currency: "VND",
                });
                setIsComposing(true);
              }}
            >
              {t("add")}
            </AppButton>
          ) : undefined
        }
      />
    );
  }

  const contract = contractQuery.data;
  const canSign = canConfirm && contract !== null && contract.status === "DRAFT";
  const canCorrectContract = canCorrect && contract !== null && contract.status !== "DRAFT";
  const hasDossierValues =
    Boolean(contract?.baselineContractValue) || Boolean(contract?.addendumValueDelta);

  return (
    <>
      <FormProvider {...form}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (canEdit) submitForm();
          }}
        >
          <FormSection title={t("formTitle")} icon={<FileText className="size-5" />}>
            {isLocked && <p className="text-muted-foreground text-xs">{t("lockedHint")}</p>}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <InputField<ContractFormValues>
                name="contractNumber"
                label={t("fields.contractNumber")}
                required
              />
              <InputField<ContractFormValues> name="name" label={t("fields.name")} required />
            </div>

            <TextareaField<ContractFormValues>
              name="description"
              label={t("fields.description")}
              rows={3}
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <MoneyField<ContractFormValues>
                name="contractValue"
                label={t("fields.contractValue")}
                currency={currency || "VND"}
                required
              />
              <MoneyField<ContractFormValues>
                name="taxAmount"
                label={t("fields.taxAmount")}
                currency={currency || "VND"}
                helperText={t("taxHint")}
              />
              <div className="space-y-1.5">
                <p className="text-foreground text-sm font-medium">{t("fields.totalValue")}</p>
                <p className="text-foreground text-sm font-semibold tabular-nums">
                  {formatProjectMoney(previewTotal, currency || "VND") ?? EM_DASH}
                </p>
                <p className="text-muted-foreground text-xs">{t("totalHint")}</p>
              </div>
            </div>

            {hasDossierValues && (
              <dl className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="space-y-1">
                  <dt className="text-muted-foreground text-xs font-medium">
                    {tDossier("contractValues.baseline")}
                  </dt>
                  <dd className="text-foreground text-sm font-semibold tabular-nums">
                    {moneyOrDash(contract?.baselineContractValue, currency || "VND")}
                  </dd>
                </div>
                <div className="space-y-1">
                  <dt className="text-muted-foreground text-xs font-medium">
                    {tDossier("contractValues.addendumDelta")}
                  </dt>
                  <dd className="text-foreground text-sm font-semibold tabular-nums">
                    {moneyOrDash(contract?.addendumValueDelta, currency || "VND", { signed: true })}
                  </dd>
                </div>
                <div className="space-y-1">
                  <dt className="text-muted-foreground text-xs font-medium">
                    {tDossier("contractValues.current")}
                  </dt>
                  <dd className="text-foreground text-sm font-semibold tabular-nums">
                    {moneyOrDash(contract?.contractValue, currency || "VND")}
                  </dd>
                </div>
              </dl>
            )}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <InputField<ContractFormValues>
                name="currency"
                label={t("fields.currency")}
                disabled={currencyLocked || !canEdit}
                required
              />
              <SelectField<ContractFormValues>
                name="status"
                label={t("fields.status")}
                options={statusOptions}
                disabled
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <DatePickerField<ContractFormValues>
                name="signedDate"
                label={t("fields.signedDate")}
                required={status !== "DRAFT"}
              />
              <DatePickerField<ContractFormValues>
                name="effectiveDate"
                label={t("fields.effectiveDate")}
                required={status === "EFFECTIVE"}
              />
              <DatePickerField<ContractFormValues>
                name="expiryDate"
                label={t("fields.expiryDate")}
              />
            </div>

            <TextareaField<ContractFormValues>
              name="paymentTerms"
              label={t("fields.paymentTerms")}
              rows={2}
            />
            <TextareaField<ContractFormValues> name="notes" label={t("fields.notes")} rows={2} />

            {(canEdit || canSign || canCorrectContract) && (
              <div className="flex flex-wrap items-center gap-3">
                {canEdit && (
                  <AppButton
                    type="button"
                    variant="outline"
                    leftIcon={<Zap className="text-warning size-4" />}
                    onClick={() => form.reset(buildContractAutofillValues(project.name))}
                  >
                    {tCommon("autofill")}
                  </AppButton>
                )}
                {canCorrectContract && (
                  <AppButton
                    type="button"
                    variant="outline"
                    leftIcon={<FilePenLine className="size-4" />}
                    onClick={() => setCorrectionOpen(true)}
                  >
                    {tDossier("contractCorrection.button")}
                  </AppButton>
                )}
                {canEdit && (
                  <AppButton
                    type="submit"
                    loading={isPending}
                    leftIcon={<Save className="size-4" />}
                  >
                    {t("save")}
                  </AppButton>
                )}
                {canSign && (
                  <AppButton
                    type="button"
                    variant="outline"
                    disabled={form.formState.isDirty}
                    leftIcon={<PenLine className="size-4" />}
                    onClick={() => setSignOpen(true)}
                  >
                    {tDossier("contractSign.button")}
                  </AppButton>
                )}
                {canSign && form.formState.isDirty && (
                  <p className="text-muted-foreground text-xs">
                    {tDossier("contractSign.saveFirst")}
                  </p>
                )}
              </div>
            )}
          </FormSection>
        </form>
      </FormProvider>

      {contract !== null && (
        <div className="border-border bg-card mt-4 rounded-2xl border p-5 shadow-2xs">
          <ProjectDocumentFilesPanel
            projectId={projectId}
            projectRevision={project.projectRevision ?? 0}
            target={{ kind: "contract" }}
            files={contract.files ?? []}
            canAttach={canUpdate}
            canDetach={canEdit}
            onChanged={refreshDossier}
          />
        </div>
      )}

      {contract !== null && canCorrectContract && (
        <ProjectContractCorrectionDrawer
          open={correctionOpen}
          onOpenChange={setCorrectionOpen}
          projectId={projectId}
          projectRevision={project.projectRevision ?? 0}
          contract={contract}
        />
      )}

      <ProjectSignDrawer
        open={signOpen}
        onOpenChange={setSignOpen}
        projectId={projectId}
        title={tDossier("contractSign.title")}
        description={contract ? `${contract.contractNumber} · ${contract.name}` : undefined}
        withEffectiveDate
        submitLabel={tDossier("contractSign.button")}
        successMessage={tDossier("contractSign.success")}
        onSubmit={(values) =>
          signProjectContract(projectId, {
            expectedProjectRevision: project.projectRevision ?? 0,
            signedDate: values.signedDate,
            effectiveDate: values.effectiveDate || null,
            missingSignedCopyReason: values.missingSignedCopyReason || null,
          })
        }
      />
    </>
  );
};
