"use client";

import type { ReactNode } from "react";
import { Laptop } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { FormSection, InputField, SelectField, TextareaField } from "@/shared/components";
import { formatDecimal } from "@/shared/utils/format.utils";
import { PROJECT_ARCHITECTURE_LIST } from "../../constants/project.constants";
import type { ProjectFormValues } from "../../schemas/project.schema";
import { getDurationMonths } from "../../utils/project.metrics";

const FieldGroup = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="border-border/70 space-y-3 border-t pt-4 first:border-t-0 first:pt-0">
    <h4 className="text-foreground text-sm font-semibold">{title}</h4>
    {children}
  </div>
);

const useManMonthsHint = (): string | undefined => {
  const tHints = useTranslations("projects.hints");
  const { control } = useFormContext<ProjectFormValues>();
  const [headcount, startDate, endDate] = useWatch({
    control,
    name: ["headcount", "startDate", "endDate"],
  });

  const months = getDurationMonths(startDate, endDate);
  if (headcount <= 0 || months <= 0) return undefined;

  return tHints("manMonthsSuggest", {
    headcount,
    months: formatDecimal(months),
    value: formatDecimal(headcount * months),
  });
};

export const ProjectProfileSection = () => {
  const tSections = useTranslations("projects.sections");
  const tFields = useTranslations("projects.fields");
  const tArchitecture = useTranslations("projects.architecture");
  const tHints = useTranslations("projects.hints");
  const manMonthsHint = useManMonthsHint();

  const architectureOptions = PROJECT_ARCHITECTURE_LIST.map((architecture) => ({
    value: architecture,
    label: tArchitecture(architecture),
  }));

  return (
    <FormSection
      title={tSections("profileTitle")}
      description={tSections("profileDescription")}
      icon={<Laptop className="size-5" />}
    >
      <FieldGroup title={tSections("groupTech")}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <SelectField<ProjectFormValues>
            name="architecture"
            label={tFields("architecture")}
            options={architectureOptions}
            required
          />
          <div className="md:col-span-2">
            <InputField<ProjectFormValues>
              name="techStack"
              label={tFields("techStack")}
              placeholder="Next.js, TanStack Query, shadcn/ui, Go, PostgreSQL..."
              required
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
            required
          />
          <TextareaField<ProjectFormValues>
            name="usage"
            label={tFields("usage")}
            placeholder={tHints("usagePlaceholder")}
            rows={3}
            required
          />
        </div>
      </FieldGroup>

      <FieldGroup title={tSections("groupPeople")}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <InputField<ProjectFormValues>
            name="headcount"
            type="number"
            min={1}
            label={tFields("headcount")}
            required
          />
          <InputField<ProjectFormValues>
            name="manMonths"
            type="number"
            min={0.5}
            step="0.5"
            label={tFields("manMonths")}
            helperText={manMonthsHint}
            required
          />
        </div>
      </FieldGroup>
    </FormSection>
  );
};
