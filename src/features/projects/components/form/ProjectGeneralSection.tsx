"use client";

import { useQuery } from "@tanstack/react-query";
import { Info } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  ChipMultiSelectField,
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

  const managerOptions = [
    { value: "none", label: tHints("noManager") },
    ...(lookups.data?.managers ?? []).map((manager) => ({
      value: String(manager.id),
      label: manager.name,
    })),
  ];

  const industryOptions = (lookups.data?.industries ?? []).map((industry) => ({
    value: industry.id,
    label: industry.name,
  }));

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
        <ChipMultiSelectField<ProjectFormValues>
          name="industryIds"
          label={tFields("industries")}
          options={industryOptions}
          loading={lookups.isLoading}
          emptyText={tHints("noIndustries")}
        />
      </div>
    </FormSection>
  );
};
