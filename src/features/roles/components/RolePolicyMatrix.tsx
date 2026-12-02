"use client";

import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";
import { AppButton } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { RoleFormValues } from "../schemas/role.schema";
import type { RolePolicyCatalogItem } from "../types/role.type";
import { formatPolicyDescription } from "../utils/role.display";
import { buildRolePolicyMatrix } from "../utils/role.matrix";
import { filterVisibleRolePolicies, groupPoliciesByModule } from "../utils/role.policies";

interface RolePolicyMatrixProps {
  catalog: RolePolicyCatalogItem[];
  disabled?: boolean;
  showAllModules?: boolean;
}

export const RolePolicyMatrix = ({
  catalog,
  disabled = false,
  showAllModules = false,
}: RolePolicyMatrixProps) => {
  const t = useTranslations("roles");
  const tModules = useTranslations("roles.policies.modules");
  const tActions = useTranslations("roles.policies.actionColumns");
  const { watch, setValue, formState } = useFormContext<RoleFormValues>();
  const selectedIds = watch("selectedPolicyIds");
  const isDisabled = Boolean(disabled || formState.disabled);
  const selectedSet = new Set(selectedIds);
  const visibleCatalog = showAllModules ? catalog : filterVisibleRolePolicies(catalog);
  const matrix = buildRolePolicyMatrix(catalog, { allModules: showAllModules });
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

  const actionLabel = (action: string): string =>
    tActions.has(action as never) ? tActions(action as never) : action;

  if (visibleCatalog.length === 0) {
    return <p className="text-muted-foreground text-sm">{t("policies.emptyCatalog")}</p>;
  }

  return (
    <div className="space-y-5">
      <p className="text-muted-foreground text-xs font-medium tabular-nums">
        {t("policies.selectedCount", { count: visibleSelectedCount })}
      </p>

      <div className="border-border relative hidden overflow-x-auto rounded-2xl border md:block">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="bg-muted/40 border-border border-b">
              <th
                scope="col"
                className="text-muted-foreground bg-muted sticky left-0 z-10 px-4 py-3 text-left text-xs font-bold tracking-wider uppercase"
              >
                {t("policies.matrixModule")}
              </th>
              {matrix.actions.map((action) => (
                <th
                  key={action}
                  scope="col"
                  className="text-muted-foreground px-2 py-3 text-center text-xs font-bold tracking-wider uppercase xl:px-3"
                >
                  {actionLabel(action)}
                </th>
              ))}
              <th
                scope="col"
                className="text-muted-foreground px-2 py-3 text-center text-xs font-bold tracking-wider uppercase xl:px-3"
              >
                {t("policies.actionColumns.all")}
              </th>
            </tr>
          </thead>
          <tbody>
            {matrix.rows.map((row) => {
              const moduleKey = row.module;
              let moduleLabel = t("policies.moduleOther");
              if (moduleKey) {
                moduleLabel = tModules.has(moduleKey as never)
                  ? tModules(moduleKey as never)
                  : moduleKey;
              }
              const selectedInRow = row.policies.filter((item) => selectedSet.has(item.id)).length;
              const totalInRow = row.policies.length;
              const allSelected = totalInRow > 0 && selectedInRow === totalInRow;
              const someSelected = selectedInRow > 0 && !allSelected;

              return (
                <tr key={moduleKey || "other"} className="border-border border-b last:border-b-0">
                  <th
                    scope="row"
                    className="bg-background sticky left-0 z-10 px-4 py-3.5 text-left align-middle"
                  >
                    <div className="min-w-40">
                      <p className="text-foreground text-sm font-bold tracking-tight">
                        {moduleLabel}
                      </p>
                      <p className="text-muted-foreground mt-0.5 text-xs tabular-nums">
                        {t("policies.rowSelected", {
                          selected: selectedInRow,
                          total: totalInRow,
                        })}
                      </p>
                    </div>
                  </th>
                  {matrix.actions.map((action) => {
                    const cell = row.cells[action];
                    if (!cell) {
                      return (
                        <td key={action} className="px-2 py-3.5 text-center align-middle xl:px-3">
                          <span className="text-muted-foreground/50 text-xs">·</span>
                        </td>
                      );
                    }
                    const { policy } = cell;
                    const checked = selectedSet.has(policy.id);
                    const inputId = `role-policy-matrix-${policy.id}`;
                    const tip = `${policy.name} · ${policy.code} · ${formatPolicyDescription(policy.description)}`;
                    return (
                      <td key={action} className="px-2 py-3.5 text-center align-middle xl:px-3">
                        <label
                          htmlFor={inputId}
                          title={tip}
                          className={cn(
                            "relative inline-flex cursor-pointer items-center justify-center",
                            isDisabled && "cursor-not-allowed opacity-70",
                          )}
                        >
                          <span className="sr-only">{policy.name}</span>
                          <input
                            id={inputId}
                            type="checkbox"
                            className="border-border text-primary focus-visible:ring-ring size-4 rounded accent-[var(--primary)] focus-visible:ring-2 focus-visible:outline-none"
                            checked={checked}
                            disabled={isDisabled}
                            onChange={(event) => toggleId(policy.id, event.target.checked)}
                          />
                        </label>
                      </td>
                    );
                  })}
                  <td className="px-2 py-3.5 text-center align-middle xl:px-3">
                    <input
                      type="checkbox"
                      className="border-border text-primary focus-visible:ring-ring size-4 rounded accent-[var(--primary)] focus-visible:ring-2 focus-visible:outline-none"
                      checked={allSelected}
                      ref={(node) => {
                        if (node) node.indeterminate = someSelected;
                      }}
                      disabled={isDisabled || totalInRow === 0}
                      aria-label={t("policies.selectModule")}
                      onChange={() => setModuleIds(row.policies, !allSelected)}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="space-y-5 md:hidden">
        {groups.map((group) => {
          const moduleKey = group.module;
          let moduleLabel = t("policies.moduleOther");
          if (moduleKey) {
            moduleLabel = tModules.has(moduleKey as never)
              ? tModules(moduleKey as never)
              : moduleKey;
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
                  const inputId = `role-policy-mobile-${policy.id}`;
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
                          <span className="text-muted-foreground block text-xs leading-relaxed">
                            {formatPolicyDescription(policy.description)}
                          </span>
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
    </div>
  );
};
