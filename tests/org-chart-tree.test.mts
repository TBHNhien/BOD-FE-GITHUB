import assert from "node:assert/strict";
import { test } from "node:test";
import type { OrgChartNode } from "../src/features/org-chart/types/org-chart.type.ts";
import { orgDepartmentNodes } from "../src/features/org-chart/utils/org-chart.tree.ts";

const node = (id: number, level: number, children: OrgChartNode[] = []) =>
  ({ id, level, children }) as OrgChartNode;

test("danh sách phòng ban gồm mọi đơn vị dưới gốc, kể cả Ban điều hành có phòng con", () => {
  const roots = [node(1, 0, [node(2, 1, [node(3, 2), node(4, 2, [node(5, 3)])]), node(6, 1)])];
  assert.deepEqual(
    orgDepartmentNodes(roots).map((item) => item.id),
    [2, 3, 4, 5, 6],
  );
  assert.deepEqual(orgDepartmentNodes([]), []);
});
