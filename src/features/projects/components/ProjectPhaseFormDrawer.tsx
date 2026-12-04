"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Layers, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import {
  AppButton,
  DatePickerField,
  FormDrawer,
  InputField,
  SelectField,
  TextareaField,
} from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import {
  NEXT_PHASE_STATUSES,
  PROJECT_LIFECYCLE,
  PROJECT_PHASE_STATUS,
  PROJECT_PHASE_STATUS_LIST,
} from "../constants/project.constants";
import { projectKeys } from "../queries/project.queries";
import {
  PHASE_FORM_DEFAULTS,
  PHASE_FORM_FIELD_MAP,
  phaseSchema,
  toPhaseCreate,
  toPhaseFormValues,
  toPhaseUpdate,
  type PhaseFormValues,
} from "../schemas/project.schema";
import { createProjectPhase, updateProjectPhase } from "../services/project.service";
import type { ProjectDetail, ProjectPhase } from "../types/project.type";
import { buildPhaseAutofillValues } from "../utils/project.autofill";

const FORM_ID = "project-phase-form";

export const ProjectPhaseFormDrawer = ({
  open,
  onOpenChange,
  project,
  phase,
  nextSequence,
  canUpdate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: ProjectDetail;
  phase: ProjectPhase | null;
  nextSequence: number;
  canUpdate: boolean;
}) => {
  const t = useTranslations("projects.phases");
  const tStatus = useTranslations("projects.phaseStatus");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const projectId = String(project.id);
  const isEdit = phase !== null;
  const projectAccepted = project.status === PROJECT_LIFECYCLE.ACCEPTED;
  const statusLocked = projectAccepted || !canUpdate;

  const form = useForm<PhaseFormValues>({
    resolver: zodResolver(phaseSchema),
    disabled: !canUpdate,
    defaultValues: PHASE_FORM_DEFAULTS,
  });

  useEffect(() => {
    if (!open) return;
    if (phase) {
      form.reset(toPhaseFormValues(phase));
      return;
    }
    form.reset({
      ...PHASE_FORM_DEFAULTS,
      sequence: nextSequence,
      status: PROJECT_PHASE_STATUS.PLANNED,
      progressPercent: 0,
    });
  }, [form, nextSequence, open, phase]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => {
      const revision = project.projectRevision ?? 0;
      return isEdit
        ? updateProjectPhase(projectId, phase.id, toPhaseUpdate(values, revision))
        : createProjectPhase(projectId, toPhaseCreate(values, revision));
    },
    fieldMapping: PHASE_FORM_FIELD_MAP,
    successMessage: isEdit ? t("updatedSuccess") : t("createdSuccess"),
    onSuccess: async () => {
      onOpenChange(false);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: projectKeys.phases(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true }),
        queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
      ]);
    },
  });

  const currentStatus = phase?.status ?? PROJECT_PHASE_STATUS.PLANNED;
  const allowedStatuses = isEdit
    ? [currentStatus, ...NEXT_PHASE_STATUSES[currentStatus]]
    : [PROJECT_PHASE_STATUS.PLANNED];
  const statusOptions = (isEdit ? PROJECT_PHASE_STATUS_LIST : allowedStatuses)
    .filter((code) => !isEdit || allowedStatuses.includes(code))
    .map((code) => ({ value: code, label: tStatus(code) }));

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("editTitle") : t("createTitle")}
      icon={<Layers className="size-4" />}
      footer={
        canUpdate ? (
          <>
            {ENV.IS_LOCAL && !isEdit && (
              <AppButton
                type="button"
                variant="outline"
                size="lg"
                leftIcon={<Zap className="text-warning size-4" />}
                onClick={() => form.reset(buildPhaseAutofillValues(nextSequence))}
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
      <FormProvider {...form}>
        <form
          id={FORM_ID}
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            if (canUpdate) submitForm();
          }}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField<PhaseFormValues> name="code" label={t("fields.code")} required />
            <InputField<PhaseFormValues>
              name="sequence"
              type="number"
              min={1}
              label={t("fields.sequence")}
              required
            />
          </div>
          <InputField<PhaseFormValues> name="name" label={t("fields.name")} required />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SelectField<PhaseFormValues>
              name="status"
              label={t("fields.status")}
              options={statusOptions}
              disabled={statusLocked || !isEdit}
              required
            />
            <InputField<PhaseFormValues>
              name="progressPercent"
              type="number"
              min={0}
              max={100}
              step="0.01"
              label={t("fields.progressPercent")}
              required
            />
          </div>
          <TextareaField<PhaseFormValues>
            name="description"
            label={t("fields.description")}
            rows={2}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DatePickerField<PhaseFormValues>
              name="plannedStartDate"
              label={t("fields.plannedStartDate")}
            />
            <DatePickerField<PhaseFormValues>
              name="plannedEndDate"
              label={t("fields.plannedEndDate")}
            />
            <DatePickerField<PhaseFormValues>
              name="actualStartDate"
              label={t("fields.actualStartDate")}
            />
            <DatePickerField<PhaseFormValues>
              name="actualEndDate"
              label={t("fields.actualEndDate")}
            />
            <DatePickerField<PhaseFormValues>
              name="acceptedDate"
              label={t("fields.acceptedDate")}
            />
          </div>
          <TextareaField<PhaseFormValues> name="notes" label={t("fields.notes")} rows={2} />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
