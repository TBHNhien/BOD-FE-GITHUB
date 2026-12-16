"use client";

import { Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { useWatch } from "react-hook-form";
import { FormSection, InputField } from "@/shared/components";
import { formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import { PROJECT_RESOURCE_ROLES } from "../../constants/project.constants";
import type { ProjectFormValues } from "../../schemas/project.schema";

export const ProjectStaffingSection = () => {
  const t = useTranslations("projects.staffing");
  const resources = useWatch<ProjectFormValues, "resources">({ name: "resources" });
  const costs = useWatch<ProjectFormValues, "resourceCosts">({ name: "resourceCosts" });
  const total = PROJECT_RESOURCE_ROLES.reduce((sum, role) => sum + (resources?.[role] ?? 0), 0);
  const subtotalOf = (role: (typeof PROJECT_RESOURCE_ROLES)[number]) =>
    (resources?.[role] ?? 0) * (costs?.[role] ?? 0);
  const totalCost = PROJECT_RESOURCE_ROLES.reduce((sum, role) => sum + subtotalOf(role), 0);

  return (
    <FormSection title={t("title")} icon={<Users className="size-5" />}>
      <p className="text-foreground text-sm font-semibold tabular-nums">
        {t("total", { count: formatNumber(total) })}
        {" · "}
        {t("totalCost", { value: formatVndCurrency(totalCost) })}
      </p>
      <div className="space-y-4">
        {PROJECT_RESOURCE_ROLES.map((role) => (
          <div key={role} className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <p className="text-foreground text-sm font-semibold">{t(`roles.${role}`)}</p>
              <p className="text-muted-foreground text-xs tabular-nums">
                {t("subtotal", { value: formatVndCurrency(subtotalOf(role)) })}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InputField<ProjectFormValues>
                name={`resources.${role}`}
                label={t("headcount")}
                type="number"
                min={0}
              />
              <InputField<ProjectFormValues>
                name={`resourceCosts.${role}`}
                label={t("costPerMember")}
                type="number"
                min={0}
              />
            </div>
          </div>
        ))}
      </div>
    </FormSection>
  );
};
