"use client";

import { useState } from "react";
import {
  FileText,
  FolderKanban,
  Handshake,
  Landmark,
  Layers,
  Settings,
  ShieldQuestion,
  type LucideIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";
import { AppButton } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { PolicyAreaIcon } from "../constants/role.policy-sections";
import type { RoleFormValues } from "../schemas/role.schema";
import type { RolePolicyCatalogItem } from "../types/role.type";
import {
  formatPolicyDescription,
  moduleDisplayName,
  policyDisplayName,
} from "../utils/role.display";
import { groupPoliciesByArea, policyAction, type RolePolicyArea } from "../utils/role.policies";

/** Cùng bộ icon với menu cha trên sidebar để người dùng nhận ra phân hệ. */
const AREA_ICONS: Record<PolicyAreaIcon, LucideIcon> = {
  landmark: Landmark,
  folder: FolderKanban,
  layers: Layers,
  file: FileText,
  handshake: Handshake,
  settings: Settings,
};

const CHECKBOX_CLASS =
  "border-border accent-primary focus-visible:ring-ring size-4 shrink-0 rounded focus-visible:ring-2 focus-visible:outline-none";

interface RolePolicyMatrixProps {
  catalog: RolePolicyCatalogItem[];
  disabled?: boolean;
}

export const RolePolicyMatrix = ({ catalog, disabled = false }: RolePolicyMatrixProps) => {
  const t = useTranslations("roles.policies");
  const tNav = useTranslations("nav");
  const tModules = useTranslations("roles.policies.modules");
  const tActions = useTranslations("roles.policies.actionColumns");
  const tScreens = useTranslations("roles.policies.screens");
  const locale = useLocale();
  const { watch, setValue, formState } = useFormContext<RoleFormValues>();
  const selectedIds = watch("selectedPolicyIds");
  const isDisabled = Boolean(disabled || formState.disabled);
  const selectedSet = new Set(selectedIds);
  const areas = groupPoliciesByArea(catalog);
  const [activeKey, setActiveKey] = useState<string>(areas[0]?.key ?? "other");
  const active = areas.find((area) => (area.key ?? "other") === activeKey) ?? areas[0];
  const selectedTotal = catalog.filter((item) => selectedSet.has(item.id)).length;

  const countSelected = (items: RolePolicyCatalogItem[]) =>
    items.filter((item) => selectedSet.has(item.id)).length;

  const setMany = (items: RolePolicyCatalogItem[], select: boolean) => {
    if (isDisabled) return;
    const ids = new Set(items.map((item) => item.id));
    const rest = selectedIds.filter((id) => !ids.has(id));
    setValue("selectedPolicyIds", select ? [...rest, ...ids] : rest, {
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  const areaLabel = (area: RolePolicyArea) => (area.key ? tNav(area.key) : t("moduleOther"));
  const actionLabel = (code: string) => {
    const action = policyAction(code);
    return tActions.has(action as never) ? tActions(action as never) : action;
  };
  // Tên nhóm quyền từ BE; BE cũ chưa trả → file dịch FE → mã nhóm.
  const moduleLabel = (module: string, items: RolePolicyCatalogItem[]) =>
    moduleDisplayName(items[0], locale, () => {
      if (!module) return t("moduleOther");
      return tModules.has(module as never) ? tModules(module as never) : module;
    });

  if (catalog.length === 0 || !active) {
    return <p className="text-muted-foreground text-sm">{t("emptyCatalog")}</p>;
  }

  const ActiveIcon = active.icon ? AREA_ICONS[active.icon] : ShieldQuestion;
  const activeSelected = countSelected(active.policies);
  const activeAll = active.policies.length > 0 && activeSelected === active.policies.length;

  return (
    <div className="space-y-3">
      <p className="text-muted-foreground text-xs leading-relaxed">
        <span className="text-foreground font-semibold tabular-nums">
          {t("selectedCount", { count: selectedTotal })}
        </span>{" "}
        · {t("areaHint")}
      </p>

      <div className="border-border grid overflow-hidden rounded-2xl border md:grid-cols-[15rem_minmax(0,1fr)]">
        {/* Danh sách phân hệ theo đúng thứ tự sidebar */}
        <nav
          aria-label={t("areasLabel")}
          className="border-border bg-muted/30 flex gap-1.5 overflow-x-auto border-b p-2 md:flex-col md:overflow-visible md:border-r md:border-b-0"
        >
          {areas.map((area) => {
            const key = area.key ?? "other";
            const Icon = area.icon ? AREA_ICONS[area.icon] : ShieldQuestion;
            const selected = countSelected(area.policies);
            const total = area.policies.length;
            const isActive = key === (active.key ?? "other");
            return (
              <button
                key={key}
                type="button"
                aria-current={isActive ? "true" : undefined}
                onClick={() => setActiveKey(key)}
                className={cn(
                  "focus-visible:ring-ring flex shrink-0 items-center gap-2.5 rounded-full border py-1.5 pr-3 pl-1.5 text-left text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none md:w-full",
                  isActive
                    ? "border-[#ffd8c7] bg-[#fff5f0] font-semibold text-[#f53d00] dark:border-white/15 dark:bg-white/10 dark:text-[#ff9b73]"
                    : "text-foreground/75 hover:bg-card border-transparent",
                )}
              >
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full",
                    isActive ? "bg-card" : "bg-[#fff4ed] text-[#f19768] dark:bg-white/5",
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1 truncate">{areaLabel(area)}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 text-xs font-semibold tabular-nums",
                    total === 0
                      ? "text-muted-foreground"
                      : selected === total
                        ? "bg-success-soft text-success"
                        : selected > 0
                          ? "bg-warning-soft text-warning"
                          : "text-muted-foreground",
                  )}
                >
                  {total === 0 ? "—" : `${selected}/${total}`}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Chi tiết quyền của phân hệ đang chọn */}
        <section aria-labelledby="role-policy-area-title" className="min-w-0">
          <header className="border-border flex flex-wrap items-center gap-3 border-b px-4 py-3.5 md:px-5">
            <span className="bg-success-soft text-success flex size-9 shrink-0 items-center justify-center rounded-full">
              <ActiveIcon className="size-4.5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-muted-foreground text-xs">{t("editingFor")}</p>
              <h3
                id="role-policy-area-title"
                className="text-foreground text-base leading-tight font-bold tracking-tight"
              >
                {areaLabel(active)}
              </h3>
            </div>
            {active.policies.length > 0 && (
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                disabled={isDisabled}
                onClick={() => setMany(active.policies, !activeAll)}
              >
                {activeAll ? t("clearArea") : t("selectArea")}
              </AppButton>
            )}
          </header>

          <div className="divide-border divide-y">
            {active.screens.map((screen) => {
              const screenPolicies = screen.groups.flatMap((group) => group.items);
              const screenSelected = countSelected(screenPolicies);
              const screenAll =
                screenPolicies.length > 0 && screenSelected === screenPolicies.length;
              return (
                <div key={screen.key} className="space-y-2.5 px-4 py-4 md:px-5">
                  <div className="flex flex-wrap items-start gap-2">
                    <div className="min-w-0 flex-1">
                      <h4 className="text-foreground text-sm font-semibold">
                        {tScreens.has(screen.key as never)
                          ? tScreens(screen.key as never)
                          : screen.key}
                        {screenPolicies.length > 0 && (
                          <span className="text-muted-foreground ml-2 text-xs font-normal tabular-nums">
                            {t("rowSelected", {
                              selected: screenSelected,
                              total: screenPolicies.length,
                            })}
                          </span>
                        )}
                      </h4>
                      {screen.key === "settingsCatalog" && (
                        <p className="text-muted-foreground mt-0.5 text-xs">{t("catalogNote")}</p>
                      )}
                    </div>
                    {screenPolicies.length > 0 && (
                      <label
                        className={cn(
                          "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors",
                          screenAll
                            ? "border-success/50 bg-success-soft text-success"
                            : "border-border text-foreground/80 hover:bg-muted/50",
                          isDisabled && "cursor-not-allowed opacity-70",
                        )}
                      >
                        <input
                          type="checkbox"
                          className={CHECKBOX_CLASS}
                          checked={screenAll}
                          ref={(node) => {
                            if (node) node.indeterminate = screenSelected > 0 && !screenAll;
                          }}
                          disabled={isDisabled}
                          onChange={() => setMany(screenPolicies, !screenAll)}
                        />
                        {t("selectScreen")}
                      </label>
                    )}
                  </div>

                  {screen.groups.length === 0 ? (
                    <p className="text-muted-foreground bg-muted/40 rounded-xl px-3 py-2.5 text-xs">
                      {t("noScreenPolicies")}
                    </p>
                  ) : (
                    <ul className="border-border divide-border/70 divide-y rounded-xl border">
                      {screen.groups.map((group) => {
                        const selected = countSelected(group.items);
                        const all = selected === group.items.length;
                        const label = moduleLabel(group.module, group.items);
                        return (
                          <li
                            key={group.module || "other"}
                            className="flex flex-col gap-2.5 px-3 py-3 lg:flex-row lg:items-center"
                          >
                            <div className="min-w-0 lg:w-48 lg:shrink-0">
                              <p className="text-foreground text-sm font-medium">{label}</p>
                              <p className="text-muted-foreground text-xs tabular-nums">
                                {t("rowSelected", { selected, total: group.items.length })}
                              </p>
                            </div>

                            <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                              {group.items.map((policy) => {
                                const checked = selectedSet.has(policy.id);
                                const name = policyDisplayName(policy, locale);
                                return (
                                  <label
                                    key={policy.id}
                                    title={`${name} · ${policy.code} · ${formatPolicyDescription(policy.description)}`}
                                    className={cn(
                                      "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                                      checked
                                        ? "border-success/50 bg-success-soft text-success"
                                        : "border-border text-foreground/80 hover:bg-muted/50",
                                      isDisabled && "cursor-not-allowed opacity-70",
                                    )}
                                  >
                                    <input
                                      type="checkbox"
                                      className={CHECKBOX_CLASS}
                                      checked={checked}
                                      disabled={isDisabled}
                                      aria-label={`${label}: ${name}`}
                                      onChange={(event) => setMany([policy], event.target.checked)}
                                    />
                                    {actionLabel(policy.code)}
                                  </label>
                                );
                              })}
                            </div>

                            {group.items.length > 1 && (
                              <AppButton
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="self-start lg:self-center"
                                disabled={isDisabled}
                                onClick={() => setMany(group.items, !all)}
                              >
                                {all ? t("clearModule") : t("selectModule")}
                              </AppButton>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
