import type { RoleDetail, RolePolicyCatalogItem } from "../types/role.type";

export interface RolePolicyModuleGroup {
  module: string;
  items: RolePolicyCatalogItem[];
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

  // Thứ tự do BE quyết định (`moduleOrder`); BE cũ chưa trả thì rơi về mã phân hệ như trước.
  // Quyền trong nhóm giữ nguyên thứ tự API (BE đã sắp), để đổi ngôn ngữ không xáo trộn.
  const orderOf = (items: RolePolicyCatalogItem[]): number =>
    items[0]?.moduleOrder ?? Number.MAX_SAFE_INTEGER;

  return [...map.entries()]
    .sort(([a, aItems], [b, bItems]) => {
      if (a === "") return 1;
      if (b === "") return -1;
      return orderOf(aItems) - orderOf(bItems) || a.localeCompare(b, "vi");
    })
    .map(([module, items]) => ({ module, items }));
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
