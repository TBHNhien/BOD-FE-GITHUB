"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { ClipboardCheck, Plus, Save, Trash2, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useFieldArray, useForm, useWatch } from "react-hook-form";
import {
  AppButton,
  DatePickerField,
  FormDrawer,
  InputField,
  MoneyField,
  MultiSelectField,
  SelectField,
  Skeleton,
  SwitchField,
  TextareaField,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { useProjectDossierRefresh } from "../hooks/useProjectDossier";
import { projectQueries } from "../queries/project.queries";
import {
  ACCEPTANCE_FORM_DEFAULTS,
  ACCEPTANCE_FORM_FIELD_MAP,
  acceptanceSchema,
  addendumDisplayName,
  addendumDisplayNumber,
  EMPTY_ACCEPTANCE_LINE,
  toAcceptanceFormValues,
  toAcceptanceWrite,
  type AcceptanceFormValues,
} from "../schemas/project-dossier.schema";
import { createAcceptance, updateAcceptance } from "../services/project-dossier.service";
import type { ProjectDetail, ProjectPhase } from "../types/project.type";
import { buildAcceptanceAutofillValues } from "../utils/project-dossier.autofill";
import {
  canAttachFilesToStatus,
  confirmedSowVersionOptions,
  DOSSIER_LIST_PARAMS,
  type SowVersionOption,
} from "../utils/project-dossier.utils";
import { DEFAULT_CURRENCY } from "../utils/project.money";
import { ProjectDocumentFilesPanel } from "./ProjectDocumentFilesPanel";

const FORM_ID = "project-acceptance-form";

/** Tạo (`acceptanceId = null`) hoặc sửa bản nháp biên bản nghiệm thu; bản đã ký / trình chỉ xem. */
export const ProjectAcceptanceFormDrawer = ({
  open,
  onOpenChange,
  project,
  phases,
  acceptanceId,
  canUpdate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: ProjectDetail;
  phases: readonly ProjectPhase[];
  acceptanceId: number | null;
  canUpdate: boolean;
}) => {
  const t = useTranslations("projects.acceptances");
  const tPh = useTranslations("placeholders");
  const tSows = useTranslations("projects.sows");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const projectId = String(project.id);
  const refresh = useProjectDossierRefresh(projectId);
  const isEdit = acceptanceId !== null;

  const detail = useQuery({
    ...projectQueries.acceptance(projectId, String(acceptanceId ?? "")),
    enabled: open && isEdit,
  });

  const editable = canUpdate && (!isEdit || detail.data?.status === "DRAFT");

  const form = useForm<AcceptanceFormValues>({
    resolver: zodResolver(acceptanceSchema),
    disabled: !editable,
    defaultValues: ACCEPTANCE_FORM_DEFAULTS,
  });
  const phaseLines = useFieldArray({ control: form.control, name: "phases" });
  const watchedPhases = useWatch({ control: form.control, name: "phases" });

  useEffect(() => {
    if (!open) return;
    if (!isEdit) {
      form.reset(ACCEPTANCE_FORM_DEFAULTS);
      return;
    }
    if (detail.data) form.reset(toAcceptanceFormValues(detail.data));
  }, [detail.data, form, isEdit, open]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => {
      const payload = toAcceptanceWrite(values, project.projectRevision ?? 0);
      return isEdit
        ? updateAcceptance(projectId, acceptanceId, payload)
        : createAcceptance(projectId, payload);
    },
    fieldMapping: ACCEPTANCE_FORM_FIELD_MAP,
    successMessage: isEdit ? t("updatedSuccess") : t("createdSuccess"),
    onSuccess: async () => {
      onOpenChange(false);
      await refresh();
    },
  });

  const sowsQuery = useQuery({
    ...projectQueries.sows(projectId, DOSSIER_LIST_PARAMS),
    enabled: open,
  });
  const sows = sowsQuery.data?.items;

  const addendaQuery = useQuery({
    ...projectQueries.addenda(projectId, { ...DOSSIER_LIST_PARAMS, status: "SIGNED" }),
    enabled: open,
  });
  const addendumOptions = (addendaQuery.data?.items ?? []).map((addendum) => ({
    value: addendum.id,
    label: `${addendumDisplayNumber(addendum)} · ${addendumDisplayName(addendum)}`,
  }));

  const versionOptionsFor = (phaseId: string): SowVersionOption[] => {
    if (!sows || !phaseId) return [];
    return confirmedSowVersionOptions(sows, Number(phaseId), (number) =>
      tSows("versionLabel", { number }),
    );
  };

  useEffect(() => {
    if (!sows || !editable) return;
    (watchedPhases ?? []).forEach((line, index) => {
      const selectedIds = line?.sowVersionIds ?? [];
      if (selectedIds.length === 0) return;
      const allowed = new Set(
        confirmedSowVersionOptions(sows, Number(line?.phaseId), (number) => String(number)).map(
          (option) => option.value,
        ),
      );
      const kept = selectedIds.filter((id) => allowed.has(id));
      if (kept.length !== selectedIds.length) {
        form.setValue(`phases.${index}.sowVersionIds`, kept, { shouldDirty: true });
      }
    });
  }, [editable, form, sows, watchedPhases]);

  const phaseOptions = [...phases]
    .sort((a, b) => a.sequence - b.sequence)
    .map((phase) => ({ value: String(phase.id), label: phase.name }));
  const valueKindOptions = [
    { value: "MONETARY", label: t("fields.valueKindMonetary") },
    { value: "TECHNICAL_ONLY", label: t("fields.valueKindTechnicalOnly") },
  ];
  const currency = detail.data?.currency ?? project.contract?.currency ?? DEFAULT_CURRENCY;

  const title = (() => {
    if (!isEdit) return t("createTitle");
    return editable ? t("editTitle") : t("viewTitle");
  })();

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      icon={<ClipboardCheck className="size-4" />}
      footer={
        editable ? (
          <>
            {!isEdit && (
              <AppButton
                type="button"
                variant="outline"
                size="lg"
                className="mr-auto"
                leftIcon={<Zap className="text-warning size-4" />}
                onClick={() => form.reset(buildAcceptanceAutofillValues(phases))}
              >
                {tCommon("autofill")}
              </AppButton>
            )}
            <AppButton
              type="button"
              variant="outline"
              size="lg"
              onClick={() => onOpenChange(false)}
            >
              {tCommon("cancel")}
            </AppButton>
            <AppButton
              type="submit"
              form={FORM_ID}
              size="lg"
              loading={isPending}
              leftIcon={<Save className="size-4" />}
            >
              {tCommon("save")}
            </AppButton>
          </>
        ) : undefined
      }
    >
      {isEdit && detail.isPending && <Skeleton className="h-40 w-full rounded-xl" />}
      <FormProvider {...form}>
        <form
          id={FORM_ID}
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            if (editable) submitForm();
          }}
        >
          {isEdit && !editable && !detail.isPending && (
            <p className="text-muted-foreground text-xs">{t("lockedHint")}</p>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField<AcceptanceFormValues>
              name="number"
              placeholder={tPh("acceptanceNumber")}
              label={t("fields.number")}
              required
            />
            <DatePickerField<AcceptanceFormValues>
              name="acceptanceDate"
              label={t("fields.acceptanceDate")}
            />
          </div>
          <InputField<AcceptanceFormValues>
            name="name"
            placeholder={tPh("acceptanceName")}
            label={t("fields.name")}
            required
          />
          <TextareaField<AcceptanceFormValues>
            name="resultSummary"
            placeholder={tPh("resultSummary")}
            label={t("fields.resultSummary")}
            rows={2}
          />
          <MultiSelectField<AcceptanceFormValues>
            name="basisAddendumIds"
            tooltip={tTip("acceptance.basisAddendumIds")}
            label={t("fields.basisAddendumIds")}
            options={addendumOptions}
            loading={addendaQuery.isPending}
            emptyText={t("fields.basisAddendumIdsEmpty")}
          />

          <div className="flex items-center justify-between gap-3">
            <h3 className="text-foreground text-sm font-semibold">{t("linesTitle")}</h3>
            {editable && (
              <AppButton
                type="button"
                size="sm"
                variant="outline"
                leftIcon={<Plus className="size-3.5" />}
                onClick={() => phaseLines.append(EMPTY_ACCEPTANCE_LINE)}
              >
                {t("addLine")}
              </AppButton>
            )}
          </div>

          <ul className="space-y-4">
            {phaseLines.fields.map((field, index) => {
              const valueKind = watchedPhases?.[index]?.valueKind ?? "MONETARY";
              return (
                <li key={field.id} className="bg-muted/40 space-y-4 rounded-xl p-4">
                  <SelectField<AcceptanceFormValues>
                    name={`phases.${index}.phaseId`}
                    label={t("fields.phaseId")}
                    options={phaseOptions}
                    required
                  />
                  <TextareaField<AcceptanceFormValues>
                    name={`phases.${index}.acceptedContent`}
                    placeholder={tPh("acceptedContent")}
                    label={t("fields.acceptedContent")}
                    rows={2}
                    required
                  />
                  <SelectField<AcceptanceFormValues>
                    name={`phases.${index}.valueKind`}
                    tooltip={tTip("acceptance.valueKind")}
                    label={t("fields.valueKind")}
                    options={valueKindOptions}
                    required
                  />
                  {valueKind === "MONETARY" && (
                    <MoneyField<AcceptanceFormValues>
                      name={`phases.${index}.acceptedValue`}
                      tooltip={tTip("acceptance.acceptedValue")}
                      placeholder={tPh("money")}
                      label={t("fields.acceptedValue")}
                      currency={currency}
                      required
                    />
                  )}
                  <MultiSelectField<AcceptanceFormValues>
                    name={`phases.${index}.sowVersionIds`}
                    tooltip={tTip("acceptance.sowVersionIds")}
                    label={t("fields.sowVersionIds")}
                    options={versionOptionsFor(watchedPhases?.[index]?.phaseId ?? "")}
                    loading={sowsQuery.isPending}
                    emptyText={t("fields.sowVersionIdsEmpty")}
                  />
                  <SwitchField<AcceptanceFormValues>
                    name={`phases.${index}.completesPhaseScope`}
                    tooltip={tTip("acceptance.completesPhaseScope")}
                    label={t("fields.completesPhaseScope")}
                  />
                  <TextareaField<AcceptanceFormValues>
                    name={`phases.${index}.remainingIssues`}
                    tooltip={tTip("acceptance.remainingIssues")}
                    placeholder={tPh("remainingIssues")}
                    label={t("fields.remainingIssues")}
                    rows={2}
                  />
                  <DatePickerField<AcceptanceFormValues>
                    name={`phases.${index}.issueDueDate`}
                    tooltip={tTip("acceptance.issueDueDate")}
                    label={t("fields.issueDueDate")}
                  />
                  {editable && phaseLines.fields.length > 1 && (
                    <AppButton
                      type="button"
                      size="sm"
                      variant="outline"
                      leftIcon={<Trash2 className="size-3.5" />}
                      onClick={() => phaseLines.remove(index)}
                    >
                      {t("removeLine")}
                    </AppButton>
                  )}
                </li>
              );
            })}
          </ul>
        </form>
      </FormProvider>

      {isEdit && detail.data && (
        <div className="border-border mt-6 border-t pt-5">
          <ProjectDocumentFilesPanel
            projectId={projectId}
            projectRevision={project.projectRevision ?? 0}
            target={{ kind: "acceptance", acceptanceId }}
            files={detail.data.files ?? []}
            canAttach={canUpdate && canAttachFilesToStatus(detail.data.status)}
            canDetach={editable}
            onChanged={refresh}
          />
        </div>
      )}
    </FormDrawer>
  );
};
