"use client";

import { CalendarClock } from "lucide-react";
import { useTranslations } from "next-intl";
import { useWatch } from "react-hook-form";
import { DatePickerField, FormSection } from "@/shared/components";
import type { ProjectFormValues } from "../../schemas/project.schema";
import { cn } from "@/shared/utils/cn";
import { ProjectCommissionField } from "./ProjectCommissionField";

/**
 * Hoa hồng nhập ở khối Cơ Cấu Chi Phí của màn chi tiết; màn tạo mới không có khối đó nên nhập tại đây
 * (`withCommission`), chưa có hợp đồng nên chỉ nhập được số tiền.
 */
export const ProjectPlanSection = ({ withCommission }: { withCommission: boolean }) => {
  const tSections = useTranslations("projects.sections");
  const tFields = useTranslations("projects.fields");
  const tTip = useTranslations("fieldTooltips");

  const startDate = useWatch<ProjectFormValues, "startDate">({ name: "startDate" });

  return (
    <FormSection title={tSections("planTitle")} icon={<CalendarClock className="size-5" />}>
      <div
        className={cn(
          "grid grid-cols-1 gap-4",
          withCommission ? "md:grid-cols-2" : "md:grid-cols-3",
        )}
      >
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
        {withCommission && <ProjectCommissionField contractValue={null} />}
      </div>
    </FormSection>
  );
};
