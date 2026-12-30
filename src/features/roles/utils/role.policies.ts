import { isViewPolicy } from "@/shared/config/policies";
import { roleScopedPermissions } from "@/shared/config/user-ai-permissions";
import {
  POLICY_ACTION_ORDER,
  POLICY_AREAS,
  type PolicyAreaDef,
  type PolicyAreaIcon,
  type PolicyAreaKey,
} from "../constants/role.policy-sections";
import type { RoleDetail, RolePolicyCatalogItem } from "../types/role.type";

export interface RolePolicyModuleGroup {
  module: string;
  /** Đã sắp theo thứ tự thao tác (xem → thêm/sửa/xoá → nghiệp vụ). */
  items: RolePolicyCatalogItem[];
}

export interface RolePolicyScreen {
  key: string;
  groups: RolePolicyModuleGroup[];
}

export interface RolePolicyArea {
  /** `null` = phân hệ "Khác" (module BE chưa xếp vào sidebar). */
  key: PolicyAreaKey | null;
  icon: PolicyAreaIcon | null;
  screens: RolePolicyScreen[];
  policies: RolePolicyCatalogItem[];
}

/** Phần sau dấu chấm của mã quyền: `Project.ReadAll` → `ReadAll`. */
export const policyAction = (code: string): string => {
  const dot = code.indexOf(".");
  return dot > 0 ? code.slice(dot + 1) : code;
};

const actionRank = (code: string): number => {
  const index = POLICY_ACTION_ORDER.indexOf(policyAction(code));
  return index >= 0 ? index : POLICY_ACTION_ORDER.length;
};

const byModule = (catalog: RolePolicyCatalogItem[]): Map<string, RolePolicyCatalogItem[]> => {
  const map = new Map<string, RolePolicyCatalogItem[]>();
  for (const item of catalog) {
    const key = item.module?.trim() || "";
    map.set(key, [...(map.get(key) ?? []), item]);
  }
  for (const items of map.values()) {
    items.sort((a, b) => actionRank(a.code) - actionRank(b.code) || a.code.localeCompare(b.code));
  }
  return map;
};

const modulesIn = (areas: readonly PolicyAreaDef[]) =>
  new Set(areas.flatMap((area) => area.screens.flatMap((screen) => screen.modules)));
const REPORT_MODULES = modulesIn(POLICY_AREAS.filter((area) => area.key !== "settings"));
const SETTINGS_MODULES = modulesIn(POLICY_AREAS.filter((area) => area.key === "settings"));

/** Module dùng chung cho báo cáo và cấu hình: mỗi nơi chỉ hiện phần quyền của mình. */
const belongsToArea = (area: PolicyAreaKey, module: string, code: string): boolean =>
  !(REPORT_MODULES.has(module) && SETTINGS_MODULES.has(module)) ||
  isViewPolicy(code) === (area !== "settings");

/** Gom catalog quyền theo cây sidebar; mọi quyền xuất hiện đúng một lần. */
export const groupPoliciesByArea = (catalog: RolePolicyCatalogItem[]): RolePolicyArea[] => {
  catalog = roleScopedPermissions(catalog);
  const modules = byModule(catalog);
  const used = new Set<string>();

  const areas: RolePolicyArea[] = POLICY_AREAS.map((def) => {
    const screens = def.screens.map((screen) => ({
      key: screen.key,
      groups: screen.modules.flatMap((module) => {
        used.add(module);
        const items = (modules.get(module) ?? []).filter((item) =>
          belongsToArea(def.key, module, item.code),
        );
        return items.length > 0 ? [{ module, items }] : [];
      }),
    }));
    return {
      key: def.key,
      icon: def.icon,
      screens,
      policies: screens.flatMap((s) => s.groups.flatMap((g) => g.items)),
    };
  });

  const leftovers = [...modules.entries()]
    .filter(([module]) => !used.has(module))
    .sort(([a], [b]) => (a === "" ? 1 : b === "" ? -1 : a.localeCompare(b)))
    .map(([module, items]) => ({ module, items }));
  if (leftovers.length > 0) {
    areas.push({
      key: null,
      icon: null,
      screens: [{ key: "other", groups: leftovers }],
      policies: leftovers.flatMap((g) => g.items),
    });
  }

  const total = areas.reduce((sum, area) => sum + area.policies.length, 0);
  if (total !== catalog.length) {
    throw new Error(`Policy grouping mismatch: grouped=${total} catalog=${catalog.length}`);
  }
  return areas;
};

export const resolveSelectedPolicyIds = (
  detail: RoleDetail,
  catalog: RolePolicyCatalogItem[],
): { selectedPolicyIds: number[]; unmappedCodes: string[] } => {
  const byCode = new Map(roleScopedPermissions(catalog).map((item) => [item.code, item.id]));
  const selectedPolicyIds: number[] = [];
  const unmappedCodes: string[] = [];

  for (const policy of roleScopedPermissions(detail.rolePolicies ?? [])) {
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
