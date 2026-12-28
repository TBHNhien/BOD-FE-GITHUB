import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import type { Message, ToolMessage } from "@copilotkit/react-core/v2";
import { getAiActivity } from "../src/features/documents/components/ai-tools/ai-activity.ts";

const call = (name: string, args = "{}", id = name) => ({
  id,
  type: "function" as const,
  function: { name, arguments: args },
});
const reply = (toolCalls: ReturnType<typeof call>[], content?: string): Message => ({
  id: "m",
  role: "assistant",
  content,
  toolCalls,
});
const results = (entries: Record<string, unknown>) =>
  new Map<string, ToolMessage>(
    Object.entries(entries).map(([id, value]) => [
      id,
      { id: `r-${id}`, role: "tool", toolCallId: id, content: JSON.stringify(value) },
    ]),
  );
const running = (name: string, args?: string) =>
  getAiActivity([reply([call(name, args)])], results({}));
const finished = (name: string, result: unknown) =>
  getAiActivity([reply([call(name)])], results({ [name]: result }));

test("chưa có bước nào thì là câu chung", () => {
  assert.deepEqual(getAiActivity([], results({})), { key: "work.working" });
  assert.deepEqual(getAiActivity([reply([])], results({})), { key: "work.working" });
});

test("công cụ đang chạy: câu theo công cụ, có từ khoá khi đối số đã viết xong", () => {
  assert.equal(running("search_customers").key, "tools.backend.searchingCustomers");
  assert.equal(
    running("list_documents", '{"search":"bảng g').key,
    "tools.backend.searchingDocuments",
  );
  assert.deepEqual(running("list_documents", '{"search":" bảng giá "}'), {
    key: "tools.backend.searchingWithQuery",
    values: { query: "bảng giá" },
  });
  assert.equal(running("ui_file_card").key, "tools.fileCard.preparing");
  assert.equal(running("ui_form").key, "work.preparingForm");
  assert.equal(running("ui_confirm").key, "work.preparingConfirm");
  assert.equal(running("ui_table").key, "work.drawingCard");
  assert.equal(running("cong_cu_la").key, "work.working");
  assert.equal(running("toString").key, "work.working");
});

test("công cụ đã xong: câu theo kết quả AI đang đọc", () => {
  assert.deepEqual(finished("search_customers", { customers: [{}, {}], leads: [{}] }), {
    key: "work.reviewing.customers",
    values: { count: 3 },
  });
  assert.deepEqual(finished("get_document_file", { fileName: "Bảng giá.pdf" }), {
    key: "work.reviewing.document",
    values: { name: "Bảng giá.pdf" },
  });
  assert.equal(finished("get_customer_profile", {}).key, "tools.backend.readingCustomer");
  assert.equal(finished("get_solution_catalog", {}).key, "work.reviewing.catalog");
  assert.equal(finished("ui_confirm", { approved: true }).key, "work.approved");
  assert.equal(finished("ui_form", { values: { a: 1 } }).key, "work.readingForm");
});

test("lỗi, không có kết quả, bị từ chối thì về câu chung", () => {
  assert.equal(finished("list_documents", { totalReturned: 0 }).key, "work.working");
  assert.equal(
    finished("get_document_file", { fileName: "a.pdf", error: "x" }).key,
    "work.working",
  );
  assert.equal(
    finished("get_document_file", { fileName: "a.pdf", deliveryMode: "too_large" }).key,
    "work.working",
  );
  assert.equal(finished("ui_confirm", { approved: false }).key, "work.working");
  assert.equal(finished("ui_form", { declined: true }).key, "work.working");
  assert.equal(finished("ui_file_card", { displayed: true }).key, "work.working");
});

test("nhiều công cụ một lượt: cái đầu tiên chưa có kết quả là cái đang chạy", () => {
  const messages = [
    reply([call("search_customers"), call("get_revenue"), call("search_users")], "Để em xem."),
  ];
  const done = results({ search_customers: { customers: [{}] } });
  assert.equal(getAiActivity(messages, done).key, "tools.backend.readingRevenue");
});

test("viết chữ và viết thẻ", () => {
  const writing = (text: string) => getAiActivity([reply([], text)], results({}));
  assert.deepEqual(writing("Chào anh"), { key: "work.writing", writtenLength: 8 });
  assert.equal(writing("Đây:\n```openui\nroot = Table(").key, "work.drawingCard");
  assert.equal(writing("Đây:\n```openui\nroot = Table()\n```\nXong").key, "work.writing");
  assert.equal(writing("```openui\na\n```\nTiếp\n```openui-lang\nroot =").key, "work.drawingCard");
});

test("mọi câu đều có trong vi và en, cùng chỗ điền giá trị", () => {
  const source = readFileSync(
    new URL("../src/features/documents/components/ai-tools/ai-activity.ts", import.meta.url),
    "utf8",
  );
  const keys = new Set(source.match(/(?<=")(?:work|tools)\.[\w.]+(?=")/g));
  assert.ok(keys.size > 25);
  const [vi, en] = ["vi", "en"].map((locale) => {
    const all = JSON.parse(
      readFileSync(new URL(`../src/messages/${locale}.json`, import.meta.url), "utf8"),
    );
    return (key: string): unknown =>
      key.split(".").reduce((node, part) => node?.[part], all.documents.ai);
  });
  const slots = (text: unknown) =>
    [...String(text).matchAll(/\{(count|name|query)\b/g)].map((m) => m[1]);
  for (const key of keys) {
    assert.equal(typeof vi(key), "string", key);
    assert.equal(typeof en(key), "string", key);
    assert.deepEqual(slots(vi(key)), slots(en(key)), key);
  }
});
