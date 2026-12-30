import assert from "node:assert/strict";
import { test } from "node:test";
import { pickRecentConversationId } from "../src/features/documents/utils/ai-chat-resume.utils.ts";

const NOW = Date.parse("2026-12-29T10:00:00Z");
const quietFor = (id: string, minutes: number) => ({ id, activeAt: NOW - minutes * 60_000 });

test("cuộc gần nhất chưa quá 30 phút thì mở lại", () => {
  assert.equal(pickRecentConversationId([undefined, quietFor("latest", 0)], NOW), "latest");
  assert.equal(pickRecentConversationId([undefined, quietFor("latest", 30)], NOW), "latest");
});

test("quá 30 phút hoặc chưa có cuộc nào thì vào màn chào", () => {
  assert.equal(pickRecentConversationId([undefined, quietFor("latest", 30.1)], NOW), undefined);
  assert.equal(pickRecentConversationId([undefined, undefined], NOW), undefined);
});

test("lượt AI đang trả lời được ưu tiên, trừ khi dấu đó đã cũ", () => {
  const latest = quietFor("latest", 45);
  assert.equal(pickRecentConversationId([quietFor("running", 2), latest], NOW), "running");
  assert.equal(pickRecentConversationId([quietFor("running", 31), latest], NOW), undefined);
  assert.equal(
    pickRecentConversationId([quietFor("running", 31), quietFor("latest", 5)], NOW),
    "latest",
  );
});

test("mốc giờ không đọc được thì coi như cũ", () => {
  assert.equal(pickRecentConversationId([{ id: "running", activeAt: Number.NaN }], NOW), undefined);
});
