import assert from "node:assert/strict";
import { test } from "node:test";
import {
  bodViewSchema,
  cardSchema,
  chartSchema,
  compareSchema,
  consultationPlanSchema,
  listSchema,
  markdownSchema,
  productCardSchema,
  statsSchema,
  stepsSchema,
  tableSchema,
  timelineSchema,
  workflowSchema,
} from "../src/features/documents/components/genui/genui.schema.ts";
import {
  describeOpenUiChoice,
  OPENUI_PROMPT,
  parseOpenUiCards,
} from "../src/features/documents/components/genui/openui.library.ts";
import {
  splitOpenUiBlocks,
  withoutOpenUiBlocks,
} from "../src/features/documents/utils/openui-blocks.utils.ts";

const one = (code: string) => {
  const { cards, hasLostPart } = parseOpenUiCards(`root = Cards([x])\nx = ${code}`);
  assert.equal(hasLostPart, false, code);
  assert.equal(cards.length, 1, code);
  return cards[0];
};

test("mỗi loại thẻ OpenUI qua được schema của tool ui_* tương ứng", () => {
  const samples = [
    [
      "ui_table",
      tableSchema,
      'Table("Khách", ["Tên", Col("Giá", "currency")], [["An", 1], ["B", null]], {currency: "VND"})',
    ],
    [
      "ui_list",
      listSchema,
      'List("Chọn", [Item("a", "An", {badge: "Mới"})], {select: "single", submit_label: "Gửi"})',
    ],
    [
      "ui_card",
      cardSchema,
      'Card("An Nhiên", {fields: [["Email", "a@b.vn"]], subtitle: "Bán lẻ", priority: "high", labels: ["VIP"]})',
    ],
    [
      "ui_product_card",
      productCardSchema,
      'ProductCard("CRM", 1500000, "VND", {badge: "Mới", rating: 4.5})',
    ],
    [
      "ui_chart",
      chartSchema,
      'Chart("combo", "DT", ["T1", "T2"], [Series("A", [1, null], {as: "bar"})], {format: "currency", currency: "VND", x_label: "Tháng", stacked: "percent"})',
    ],
    [
      "ui_stats",
      statsSchema,
      'Stats([Stat("Tổng", 5, {format: "currency", currency: "VND", delta: 12.5, delta_label: "so với quý trước", good: "up", trend: [1, 2]})], {title: "KPI"})',
    ],
    [
      "ui_compare",
      compareSchema,
      'Compare("Gói", [Attr("Giá", {type: "currency", better: "lower"})], [Option("a", "A", [1]), Option("b", "B", [2])], {recommended: "a"})',
    ],
    ["ui_steps", stepsSchema, 'Steps("Việc", [Step("Gọi", {status: "done"}), Step("Gửi")])'],
    [
      "ui_timeline",
      timelineSchema,
      'Timeline("Mốc", [Event("2026-12-01", "Ký", {tone: "success"})])',
    ],
    [
      "ui_workflow",
      workflowSchema,
      'Workflow("KH", [Stage("a", "Khảo sát"), Stage("b", "Làm", {depends_on: ["a"], status: "pending"})], {summary: "tóm tắt"})',
    ],
    ["ui_markdown", markdownSchema, 'Markdown("# A\\n\\n- b \\"c\\"", {title: "Bản nháp"})'],
    [
      "ui_consultation_plan",
      consultationPlanSchema,
      'ConsultationPlan("An", "roadmap", [Need("Kho", {priority: "high"})], [Solution("Đa kênh", "Hợp", {subsystems: ["OMS"]})], {questions: [Question("Mấy kho?")], attachments: [Attachment("Hồ sơ", {kind: "profile", source: "company", document_id: 12})]})',
    ],
    [
      "ui_bod_view",
      bodViewSchema,
      'BodView("An", "Đa kênh", [FirstStep([Subsystem("OMS", "Chia đơn")], {summary: "tóm tắt"}), Expansion([Addition("CRM", "Hiểu khách", {connects_to: "OMS"})], {when: "sau 3 tháng"})], [NextAction("Soạn", "Soạn cho An")])',
    ],
  ] as const;
  for (const [toolName, schema, code] of samples) {
    const card = one(code);
    assert.equal(card.toolName, toolName);
    const parsed = schema.safeParse(card.args);
    assert.equal(parsed.success, true, `${toolName}: ${JSON.stringify(parsed.error?.issues)}`);
    assert.ok(OPENUI_PROMPT.includes(code.slice(0, code.indexOf("(") + 1)), toolName);
  }
});

