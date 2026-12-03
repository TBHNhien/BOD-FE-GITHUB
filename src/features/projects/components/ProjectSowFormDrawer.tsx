"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ClipboardList, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { AppButton, FormDrawer, InputField } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { useProjectDossierRefresh } from "../hooks/useProjectDossier";
import {
  SOW_FORM_DEFAULTS,
  SOW_FORM_FIELD_MAP,
  sowSchema,
  toSowCreate,
  type SowFormValues,
} from "../schemas/project-dossier.schema";
import { createSow } from "../services/project-dossier.service";
import type { ProjectDetail, ProjectPhase } from "../types/project.type";
import { buildSowAutofillValues } from "../utils/project-dossier.autofill";
import { ProjectSowContentFields } from "./ProjectSowContentFields";

const FORM_ID = "project-sow-form";

export const ProjectSowFormDrawer = ({
  open,
  onOpenChange,
  project,
  phases,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: ProjectDetail;
  phases: readonly ProjectPhase[];
}) => {
  const t = useTranslations("projects.sows");
  const tCommon = useTranslations("common");
  const projectId = String(project.id);
  const refresh = useProjectDossierRefresh(projectId);

  const form = useForm<SowFormValues>({
    resolver: zodResolver(sowSchema),
    defaultValues: SOW_FORM_DEFAULTS,
  });

  useEffect(() => {
    if (open) form.reset(SOW_FORM_DEFAULTS);
  }, [form, open]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => createSow(projectId, toSowCreate(values, project.projectRevision ?? 0)),
    fieldMapping: SOW_FORM_FIELD_MAP,
    successMessage: t("createdSuccess"),
    onSuccess: async () => {
      onOpenChange(false);
      await refresh();
    },
  });

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("createTitle")}
      icon={<ClipboardList className="size-4" />}
      footer={
        <>
          {ENV.IS_LOCAL && (
            <AppButton
              type="button"
              variant="outline"
              size="lg"
              leftIcon={<Zap className="text-warning size-4" />}
              onClick={() => form.reset(buildSowAutofillValues(phases))}
            >
              {tCommon("autofill")}
            </AppButton>
          )}
          <AppButton type="button" variant="outline" size="lg" onClick={() => onOpenChange(false)}>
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
          <InputField<SowFormValues>
            name="number"
            label={t("fields.number")}
            placeholder={t("autoNumber")}
            helperText={t("fields.numberHint")}
          />
          <ProjectSowContentFields projectId={projectId} open={open} phases={phases} />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
