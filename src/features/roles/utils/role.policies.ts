import { isRolePolicyModuleVisible } from "../constants/role.constants";
import type { RoleDetail, RolePolicyCatalogItem } from "../types/role.type";

export interface RolePolicyModuleGroup {
  module: string;
  items: RolePolicyCatalogItem[];
}

export const filterVisibleRolePolicies = (
  catalog: RolePolicyCatalogItem[],
): RolePolicyCatalogItem[] => catalog.filter((item) => isRolePolicyModuleVisible(item.module));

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

  return [...map.entries()]
    .sort(([a], [b]) => {
      if (a === "") return 1;
      if (b === "") return -1;
      return a.localeCompare(b, "vi");
    })
    .map(([module, items]) => ({
      module,
      items: [...items].sort((left, right) => left.name.localeCompare(right.name, "vi")),
    }));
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
