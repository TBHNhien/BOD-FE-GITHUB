"use client";

import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";
import { AppButton } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { RoleFormValues } from "../schemas/role.schema";
import type { RolePolicyCatalogItem } from "../types/role.type";
import { filterVisibleRolePolicies, groupPoliciesByModule } from "../utils/role.policies";

interface RolePolicyMatrixProps {
  catalog: RolePolicyCatalogItem[];
  disabled?: boolean;
}

export const RolePolicyMatrix = ({ catalog, disabled = false }: RolePolicyMatrixProps) => {
  const t = useTranslations("roles");
  const tModules = useTranslations("roles.policies.modules");
  const { watch, setValue, formState } = useFormContext<RoleFormValues>();
  const selectedIds = watch("selectedPolicyIds");
  const isDisabled = Boolean(disabled || formState.disabled);
  const selectedSet = new Set(selectedIds);
  const visibleCatalog = filterVisibleRolePolicies(catalog);
  const groups = groupPoliciesByModule(visibleCatalog);
  const visibleIdSet = new Set(visibleCatalog.map((item) => item.id));
  const visibleSelectedCount = selectedIds.filter((id) => visibleIdSet.has(id)).length;

  const toggleId = (id: number, checked: boolean) => {
    if (isDisabled) return;
    const next = checked
      ? [...new Set([...selectedIds, id])]
      : selectedIds.filter((value) => value !== id);
    setValue("selectedPolicyIds", next, { shouldDirty: true, shouldTouch: true });
  };

  const setModuleIds = (items: RolePolicyCatalogItem[], selectAll: boolean) => {
    if (isDisabled) return;
    const moduleIds = items.map((item) => item.id);
    const withoutModule = selectedIds.filter((id) => !moduleIds.includes(id));
    setValue("selectedPolicyIds", selectAll ? [...withoutModule, ...moduleIds] : withoutModule, {
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  if (visibleCatalog.length === 0) {
    return <p className="text-muted-foreground text-sm">{t("policies.emptyCatalog")}</p>;
  }

  return (
    <div className="space-y-5">
      <p className="text-muted-foreground text-xs font-medium tabular-nums">
        {t("policies.selectedCount", { count: visibleSelectedCount })}
      </p>

      {groups.map((group) => {
        const moduleKey = group.module;
        let moduleLabel = t("policies.moduleOther");
        if (moduleKey) {
          // Key động từ BE — thiếu trong i18n thì hiện raw module code.
          moduleLabel = tModules.has(moduleKey as never) ? tModules(moduleKey as never) : moduleKey;
        }
        const allSelected = group.items.every((item) => selectedSet.has(item.id));
        const someSelected = group.items.some((item) => selectedSet.has(item.id));

        return (
          <div key={moduleKey || "other"} className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-foreground text-sm font-bold tracking-tight">{moduleLabel}</h4>
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                disabled={isDisabled}
                onClick={() => setModuleIds(group.items, !allSelected)}
              >
                {allSelected || someSelected
                  ? t("policies.clearModule")
                  : t("policies.selectModule")}
              </AppButton>
            </div>

            <ul className="divide-border/70 border-border divide-y rounded-xl border">
              {group.items.map((policy) => {
                const checked = selectedSet.has(policy.id);
                const inputId = `role-policy-${policy.id}`;
                return (
                  <li key={policy.id}>
                    <label
                      htmlFor={inputId}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 px-4 py-3",
                        isDisabled && "cursor-not-allowed opacity-70",
                      )}
                    >
                      <input
                        id={inputId}
                        type="checkbox"
                        className="border-border text-primary focus-visible:ring-ring mt-0.5 size-4 shrink-0 rounded accent-[var(--primary)] focus-visible:ring-2 focus-visible:outline-none"
                        checked={checked}
                        disabled={isDisabled}
                        onChange={(event) => toggleId(policy.id, event.target.checked)}
                      />
                      <span className="min-w-0 space-y-0.5">
                        <span className="text-foreground block text-sm font-medium">
                          {policy.name}
                        </span>
                        <span className="text-primary block font-mono text-xs font-semibold">
                          {policy.code}
                        </span>
                        {Boolean(policy.description?.trim()) && (
                          <span className="text-muted-foreground block text-xs leading-relaxed">
                            {policy.description}
                          </span>
                        )}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
};