test("bảng: ô theo thứ tự cột, cột id và tài liệu nằm trong dòng nhưng không hiện", () => {
  const { args } = one(
    'Table("TL", ["Tên", Col("", "source"), Col("", "documentId"), Col("Mã", "id")], [["Hồ sơ", "company", 7, "r1"]])',
  );
  assert.deepEqual(args.columns, [{ key: "c0", label: "Tên" }]);
  assert.deepEqual(args.rows, [{ c0: "Hồ sơ", source: "company", documentId: 7, id: "r1" }]);
});

test("khối hỏng được báo, không mất thẻ trong im lặng; đang viết dở thì chưa báo", () => {
  assert.equal(parseOpenUiCards('root = Cards([a])\na = Table("x")').hasLostPart, true);
  assert.equal(parseOpenUiCards('root = Cards([a])\na = Gauge("x")').hasLostPart, true);
  assert.equal(parseOpenUiCards("xin chào").hasLostPart, true);
  assert.equal(parseOpenUiCards('root = Cards([a])\na = Table("x"', true).hasLostPart, false);
  const mixed = parseOpenUiCards(
    'root = Cards([a, b])\na = Table("x")\nb = Steps("v", [Step("y")])',
  );
  assert.deepEqual([mixed.cards.length, mixed.hasLostPart], [1, true]);
});

test("đang viết: phần tử dở dang bị bỏ qua, thẻ vẫn hợp lệ", () => {
  const { cards } = parseOpenUiCards(
    'root = Cards([a])\na = Steps("Việc", [Step("Gọi", {status: "done"}), Step("Gửi", {status: "pen',
    true,
  );
  assert.deepEqual(cards[0].args.steps, [{ title: "Gọi", status: "done" }]);
  assert.equal(stepsSchema.safeParse(cards[0].args).success, true);
});

test("đang viết: danh sách đã viết xong ở phía trước giữ đủ phần tử", () => {
  const code =
    'root = Cards([a])\na = ConsultationPlan("An", "roadmap", [Need("Kho")], [Solution("Đa kênh", "Hợp")], {attachments: [Attachment("Hồ sơ", {kind: "prof';
  const { cards } = parseOpenUiCards(code, true);
  assert.equal(consultationPlanSchema.safeParse(cards[0].args).success, true);
  assert.deepEqual(cards[0].args.solutions, [{ name: "Đa kênh", reason: "Hợp" }]);
  assert.deepEqual(cards[0].args.attachments, []);
});

test("giá trị tuỳ chọn không hợp lệ bị bỏ, thẻ vẫn hiện; tham số bắt buộc sai hoặc bị thừa thì báo", () => {
  const { args } = one(
    'Stats([Stat("Tổng", 5, {format: "tiền", good: "up", trend: "tăng", caption: "Quý 1"})])',
  );
  assert.deepEqual(args.stats, [{ label: "Tổng", value: 5, good: "up", caption: "Quý 1" }]);
  assert.equal(statsSchema.safeParse(args).success, true);
  const wrong = parseOpenUiCards(
    'root = Cards([a])\na = Table("x", "không phải cột", [["y"]])',
  ).cards;
  assert.equal(
    wrong.some(({ args: bad }) => tableSchema.safeParse(bad).success),
    false,
  );
  const excess = 'root = Cards([a])\na = Steps("Việc", [Step("Gọi")], null, "phần bị thừa")';
  assert.equal(parseOpenUiCards(excess).hasLostPart, true);
});

