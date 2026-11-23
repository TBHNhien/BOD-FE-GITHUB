import type { RolePolicyCatalogItem } from "../types/role.type";
import { filterVisibleRolePolicies, groupPoliciesByModule } from "./role.policies";

const ACTION_ORDER = [
  "ReadAll",
  "Read",
  "Create",
  "Update",
  "Delete",
  "Export",
  "ExecutiveRead",
] as const;

export interface RolePolicyMatrixCell {
  policy: RolePolicyCatalogItem;
}

export interface RolePolicyMatrixRow {
  module: string;
  cells: Record<string, RolePolicyMatrixCell | undefined>;
  policies: RolePolicyCatalogItem[];
}

export interface RolePolicyMatrixModel {
  actions: string[];
  rows: RolePolicyMatrixRow[];
}

const parseAction = (code: string): string | null => {
  const trimmed = code.trim();
  const dot = trimmed.indexOf(".");
  if (dot <= 0 || dot === trimmed.length - 1) return null;
  return trimmed.slice(dot + 1);
};

const sortActions = (actions: Iterable<string>): string[] => {
  const list = [...actions];
  return list.sort((left, right) => {
    const leftIndex = (ACTION_ORDER as readonly string[]).indexOf(left);
    const rightIndex = (ACTION_ORDER as readonly string[]).indexOf(right);
    if (leftIndex >= 0 && rightIndex >= 0) return leftIndex - rightIndex;
    if (leftIndex >= 0) return -1;
    if (rightIndex >= 0) return 1;
    return left.localeCompare(right);
  });
};

export const buildRolePolicyMatrix = (
  catalog: RolePolicyCatalogItem[],
  options?: { allModules?: boolean },
): RolePolicyMatrixModel => {
  const visible = options?.allModules ? catalog : filterVisibleRolePolicies(catalog);
  const groups = groupPoliciesByModule(visible);
  const actionSet = new Set<string>();

  for (const item of visible) {
    const action = parseAction(item.code);
    if (action) actionSet.add(action);
  }

  const actions = sortActions(actionSet);
  const rows: RolePolicyMatrixRow[] = groups.map((group) => {
    const cells: Record<string, RolePolicyMatrixCell | undefined> = {};
    for (const action of actions) cells[action] = undefined;
    for (const policy of group.items) {
      const action = parseAction(policy.code);
      if (!action) continue;
      cells[action] = { policy };
    }
    return {
      module: group.module,
      cells,
      policies: group.items,
    };
  });

  return { actions, rows };
};
