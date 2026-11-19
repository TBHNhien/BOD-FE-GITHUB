"use client";

import { useQuery } from "@tanstack/react-query";
import { Info } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";
import {
  AppButton,
  FormSection,
  InputField,
  SelectField,
  TextareaField,
} from "@/shared/components";
import { projectQueries } from "../../queries/project.queries";
import type { ProjectFormValues } from "../../schemas/project.schema";
import type { ProjectFormMode } from "./project-form.types";

export const ProjectGeneralSection = ({ mode }: { mode: ProjectFormMode }) => {
  const tSections = useTranslations("projects.sections");
  const tFields = useTranslations("projects.fields");
  const tHints = useTranslations("projects.hints");
  const lookups = useQuery(projectQueries.lookups());
  const { watch, setValue, formState } = useFormContext<ProjectFormValues>();
  const selectedIds = watch("industryIds");
  const industryError = formState.errors.industryIds?.message;

  const managerOptions = [
    { value: "none", label: tHints("noManager") },
    ...(lookups.data?.managers ?? []).map((manager) => ({
      value: String(manager.id),
      label: manager.name,
    })),
  ];

  const toggleIndustry = (id: number) => {
    const next = selectedIds.includes(id)
      ? selectedIds.filter((item) => item !== id)
      : [...selectedIds, id];
    setValue("industryIds", next, { shouldDirty: true, shouldValidate: true });
  };

  return (
    <FormSection
      title={tSections("generalTitle")}
      description={tSections("generalDescription")}
      icon={<Info className="size-5" />}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <InputField<ProjectFormValues>
          name="code"
          label={tFields("code")}
          placeholder="VD: MEBI-CRM-40"
          required
          disabled={mode === "edit"}
        />
        <InputField<ProjectFormValues>
          name="name"
          label={tFields("name")}
          placeholder="VD: Nền tảng MebiCRM Đa Ngành"
          required
        />
      </div>

      <TextareaField<ProjectFormValues>
        name="description"
        label={tFields("description")}
        rows={3}
        placeholder={tHints("descriptionPlaceholder")}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <SelectField<ProjectFormValues>
          name="managerUserId"
          label={tFields("manager")}
          options={managerOptions}
        />
        <div className="space-y-1.5" data-field="industryIds">
          <p className="text-foreground text-sm font-medium">{tFields("industries")}</p>
          <div className="flex flex-wrap gap-2">
            {(lookups.data?.industries ?? []).map((industry) => {
              const selected = selectedIds.includes(industry.id);
              return (
                <AppButton
                  key={industry.id}
                  type="button"
                  size="sm"
                  variant={selected ? "default" : "outline"}
                  onClick={() => toggleIndustry(industry.id)}
                >
                  {industry.name}
                </AppButton>
              );
            })}
          </div>
          {(lookups.data?.industries.length ?? 0) === 0 && (
            <p className="text-muted-foreground text-xs">{tHints("noIndustries")}</p>
          )}
          {Boolean(industryError) && (
            <p className="text-destructive text-xs font-medium">{industryError}</p>
          )}
        </div>
      </div>
    </FormSection>
  );
};
