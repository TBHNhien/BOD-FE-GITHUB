"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ClipboardList, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { AppButton, FormDrawer } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { useProjectDossierRefresh } from "../hooks/useProjectDossier";
import {
  SOW_VERSION_FORM_DEFAULTS,
  SOW_VERSION_FORM_FIELD_MAP,
  sowVersionSchema,
  toSowVersionCreate,
  toSowVersionFields,
  toSowVersionFormValues,
  type SowVersionFormValues,
} from "../schemas/project-dossier.schema";
import { createSowVersion, patchSowVersion } from "../services/project-dossier.service";
import type { ProjectDetail, ProjectPhase } from "../types/project.type";
import type { SowVersion } from "../types/project-dossier.type";
import { ProjectSowContentFields } from "./ProjectSowContentFields";

const FORM_ID = "project-sow-version-form";

export const ProjectSowVersionFormDrawer = ({
  open,
  onOpenChange,
  project,
  phases,
  sowId,
  version,
  basedOn,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: ProjectDetail;
  phases: readonly ProjectPhase[];
  sowId: number | null;
  version: SowVersion | null;
  basedOn: SowVersion | null;
}) => {
  const t = useTranslations("projects.sows");
  const tCommon = useTranslations("common");
  const projectId = String(project.id);
  const refresh = useProjectDossierRefresh(projectId);
  const isEdit = version !== null;

  const form = useForm<SowVersionFormValues>({
    resolver: zodResolver(sowVersionSchema),
    defaultValues: SOW_VERSION_FORM_DEFAULTS,
  });

  useEffect(() => {
    if (!open) return;
    const source = version ?? basedOn;
    form.reset(source ? toSowVersionFormValues(source) : SOW_VERSION_FORM_DEFAULTS);
  }, [basedOn, form, open, version]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => {
      const expectedProjectRevision = project.projectRevision ?? 0;
      if (version !== null) {
        return patchSowVersion(projectId, sowId ?? 0, version.id, {
          expectedProjectRevision,
          ...toSowVersionFields(values),
        });
      }
      return createSowVersion(
        projectId,
        sowId ?? 0,
        toSowVersionCreate(values, expectedProjectRevision),
      );
    },
    fieldMapping: SOW_VERSION_FORM_FIELD_MAP,
    successMessage: isEdit ? t("versionUpdatedSuccess") : t("versionCreatedSuccess"),
    onSuccess: async () => {
      onOpenChange(false);
      await refresh();
    },
  });

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={
        isEdit ? t("editVersionTitle", { number: version.versionNumber }) : t("createVersionTitle")
      }
      icon={<ClipboardList className="size-4" />}
      footer={
        <>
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
          <ProjectSowContentFields projectId={projectId} open={open} phases={phases} />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
