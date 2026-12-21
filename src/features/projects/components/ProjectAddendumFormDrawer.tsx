"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { FilePlus2, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import {
  AppButton,
  DatePickerField,
  FormDrawer,
  InputField,
  MoneyField,
  Skeleton,
  SwitchField,
  TextareaField,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { useProjectDossierRefresh } from "../hooks/useProjectDossier";
import { projectQueries } from "../queries/project.queries";
import {
  ADDENDUM_FORM_DEFAULTS,
  ADDENDUM_FORM_FIELD_MAP,
  addendumSchema,
  toAddendumFormValues,
  toAddendumWrite,
  type AddendumFormValues,
} from "../schemas/project-dossier.schema";
import { createAddendum, patchAddendum } from "../services/project-dossier.service";
import type { ProjectDetail } from "../types/project.type";
import { buildAddendumAutofillValues } from "../utils/project-dossier.autofill";
import { canAttachFilesToStatus } from "../utils/project-dossier.utils";
import { DEFAULT_CURRENCY } from "../utils/project.money";
import { ProjectDocumentFilesPanel } from "./ProjectDocumentFilesPanel";

const FORM_ID = "project-addendum-form";

/** Tạo (`addendumId = null`) hoặc sửa bản nháp phụ lục; phụ lục đã ký / trình chỉ xem. */
export const ProjectAddendumFormDrawer = ({
  open,
  onOpenChange,
  project,
  addendumId,
  canUpdate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: ProjectDetail;
  addendumId: number | null;
  canUpdate: boolean;
}) => {
  const t = useTranslations("projects.addenda");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const projectId = String(project.id);
  const refresh = useProjectDossierRefresh(projectId);
  const isEdit = addendumId !== null;

  const detail = useQuery({
    ...projectQueries.addendum(projectId, String(addendumId ?? "")),
    enabled: open && isEdit,
  });

  const editable = canUpdate && (!isEdit || detail.data?.status === "DRAFT");

  const form = useForm<AddendumFormValues>({
    resolver: zodResolver(addendumSchema),
    disabled: !editable,
    defaultValues: ADDENDUM_FORM_DEFAULTS,
  });

  useEffect(() => {
    if (!open) return;
    if (!isEdit) {
      form.reset(ADDENDUM_FORM_DEFAULTS);
      return;
    }
    if (detail.data) form.reset(toAddendumFormValues(detail.data));
  }, [detail.data, form, isEdit, open]);

  const affectsValue = useWatch({ control: form.control, name: "affectsValue" });
  const currency = detail.data?.currency ?? project.contract?.currency ?? DEFAULT_CURRENCY;

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => {
      const payload = toAddendumWrite(values, project.projectRevision ?? 0);
      return isEdit
        ? patchAddendum(projectId, addendumId, payload)
        : createAddendum(projectId, payload);
    },
    fieldMapping: ADDENDUM_FORM_FIELD_MAP,
    successMessage: isEdit ? t("updatedSuccess") : t("createdSuccess"),
    onSuccess: async () => {
      onOpenChange(false);
      await refresh();
    },
  });

  const title = (() => {
    if (!isEdit) return t("createTitle");
    return editable ? t("editTitle") : t("viewTitle");
  })();

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      icon={<FilePlus2 className="size-4" />}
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
                onClick={() => form.reset(buildAddendumAutofillValues())}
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
            <InputField<AddendumFormValues>
              name="number"
              placeholder={tPh("addendumNumber")}
              label={t("fields.addendumNumber")}
              required
            />
            <InputField<AddendumFormValues>
              name="name"
              placeholder={tPh("addendumName")}
              label={t("fields.title")}
              required
            />
          </div>
          <TextareaField<AddendumFormValues>
            name="changeSummary"
            placeholder={tPh("changeSummary")}
            label={t("fields.description")}
            rows={3}
          />
          <TextareaField<AddendumFormValues>
            name="summary"
            placeholder={tPh("addendumReason")}
            label={t("fields.reason")}
            rows={2}
          />
          <SwitchField<AddendumFormValues>
            name="affectsValue"
            label={t("fields.affectsValue")}
            description={t("fields.affectsValueHint")}
          />
          {affectsValue && (
            <MoneyField<AddendumFormValues>
              name="valueDelta"
              tooltip={tTip("project.valueDelta")}
              placeholder={tPh("valueDelta")}
              label={t("fields.valueDelta")}
              currency={currency}
              allowNegative
              required
            />
          )}
          <DatePickerField<AddendumFormValues>
            name="effectiveDate"
            label={t("fields.effectiveDate")}
            required
            helperText={t("fields.effectiveDateHint")}
          />
          <DatePickerField<AddendumFormValues>
            name="newExpiryDate"
            label={t("fields.newExpiryDate")}
            helperText={t("fields.newExpiryDateHint")}
          />
        </form>
      </FormProvider>

      {isEdit && detail.data && (
        <div className="border-border mt-6 border-t pt-5">
          <ProjectDocumentFilesPanel
            projectId={projectId}
            projectRevision={project.projectRevision ?? 0}
            target={{ kind: "addendum", addendumId }}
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
