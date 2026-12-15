"use client";

import type { ReactNode } from "react";
import { Laptop } from "lucide-react";
import { useTranslations } from "next-intl";
import { useWatch } from "react-hook-form";
import { FormSection, InputField, SelectField, TextareaField } from "@/shared/components";
import { isArchitecture, PROJECT_ARCHITECTURE_LIST } from "../../constants/project.constants";
import type { ProjectFormValues } from "../../schemas/project.schema";

const FieldGroup = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="border-border/70 space-y-3 border-t pt-4 first:border-t-0 first:pt-0">
    <h4 className="text-foreground text-sm font-semibold">{title}</h4>
    {children}
  </div>
);

export const ProjectProfileSection = () => {
  const tSections = useTranslations("projects.sections");
  const tFields = useTranslations("projects.fields");
  const tArchitecture = useTranslations("projects.architecture");
  const tHints = useTranslations("projects.hints");
  const architectureType = useWatch<ProjectFormValues, "architectureType">({
    name: "architectureType",
  });

  const architectureValues =
    architectureType === "none" || isArchitecture(architectureType)
      ? PROJECT_ARCHITECTURE_LIST
      : [architectureType, ...PROJECT_ARCHITECTURE_LIST];

  const architectureOptions = [
    { value: "none", label: tHints("noArchitecture") },
    ...architectureValues.map((architecture) => ({
      value: architecture,
      label: isArchitecture(architecture) ? tArchitecture(architecture) : architecture,
    })),
  ];

  return (
    <FormSection
      title={tSections("profileTitle")}
      description={tSections("profileDescription")}
      icon={<Laptop className="size-5" />}
    >
      <FieldGroup title={tSections("groupTech")}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <SelectField<ProjectFormValues>
            name="architectureType"
            label={tFields("architecture")}
            options={architectureOptions}
          />
          <div className="md:col-span-2">
            <InputField<ProjectFormValues>
              name="technologyStack"
              label={tFields("techStack")}
              placeholder="Next.js, TanStack Query, shadcn/ui, Go, PostgreSQL..."
            />
          </div>
        </div>
      </FieldGroup>

      <FieldGroup title={tSections("groupGoal")}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextareaField<ProjectFormValues>
            name="objective"
            label={tFields("objective")}
            placeholder={tHints("objectivePlaceholder")}
            rows={3}
          />
          <TextareaField<ProjectFormValues>
            name="businessValue"
            label={tFields("businessValue")}
            placeholder={tHints("usagePlaceholder")}
            rows={3}
          />
        </div>
      </FieldGroup>
    </FormSection>
  );
};
