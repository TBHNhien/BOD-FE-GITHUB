"use client";

import { useTranslations } from "next-intl";
import {
  DatePickerField,
  InputField,
  MoneyField,
  SelectField,
  TextareaField,
} from "@/shared/components";
import {
  BUSINESS_UNIT_OPTIONS,
  DOMAIN_OPTIONS,
  PROJECT_STATUS_LIST,
} from "../constants/project.constants";
import type { ProjectFormValues } from "../schemas/project.schema";

interface ProjectFormFieldsProps {
  mode: "create" | "edit";
}

export const ProjectFormFields = ({ mode }: ProjectFormFieldsProps) => {
  const tFields = useTranslations("projects.fields");
  const tStatus = useTranslations("projects.status");

  const statusOptions = PROJECT_STATUS_LIST.map((st) => ({
    value: st,
    label: tStatus(st),
  }));

  return (
    <div className="space-y-5">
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
        <MoneyField<ProjectFormValues>
          name="contractValue"
          label={tFields("contractValue")}
          required
        />
        <MoneyField<ProjectFormValues> name="costBudget" label={tFields("costBudget")} required />
        <InputField<ProjectFormValues>
          name="manMonths"
          type="number"
          min={1}
          label={tFields("manMonths")}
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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <DatePickerField<ProjectFormValues>
          name="startDate"
          label={tFields("startDate")}
          required
        />
        <DatePickerField<ProjectFormValues> name="endDate" label={tFields("endDate")} required />
        {mode === "edit" && (
          <SelectField<ProjectFormValues>
            name="status"
            label={tFields("status")}
            options={statusOptions}
            required
          />
        )}
      </div>

      <InputField<ProjectFormValues>
        name="techStack"
        label={tFields("techStack")}
        placeholder="Next.js, TanStack Query, shadcn/ui, Go, PostgreSQL..."
        required
      />

      <TextareaField<ProjectFormValues>
        name="description"
        label={tFields("description")}
        rows={3}
        required
      />
    </div>
  );
};
