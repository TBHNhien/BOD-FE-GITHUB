"use client";

import { ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormSection, InputField, SwitchField, TextareaField } from "@/shared/components";
import type { RolePolicyCatalogItem, RolePolicyRef } from "../types/role.type";
import { formatPolicyDescription } from "../utils/role.display";
import { RolePolicyMatrix } from "./RolePolicyMatrix";

interface RoleFormFieldsProps {
  mode: "create" | "edit";
  canEditPolicies: boolean;
  catalog: RolePolicyCatalogItem[] | undefined;
  catalogEnabled: boolean;
  catalogError: boolean;
  assignedPolicies?: RolePolicyRef[];
  policiesLockedReason?: "catalog" | "unmapped" | "noPermission" | null;
  systemRole?: boolean;
  showAllModules?: boolean;
}

export const RoleFormFields = ({
  mode,
  canEditPolicies,
  catalog,
  catalogEnabled,
  catalogError,
  assignedPolicies = [],
  policiesLockedReason = null,
  systemRole = false,
  showAllModules = false,
}: RoleFormFieldsProps) => {
  const t = useTranslations("roles");
  const showMatrix = catalogEnabled && !catalogError && catalog !== undefined;

  return (
    <div className="space-y-5">
      <FormSection
        title={t("sections.generalTitle")}
        description={t("sections.generalDescription")}
        icon={<ShieldCheck className="size-4" />}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <InputField
            name="code"
            label={t("fields.code")}
            placeholder={t("placeholders.code")}
            helperText={mode === "edit" ? t("hints.codeReadOnly") : t("hints.code")}
            disabled={mode === "edit"}
          />
          <div className="md:col-span-1" />
          <InputField name="name" label={t("fields.name")} placeholder={t("placeholders.name")} />
          <InputField
            name="nameEn"
            label={t("fields.nameEn")}
            placeholder={t("placeholders.nameEn")}
          />
          <div className="md:col-span-2">
            <TextareaField
              name="description"
              label={t("fields.description")}
              placeholder={t("placeholders.description")}
              rows={3}
            />
          </div>
          {mode === "edit" && !systemRole && (
            <div className="md:col-span-2">
              <SwitchField
                name="isActive"
                label={t("fields.isActive")}
                description={t("hints.isActive")}
              />
            </div>
          )}
        </div>
      </FormSection>

      <FormSection
        title={
          showMatrix
            ? systemRole
              ? t("sections.assignedPoliciesTitle")
              : t("sections.policiesTitle")
            : t("sections.assignedPoliciesTitle")
        }
        description={
          showMatrix
            ? systemRole
              ? t("sections.systemPoliciesDescription")
              : t("sections.policiesDescription")
            : t("sections.assignedPoliciesDescription")
        }
        icon={<ShieldCheck className="size-4" />}
      >
        {policiesLockedReason === "noPermission" && (
          <p className="text-muted-foreground text-sm">{t("hints.policiesNoPermission")}</p>
        )}
        {policiesLockedReason === "catalog" && (
          <p className="text-warning text-sm">{t("hints.policiesLocked")}</p>
        )}
        {policiesLockedReason === "unmapped" && (
          <p className="text-warning text-sm">{t("hints.unmappedPolicies")}</p>
        )}

        {showMatrix && (
          <RolePolicyMatrix
            catalog={catalog}
            disabled={!canEditPolicies || systemRole}
            showAllModules={showAllModules}
          />
        )}

        {!showMatrix && assignedPolicies.length > 0 && (
          <ul className="divide-border/70 border-border divide-y rounded-xl border">
            {assignedPolicies.map((policy) => (
              <li key={policy.code} className="space-y-0.5 px-4 py-3">
                <p className="text-foreground text-sm font-medium">{policy.name}</p>
                <p className="text-primary font-mono text-xs font-semibold">{policy.code}</p>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {formatPolicyDescription(policy.description)}
                </p>
              </li>
            ))}
          </ul>
        )}

        {!showMatrix && assignedPolicies.length === 0 && !catalogError && (
          <p className="text-muted-foreground text-sm">{t("policies.emptyAssigned")}</p>
        )}
      </FormSection>
    </div>
  );
};
