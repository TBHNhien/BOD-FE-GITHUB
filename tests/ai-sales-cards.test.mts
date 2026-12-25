import assert from "node:assert/strict";
import { test } from "node:test";
import {
  consultationPlanSchema,
  upgradePathSchema,
} from "../src/features/documents/components/genui/genui.schema.ts";

const plan = {
  customer: "Công ty Thương mại B",
  scenario: "roadmap",
  needs: [{ title: "Chăm sóc khách hàng" }],
  solutions: [
    {
      name: "Bán hàng đa kênh",
      level: "L1",
      subsystems: ["E-commerce", "CRM"],
      reason: "Chưa có hệ thống",
    },
  ],
};

test("cấp nằm ở phương án, các phân hệ nằm bên trong", () => {
  const [solution] = consultationPlanSchema.parse(plan).solutions;
  assert.equal(solution.level, "L1");
  assert.deepEqual(solution.subsystems, ["E-commerce", "CRM"]);
});

test("thẻ đã lưu trước đây có cấp ở từng giai đoạn vẫn hiển thị, bỏ cấp đó", () => {
  const { roadmap } = consultationPlanSchema.parse({
    ...plan,
    roadmap: [{ title: "Giai đoạn 1", level: "L1", timeframe: "Quý 1" }],
  });
  assert.deepEqual(roadmap, [{ title: "Giai đoạn 1", timeframe: "Quý 1" }]);
});

test("lộ trình nâng cấp không mang cấp", () => {
  const { items } = upgradePathSchema.parse({
    customer: "Công ty Thương mại B",
    starting_solution: "Bán hàng đa kênh",
    items: [{ name: "Data Warehouse", improves: "Báo cáo tập trung", level: "L3" }],
  });
  assert.deepEqual(items, [{ name: "Data Warehouse", improves: "Báo cáo tập trung" }]);
});

test("lộ trình nâng cấp cần giải pháp bắt đầu và ít nhất một mục", () => {
  const base = { customer: "B", starting_solution: "CRM", items: [] };
  assert.equal(upgradePathSchema.safeParse(base).success, false);
  assert.equal(
    upgradePathSchema.safeParse({ customer: "B", items: [{ name: "a", improves: "b" }] }).success,
    false,
  );
});