test("BOD View: đủ ba bước theo thứ tự, cả khi AI đặt tên cho từng phần", () => {
  const { cards, hasLostPart } = parseOpenUiCards(`root = Cards([v])
v = BodView("An", "Đa kênh", [s1, s2, s3], [a])
s1 = FirstStep([Subsystem("OMS", "Chia đơn")])
s2 = Expansion([Addition("CRM", "Hiểu khách")], {when: "sau 3 tháng"})
s3 = Expansion([Addition("BI", "Xem số")])
a = NextAction("Soạn", "Soạn cho An")`);
  assert.equal(hasLostPart, false);
  const { step_1, step_2, step_3 } = bodViewSchema.parse(cards[0].args);
  assert.deepEqual(
    [step_1.subsystems[0].name, step_2?.additions[0].name, step_3?.additions[0].name],
    ["OMS", "CRM", "BI"],
  );
});

test("mọi tham số tuỳ chọn đều đi theo tên, đúng như lời dặn AI", () => {
  const signatures = OPENUI_PROMPT.split("\n").filter((line) => /^[A-Z]\w+\(/.test(line));
  assert.ok(signatures.length > 30);
  for (const line of signatures) {
    const byPosition = line.split(" — ")[0].replace(/\{.*\}/, "");
    assert.ok(!byPosition.includes("?:"), line);
  }
});

test("lựa chọn trên thẻ thành câu hỏi tiếp theo, bằng đúng chữ trên thẻ", () => {
  const table = one(
    'Table("KH", ["Tên", Col("", "id")], [["An", "1"], ["Bình", "2"], ["Chi", "3"]], {actions: [Button("mail", "Soạn email")]})',
  );
  assert.equal(
    describeOpenUiChoice(table, { action: "mail", row_ids: ["1", "3"] }),
    "Soạn email: An; Chi",
  );
  const list = one('List("Chọn", [Item("a", "An"), Item("b", "Bình")], "multi")');
  assert.equal(describeOpenUiChoice(list, { selected: ["b"] }), "Bình");
  const card = one('Card("An Nhiên", {id: "9", actions: [Button("open", "Mở hồ sơ")]})');
  assert.equal(describeOpenUiChoice(card, { action: "open", id: "9" }), "Mở hồ sơ: An Nhiên");
});

test("tách khối openui khỏi phần chữ", () => {
  const reply =
    "Trước.\n\n```openui\nroot = Cards([a])\n```\n\nGiữa.\n```openui-lang\nroot = Cards([b])\n```";
  assert.deepEqual(splitOpenUiBlocks(reply), [
    { kind: "text", value: "Trước." },
    { kind: "openui", value: "root = Cards([a])", isOpen: false },
    { kind: "text", value: "Giữa." },
    { kind: "openui", value: "root = Cards([b])", isOpen: false },
  ]);
  assert.equal(withoutOpenUiBlocks(reply), "Trước.\n\nGiữa.");
  assert.deepEqual(splitOpenUiBlocks("Không có thẻ\n```mermaid\nflowchart LR\n```"), [
    { kind: "text", value: "Không có thẻ\n```mermaid\nflowchart LR\n```" },
  ]);
});

test("đang stream từng ký tự: mã OpenUI không bao giờ hiện thành chữ", () => {
  const reply =
    'Chào anh.\n\n```openui\nroot = Cards([a])\na = Steps("V", [Step("```x")])\n```\nXong.';
  for (let end = 1; end <= reply.length; end++) {
    const parts = splitOpenUiBlocks(reply.slice(0, end), true);
    const shown = parts.filter(({ kind }) => kind === "text").map(({ value }) => value);
    assert.ok(
      !shown.join("").includes("`") && !shown.join("").includes("root"),
      `${end}: ${shown}`,
    );
  }
  const open = splitOpenUiBlocks("```openui\nroot = Cards([", true);
  assert.deepEqual(open, [{ kind: "openui", value: "root = Cards([", isOpen: true }]);
});
