import assert from "node:assert/strict";
import { test } from "node:test";
import {
  bodViewExpansions,
  bodViewSchema,
  consultationPlanSchema,
  savedConsultationPlanSchema,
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

test("AI không còn được đưa cấp và giai đoạn cho phương án tư vấn", () => {
  const parsed = consultationPlanSchema.parse({ ...plan, roadmap: [{ title: "Giai đoạn 1" }] });
  assert.equal("level" in parsed.solutions[0], false);
  assert.equal("roadmap" in parsed, false);
  assert.deepEqual(parsed.solutions[0].subsystems, ["E-commerce", "CRM"]);
});

test("câu trả lời cũ vẫn hiện cấp của phương án và các giai đoạn", () => {
  const { solutions, roadmap } = savedConsultationPlanSchema.parse({
    ...plan,
    roadmap: [{ title: "Giai đoạn 1", level: "L1", timeframe: "Quý 1" }],
  });
  assert.equal(solutions[0].level, "L1");
  assert.deepEqual(solutions[0].subsystems, ["E-commerce", "CRM"]);
  assert.deepEqual(roadmap, [{ title: "Giai đoạn 1", timeframe: "Quý 1" }]);
});

const bodView = {
  customer: "Công ty Thương mại B",
  title: "Bán hàng đa kênh",
  step_1: { subsystems: [{ name: "E-commerce", role: "Nhận đơn từ website" }] },
  next_actions: [{ label: "Soạn đề xuất", message: "Soạn đề xuất Word cho Công ty Thương mại B" }],
};
const expansion = (name: string) => ({ additions: [{ name, benefit: "Khách mua lại nhiều hơn" }] });

test("BOD View chỉ cần Bước 1 và việc cần làm", () => {
  const args = bodViewSchema.parse(bodView);
  assert.deepEqual(bodViewExpansions(args), []);
  assert.equal(bodViewSchema.safeParse({ ...bodView, next_actions: [] }).success, false);
  assert.equal(bodViewSchema.safeParse({ ...bodView, step_1: { subsystems: [] } }).success, false);
});

test("BOD View đánh số Bước 2 và Bước 3 liền nhau", () => {
  const numbersOf = (steps: object) =>
    bodViewExpansions(bodViewSchema.parse({ ...bodView, ...steps })).map(
      ({ number, step }) => `${number}:${step.additions[0].name}`,
    );
  assert.deepEqual(numbersOf({ step_2: expansion("CRM"), step_3: expansion("BI") }), [
    "2:CRM",
    "3:BI",
  ]);
  assert.deepEqual(numbersOf({ step_3: expansion("BI") }), ["2:BI"]);
});

test("BOD View bỏ bước rỗng và ảnh của câu trả lời cũ, không hỏng cả thẻ", () => {
  const image = { attachment_id: "att_1" };
  const args = bodViewSchema.parse({ ...bodView, image, step_2: { additions: [] } });
  assert.equal("image" in args, false);
  assert.equal(args.step_2, undefined);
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
