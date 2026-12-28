import assert from "node:assert/strict";
import { test } from "node:test";
import type { OrgChartNode } from "../src/features/org-chart/types/org-chart.type.ts";
import {
  isCeoUnit,
  orgDepartmentNodes,
  withCeoHeadcountInTree,
} from "../src/features/org-chart/utils/org-chart.tree.ts";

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

test("chỉ CEO bị loại khỏi vòng Phòng Ban, Ban điều hành vẫn tính", () => {
  assert.equal(isCeoUnit({ code: "CEO", name: "Giám đốc điều hành" }), true);
  assert.equal(isCeoUnit({ code: "U1", name: " ceo " }), true);
  assert.equal(isCeoUnit({ code: "BAN_DIEU_HANH", name: "BĐH" }), false);
});

test("CEO chưa nhập thì mặc định 1 người, đã nhập thì giữ số đó", () => {
  const tree = {
    code: "BOD",
    name: "BOD",
    headcount: 0,
    children: [
      { code: "CEO", name: "CEO", headcount: 0, children: [] },
      { code: "CEO", name: "CEO", headcount: 2, children: [] },
    ],
  } as unknown as OrgChartNode;
  const result = withCeoHeadcountInTree(tree);
  assert.equal(result.headcount, 0);
  assert.deepEqual(
    result.children.map((node) => node.headcount),
    [1, 2],
  );
});
