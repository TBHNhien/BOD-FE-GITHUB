"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Undo2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { AppButton, FormDrawer, TextareaField } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { useProjectDossierRefresh } from "../hooks/useProjectDossier";
import {
  TRANSITION_REASON_DEFAULTS,
  TRANSITION_REASON_FIELD_MAP,
  transitionReasonRequiredSchema,
  type TransitionReasonFormValues,
} from "../schemas/project-dossier.schema";
import { reopenPhaseAcceptance } from "../services/project-dossier.service";
import type { ProjectDetail, ProjectPhase } from "../types/project.type";

const FORM_ID = "project-phase-reopen-form";

export const ProjectPhaseReopenDrawer = ({
  open,
  onOpenChange,
  project,
  phase,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: ProjectDetail;
  phase: ProjectPhase | null;
}) => {
  const t = useTranslations("projects.dossier.phaseReopen");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const projectId = String(project.id);
  const refresh = useProjectDossierRefresh(projectId);

  const form = useForm<TransitionReasonFormValues>({
    resolver: zodResolver(transitionReasonRequiredSchema),
    defaultValues: TRANSITION_REASON_DEFAULTS,
  });

  useEffect(() => {
    if (open) form.reset(TRANSITION_REASON_DEFAULTS);
  }, [form, open, phase?.id]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      reopenPhaseAcceptance(projectId, phase?.id ?? 0, {
        expectedProjectRevision: project.projectRevision ?? 0,
        reason: values.reason.trim(),
      }),
    fieldMapping: TRANSITION_REASON_FIELD_MAP,
    successMessage: t("success"),
    onSuccess: async () => {
      onOpenChange(false);
      await refresh();
    },
  });

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("title")}
      description={phase ? `${phase.code} · ${phase.name}` : undefined}
      icon={<Undo2 className="size-4" />}
      footer={
        <>
          <AppButton type="button" variant="outline" size="lg" onClick={() => onOpenChange(false)}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton
            type="submit"
            form={FORM_ID}
            size="lg"
            variant="destructive"
            loading={isPending}
          >
            {t("submit")}
          </AppButton>
        </>
      }
    >
      <FormProvider {...form}>
        <form
          id={FORM_ID}
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            submitForm();
          }}
        >
          <TextareaField<TransitionReasonFormValues>
            name="reason"
            placeholder={tPh("reopenReason")}
            label={t("reason")}
            rows={4}
            required
          />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
