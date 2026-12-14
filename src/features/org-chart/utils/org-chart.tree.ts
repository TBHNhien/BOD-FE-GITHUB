import type { OrgChartNode } from "../types/org-chart.type";

export const flattenOrgNodes = (roots: readonly OrgChartNode[]): OrgChartNode[] => {
  const out: OrgChartNode[] = [];
  const walk = (node: OrgChartNode) => {
    out.push(node);
    for (const child of node.children) walk(child);
  };
  for (const root of roots) walk(root);
  return out;
};

export const findOrgNode = (roots: readonly OrgChartNode[], id: number): OrgChartNode | undefined =>
  flattenOrgNodes(roots).find((node) => node.id === id);

export const collectSelfAndDescendantIds = (node: OrgChartNode): Set<number> => {
  const ids = new Set<number>([node.id]);
  const walk = (current: OrgChartNode) => {
    for (const child of current.children) {
      ids.add(child.id);
      walk(child);
    }
  };
  walk(node);
  return ids;
};

export const resolveOrgNodeLabel = (
  node: Pick<OrgChartNode, "name" | "nameEn">,
  locale: string,
): string => {
  if (locale.startsWith("en") && node.nameEn) return node.nameEn;
  return node.name;
};

/**
 * Toàn bộ các khối/phòng ban trực thuộc dưới từng lãnh đạo của Ban điều hành (đệ quy đa tầng,
 * giữ nguyên thứ tự DisplayOrder từ BE; lãnh đạo không có phòng con thì tự là một phòng).
 */
export const orgDepartmentNodes = (roots: readonly OrgChartNode[]): OrgChartNode[] => {
  const bod = roots.find((node) => node.level === 0) ?? roots[0];
  const out: OrgChartNode[] = [];
  const walk = (node: OrgChartNode) => {
    out.push(node);
    for (const child of node.children) walk(child);
  };
  for (const exec of bod?.children ?? []) {
    if (exec.children.length > 0) {
      for (const dept of exec.children) walk(dept);
    } else {
      out.push(exec);
    }
  }
  return out;
};
