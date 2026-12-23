"use client";

import { CalendarClock } from "lucide-react";
import { useTranslations } from "next-intl";
import { useWatch } from "react-hook-form";
import { DatePickerField, FormSection, MoneyField } from "@/shared/components";
import type { ProjectFormValues } from "../../schemas/project.schema";

export const ProjectPlanSection = () => {
  const tSections = useTranslations("projects.sections");
  const tFields = useTranslations("projects.fields");
  const tTip = useTranslations("fieldTooltips");

  const startDate = useWatch<ProjectFormValues, "startDate">({ name: "startDate" });

  return (
    <FormSection title={tSections("planTitle")} icon={<CalendarClock className="size-5" />}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <DatePickerField<ProjectFormValues>
          name="startDate"
          tooltip={tTip("project.startDate")}
          label={tFields("startDate")}
        />
        <DatePickerField<ProjectFormValues>
          name="plannedEndDate"
          tooltip={tTip("project.plannedEndDate")}
          label={tFields("plannedEndDate")}
          minDate={startDate || undefined}
        />
        <DatePickerField<ProjectFormValues>
          name="actualEndDate"
          tooltip={tTip("project.actualEndDate")}
          label={tFields("actualEndDate")}
          minDate={startDate || undefined}
        />
        <MoneyField<ProjectFormValues>
          name="commissionAmount"
          tooltip={tTip("project.commissionAmount")}
          label={tFields("commissionAmount")}
        />
      </div>
    </FormSection>
  );
};
