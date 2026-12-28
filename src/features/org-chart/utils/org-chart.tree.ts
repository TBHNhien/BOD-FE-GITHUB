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
 * Mọi đơn vị dưới gốc sơ đồ (kể cả Ban điều hành), giữ thứ tự DisplayOrder từ BE.
 * Dùng chung cho ô nhập quân số, vòng Phòng Ban và Sơ đồ tổ chức để ba nơi luôn cùng danh sách.
 */
export const orgDepartmentNodes = (roots: readonly OrgChartNode[]): OrgChartNode[] => {
  const bod = roots.find((node) => node.level === 0) ?? roots[0];
  return flattenOrgNodes(bod?.children ?? []);
};

type UnitIdentity = Pick<OrgChartNode, "code" | "name">;

/** Quân số CEO mặc định khi chưa nhập; vẫn sửa được ở Nhập Số Liệu. */
export const CEO_HEADCOUNT = 1;

/** CEO chỉ là một ô trên Sơ đồ tổ chức, không phải phòng ban nên không tính vào vòng Phòng Ban. */
export const isCeoUnit = (unit: UnitIdentity): boolean =>
  [unit.code, unit.name].some((value) => value.trim().toLowerCase() === "ceo");

export const withCeoHeadcount = <T extends UnitIdentity & { headcount: number }>(unit: T): T =>
  isCeoUnit(unit) && unit.headcount === 0 ? { ...unit, headcount: CEO_HEADCOUNT } : unit;

export const withCeoHeadcountInTree = (node: OrgChartNode): OrgChartNode => ({
  ...withCeoHeadcount(node),
  children: node.children.map(withCeoHeadcountInTree),
});
