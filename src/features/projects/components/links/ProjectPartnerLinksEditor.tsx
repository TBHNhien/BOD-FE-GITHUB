"use client";

import { useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Save, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useFieldArray, useForm, useWatch } from "react-hook-form";
import type { PartnerListItem } from "@/features/partners";
import { AppButton, InputField, SelectField, type SelectOption } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import {
  isPartnerRelation,
  PROJECT_PARTNER_RELATION_LIST,
} from "../../constants/project.constants";
import { projectKeys } from "../../queries/project.queries";
import {
  projectPartnerLinksSchema,
  type ProjectPartnerLinksFormValues,
} from "../../schemas/project-partner-links.schema";
import { replaceProjectPartners } from "../../services/project.service";
import type { ProjectPartnerLink } from "../../types/project.type";
import { ProjectPartnerPicker } from "./ProjectPartnerPicker";

interface ProjectPartnerLinksEditorProps {
  projectId: string;
  links: readonly ProjectPartnerLink[];
  canSearchPartners: boolean;
  onClose: () => void;
}

const toFormValues = (links: readonly ProjectPartnerLink[]): ProjectPartnerLinksFormValues => ({
  items: links.map((link) => ({
    partnerId: link.partnerId,
    partnerCode: link.partnerCode,
    partnerName: link.partnerName,
    relationType: link.relationType,
    notes: link.notes ?? "",
  })),
});

/** PUT thay toàn bộ danh sách — gửi `items: []` khi gỡ hết. */
const toWriteItems = (values: ProjectPartnerLinksFormValues) =>
  values.items.map((item) => ({
    partnerId: item.partnerId,
    relationType: item.relationType.trim(),
    notes: item.notes.trim() || null,
  }));

export const ProjectPartnerLinksEditor = ({
  projectId,
  links,
  canSearchPartners,
  onClose,
}: ProjectPartnerLinksEditorProps) => {
  const t = useTranslations("projects.links");
  const tRelations = useTranslations("projects.partnerRelations");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();

  const form = useForm<ProjectPartnerLinksFormValues>({
    resolver: zodResolver(projectPartnerLinksSchema),
    defaultValues: toFormValues(links),
  });
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "items" });
  const watchedItems = useWatch({ control: form.control, name: "items" });

  const relationOptions = useMemo<SelectOption[]>(() => {
    const options: SelectOption[] = PROJECT_PARTNER_RELATION_LIST.map((value) => ({
      value,
      label: tRelations(value),
    }));
    const storedValues = new Set((watchedItems ?? []).map((item) => item.relationType));
    for (const value of storedValues) {
      if (value && !isPartnerRelation(value)) options.push({ value, label: value });
    }
    return options;
  }, [tRelations, watchedItems]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => replaceProjectPartners(projectId, toWriteItems(values)),
    successMessage: t("savedPartners"),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true });
      onClose();
    },
  });

  const handlePick = (partner: PartnerListItem) => {
    append({
      partnerId: partner.id,
      partnerCode: partner.code,
      partnerName: partner.name,
      relationType: isPartnerRelation(partner.partnerType) ? partner.partnerType : "",
      notes: "",
    });
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitForm();
        }}
        className="mt-2 space-y-4"
      >
        {fields.length === 0 && (
          <p className="text-muted-foreground text-sm">{t("emptyEditing")}</p>
        )}
        {fields.length > 0 && (
          <ul className="divide-border divide-y">
            {fields.map((field, index) => (
              <li
                key={field.id}
                className="grid grid-cols-1 gap-3 py-3 md:grid-cols-[minmax(0,1fr)_12rem_minmax(0,1.2fr)_auto] md:items-start"
              >
                <div className="min-w-0 md:pt-7">
                  <p className="text-primary font-mono text-xs font-semibold">
                    {field.partnerCode}
                  </p>
                  <p className="text-foreground text-sm leading-snug font-semibold">
                    {field.partnerName}
                  </p>
                </div>
                <SelectField<ProjectPartnerLinksFormValues>
                  name={`items.${index}.relationType`}
                  label={t("relation")}
                  options={relationOptions}
                  required
                />
                <InputField<ProjectPartnerLinksFormValues>
                  name={`items.${index}.notes`}
                  label={t("notes")}
                  placeholder={t("notesPlaceholder")}
                />
                <div className="md:pt-6">
                  <AppButton
                    type="button"
                    size="icon"
                    variant="ghost"
                    aria-label={t("removeLink", { name: field.partnerName })}
                    onClick={() => remove(index)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </AppButton>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="border-border/70 border-t pt-4">
          {canSearchPartners ? (
            <ProjectPartnerPicker onPick={handlePick} disabled={isPending} />
          ) : (
            <p className="text-muted-foreground text-xs">{t("noPartnerPermission")}</p>
          )}
        </div>

        <div className="border-border/70 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          <p className="text-muted-foreground text-xs">{t("unsavedHint")}</p>
          <div className="flex items-center gap-2.5">
            <AppButton type="button" variant="outline" onClick={onClose} disabled={isPending}>
              {tCommon("cancel")}
            </AppButton>
            <AppButton type="submit" loading={isPending} leftIcon={<Save className="size-4" />}>
              {t("saveLinks")}
            </AppButton>
          </div>
        </div>
      </form>
    </FormProvider>
  );
};
