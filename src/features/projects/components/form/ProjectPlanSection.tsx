"use client";

import { CalendarClock } from "lucide-react";
import { useTranslations } from "next-intl";
import { useWatch } from "react-hook-form";
import {
  DatePickerField,
  FormSection,
  InputField,
  SelectField,
  SwitchField,
} from "@/shared/components";
import { PROJECT_PROGRESS_METHOD } from "../../constants/project.constants";
import type { ProjectFormValues } from "../../schemas/project.schema";

export const ProjectPlanSection = () => {
  const tSections = useTranslations("projects.sections");
  const tFields = useTranslations("projects.fields");
  const tMethod = useTranslations("projects.progressMethod");

  const startDate = useWatch<ProjectFormValues, "startDate">({ name: "startDate" });

  const methodOptions = [{ value: PROJECT_PROGRESS_METHOD.MANUAL, label: tMethod("MANUAL") }];

  return (
    <FormSection
      title={tSections("planTitle")}
      description={tSections("planDescription")}
      icon={<CalendarClock className="size-5" />}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <DatePickerField<ProjectFormValues>
          name="startDate"
          label={tFields("startDate")}
          required
        />
        <DatePickerField<ProjectFormValues>
          name="plannedEndDate"
          label={tFields("plannedEndDate")}
          minDate={startDate}
        />
        <DatePickerField<ProjectFormValues>
          name="plannedAcceptanceDate"
          label={tFields("plannedAcceptanceDate")}
          minDate={startDate}
        />
        <DatePickerField<ProjectFormValues>
          name="actualEndDate"
          label={tFields("actualEndDate")}
          minDate={startDate}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <SelectField<ProjectFormValues>
          name="progressMethod"
          label={tFields("progressMethod")}
          options={methodOptions}
          required
        />
        <InputField<ProjectFormValues>
          name="delayWarningDays"
          type="number"
          min={0}
          label={tFields("delayWarningDays")}
        />
      </div>
      <SwitchField<ProjectFormValues>
        name="notificationEnabled"
        label={tFields("notificationEnabled")}
        description={tSections("notificationDescription")}
      />
    </FormSection>
  );
};
