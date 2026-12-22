import assert from "node:assert/strict";
import { test } from "node:test";
import type { AiChatExchange, AiChatStep } from "../src/features/documents/types/ai-chat.type.ts";
import { toSavedReplyMessages } from "../src/features/documents/utils/ai-saved-reply.utils.ts";

const exchange = (steps?: AiChatStep[] | null): AiChatExchange => ({
  id: 7,
  message: "Doanh thu?",
  reply: "Xong.",
  createdAt: "2026-12-21T10:00:00Z",
  conversationId: "c",
  steps,
});
const tool = (toolCallId: string, toolName: string, result?: string): AiChatStep => ({
  toolCallId,
  toolName,
  arguments: "{}",
  result,
});
const shapeOf = (steps: AiChatStep[]) =>
  toSavedReplyMessages(exchange(steps))?.messages.map(({ content, toolCalls }) => [
    content,
    toolCalls?.map((call) => call.id),
  ]);

test("lượt lưu trước khi có steps thì không dựng lại được", () => {
  assert.equal(toSavedReplyMessages(exchange()), null);
  assert.equal(toSavedReplyMessages(exchange(null)), null);
  assert.equal(toSavedReplyMessages(exchange([])), null);
});

test("giữ thứ tự: trạng thái, chữ, thẻ trong một tin; phần sau mở tin mới", () => {
  assert.deepEqual(
    shapeOf([
      tool("s1", "search_customers", "{}"),
      tool("s2", "list_documents", "{}"),
      { text: "Để em xem." },
      tool("c1", "ui_stats", "{}"),
      tool("c2", "ui_chart", "{}"),
      tool("s3", "get_revenue", "{}"),
      { text: "Xong." },
      { text: "Hết." },
    ]),
    [
      ["Để em xem.", ["s1", "s2", "c1", "c2"]],
      ["Xong.", ["s3"]],
      ["Hết.", []],
    ],
  );
});

test("thẻ chưa trả lời vẫn có tin kết quả rỗng để không hiện nút", () => {
  const saved = toSavedReplyMessages(
    exchange([tool("form", "ui_form"), tool("done", "ui_confirm", '{"approved":true}')]),
  );
  assert.deepEqual([...(saved?.unansweredCardIds ?? [])], ["form"]);
  assert.equal(saved?.toolMessages.get("form")?.content, "");
  assert.equal(saved?.toolMessages.get("done")?.content, '{"approved":true}');
});
