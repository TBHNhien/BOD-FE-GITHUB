import {
  POLICY_MODULE_SECTION_INDEX,
  POLICY_SIDEBAR_SECTIONS,
  type PolicySidebarNavKey,
} from "../constants/role.policy-sections";
import type { RoleDetail, RolePolicyCatalogItem } from "../types/role.type";

export interface RolePolicyModuleGroup {
  module: string;
  items: RolePolicyCatalogItem[];
}

export interface RolePolicySidebarSection {
  key: string;
  navKey: PolicySidebarNavKey | null;
  groups: RolePolicyModuleGroup[];
}

export const groupPoliciesByModule = (
  catalog: RolePolicyCatalogItem[],
): RolePolicyModuleGroup[] => {
  const map = new Map<string, RolePolicyCatalogItem[]>();
  for (const item of catalog) {
    const key = item.module?.trim() || "";
    const bucket = map.get(key);
    if (bucket) bucket.push(item);
    else map.set(key, [item]);
  }

  const orderOf = (module: string, items: RolePolicyCatalogItem[]): number => {
    const sidebarOrder = POLICY_MODULE_SECTION_INDEX.get(module);
    if (sidebarOrder !== undefined) return sidebarOrder;
    return 10_000 + (items[0]?.moduleOrder ?? Number.MAX_SAFE_INTEGER);
  };

  return [...map.entries()]
    .sort(([a, aItems], [b, bItems]) => {
      if (a === "") return 1;
      if (b === "") return -1;
      return orderOf(a, aItems) - orderOf(b, bItems) || a.localeCompare(b, "vi");
    })
    .map(([module, items]) => ({ module, items }));
};

/** Gom module theo nhóm sidebar; module lạ → "other". Bỏ section không có quyền nào. */
export const groupPoliciesBySidebar = (
  catalog: RolePolicyCatalogItem[],
): RolePolicySidebarSection[] => {
  const byModule = groupPoliciesByModule(catalog);
  const used = new Set<string>();
  const sections: RolePolicySidebarSection[] = [];

  for (const def of POLICY_SIDEBAR_SECTIONS) {
    const groups = def.modules
      .map((module) => byModule.find((group) => group.module === module))
      .filter((group): group is RolePolicyModuleGroup => Boolean(group));
    for (const group of groups) used.add(group.module);
    if (groups.length === 0) continue;
    sections.push({ key: def.key, navKey: def.navKey, groups });
  }

  const leftovers = byModule.filter((group) => group.module && !used.has(group.module));
  const unknown = byModule.filter((group) => !group.module);
  const otherGroups = [...leftovers, ...unknown];
  if (otherGroups.length > 0) {
    sections.push({ key: "other", navKey: null, groups: otherGroups });
  }

  // Mọi policy trong catalog phải xuất hiện đúng một lần.
  const seen = new Set<number>();
  for (const section of sections) {
    for (const group of section.groups) {
      for (const item of group.items) {
        if (seen.has(item.id)) {
          throw new Error(`Duplicate policy id ${item.id} in sidebar grouping`);
        }
        seen.add(item.id);
      }
    }
  }
  if (seen.size !== catalog.length) {
    throw new Error(
      `Sidebar grouping lost policies: grouped=${seen.size} catalog=${catalog.length}`,
    );
  }

  return sections;
};

export const resolveSelectedPolicyIds = (
  detail: RoleDetail,
  catalog: RolePolicyCatalogItem[],
): { selectedPolicyIds: number[]; unmappedCodes: string[] } => {
  const byCode = new Map(catalog.map((item) => [item.code, item.id]));
  const selectedPolicyIds: number[] = [];
  const unmappedCodes: string[] = [];

  for (const policy of detail.rolePolicies ?? []) {
    const id = byCode.get(policy.code);
    if (id === undefined) {
      unmappedCodes.push(policy.code);
      continue;
    }
    selectedPolicyIds.push(id);
  }

  return {
    selectedPolicyIds: [...new Set(selectedPolicyIds)],
    unmappedCodes,
  };
};
