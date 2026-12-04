import type { RolePolicyCatalogItem } from "../types/role.type";
import { groupPoliciesBySidebar, type RolePolicySidebarSection } from "./role.policies";

const ACTION_ORDER = [
  "ReadAll",
  "Read",
  "Create",
  "Update",
  "Delete",
  "Export",
  "ExecutiveRead",
  "Approve",
  "Convert",
  "Close",
  "Sync",
  "FunnelRead",
  "DocumentConfirm",
  "DocumentCorrect",
  "FinanceUpdate",
] as const;

export interface RolePolicyMatrixCell {
  policy: RolePolicyCatalogItem;
}

export interface RolePolicyMatrixRow {
  module: string;
  cells: Record<string, RolePolicyMatrixCell | undefined>;
  policies: RolePolicyCatalogItem[];
}

export interface RolePolicyMatrixSection {
  key: string;
  navKey: RolePolicySidebarSection["navKey"];
  rows: RolePolicyMatrixRow[];
}

export interface RolePolicyMatrixModel {
  actions: string[];
  sections: RolePolicyMatrixSection[];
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

const toRow = (
  module: string,
  policies: RolePolicyCatalogItem[],
  actions: string[],
): RolePolicyMatrixRow => {
  const cells: Record<string, RolePolicyMatrixCell | undefined> = {};
  for (const action of actions) cells[action] = undefined;
  for (const policy of policies) {
    const action = parseAction(policy.code);
    if (!action) continue;
    cells[action] = { policy };
  }
  return { module, cells, policies };
};

// BE (`GET /roles/policies`) là nguồn chuẩn: hiện mọi phân hệ BE trả về, sắp theo sidebar FE.
export const buildRolePolicyMatrix = (catalog: RolePolicyCatalogItem[]): RolePolicyMatrixModel => {
  const actionSet = new Set<string>();
  for (const item of catalog) {
    const action = parseAction(item.code);
    if (action) actionSet.add(action);
  }
  const actions = sortActions(actionSet);
  const sidebar = groupPoliciesBySidebar(catalog);

  return {
    actions,
    sections: sidebar.map((section) => ({
      key: section.key,
      navKey: section.navKey,
      rows: section.groups.map((group) => toRow(group.module, group.items, actions)),
    })),
  };
};
