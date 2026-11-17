"use client";

import { Info } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormSection, InputField, SelectField } from "@/shared/components";
import {
  BUSINESS_UNIT_OPTIONS,
  DOMAIN_OPTIONS,
  PROJECT_STATUS_LIST,
} from "../../constants/project.constants";
import type { ProjectFormValues } from "../../schemas/project.schema";
import type { ProjectFormMode } from "./project-form.types";

export const ProjectGeneralSection = ({ mode }: { mode: ProjectFormMode }) => {
  const tSections = useTranslations("projects.sections");
  const tFields = useTranslations("projects.fields");
  const tStatus = useTranslations("projects.status");

  const statusOptions = PROJECT_STATUS_LIST.map((status) => ({
    value: status,
    label: tStatus(status),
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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <SelectField<ProjectFormValues>
          name="businessUnit"
          label={tFields("businessUnit")}
          options={BUSINESS_UNIT_OPTIONS}
          required
        />
        <SelectField<ProjectFormValues>
          name="domain"
          label={tFields("domain")}
          options={DOMAIN_OPTIONS}
          required
        />
        <InputField<ProjectFormValues>
          name="pmName"
          label={tFields("pmName")}
          placeholder="VD: Lê Hoàng Nam"
          required
        />
      </div>

      {mode === "edit" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <SelectField<ProjectFormValues>
            name="status"
            label={tFields("status")}
            options={statusOptions}
            required
          />
          <InputField<ProjectFormValues>
            name="progress"
            type="number"
            min={0}
            max={100}
            label={tFields("progress")}
            required
          />
        </div>
      )}
    </FormSection>
  );
};
