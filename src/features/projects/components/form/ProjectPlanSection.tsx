"use client";

import { CalendarClock } from "lucide-react";
import { useTranslations } from "next-intl";
import { useWatch } from "react-hook-form";
import { DatePickerField, FormSection } from "@/shared/components";
import type { ProjectFormValues } from "../../schemas/project.schema";

export const ProjectPlanSection = () => {
  const tSections = useTranslations("projects.sections");
  const tFields = useTranslations("projects.fields");

  const startDate = useWatch<ProjectFormValues, "startDate">({ name: "startDate" });

  return (
    <FormSection
      title={tSections("planTitle")}
      description={tSections("planDescription")}
      icon={<CalendarClock className="size-5" />}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <DatePickerField<ProjectFormValues> name="startDate" label={tFields("startDate")} />
        <DatePickerField<ProjectFormValues>
          name="plannedEndDate"
          label={tFields("plannedEndDate")}
          minDate={startDate || undefined}
        />
        <DatePickerField<ProjectFormValues>
          name="plannedAcceptanceDate"
          label={tFields("plannedAcceptanceDate")}
          minDate={startDate || undefined}
        />
        <DatePickerField<ProjectFormValues>
          name="actualEndDate"
          label={tFields("actualEndDate")}
          minDate={startDate || undefined}
        />
      </div>
    </FormSection>
  );
};
