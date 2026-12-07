"use client";

import { Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { useWatch } from "react-hook-form";
import { FormSection, InputField } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import { PROJECT_RESOURCE_ROLES } from "../../constants/project.constants";
import type { ProjectFormValues } from "../../schemas/project.schema";

export const ProjectStaffingSection = () => {
  const t = useTranslations("projects.staffing");
  const resources = useWatch<ProjectFormValues, "resources">({ name: "resources" });
  const total = PROJECT_RESOURCE_ROLES.reduce((sum, role) => sum + (resources?.[role] ?? 0), 0);

  return (
    <FormSection title={t("title")} icon={<Users className="size-5" />}>
      <p className="text-foreground text-sm font-semibold tabular-nums">
        {t("total", { count: formatNumber(total) })}
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECT_RESOURCE_ROLES.map((role) => (
          <InputField<ProjectFormValues>
            key={role}
            name={`resources.${role}`}
            label={t(`roles.${role}`)}
            type="number"
            min={0}
          />
        ))}
      </div>
    </FormSection>
  );
};
