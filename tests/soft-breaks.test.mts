import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizeSoftBreaks } from "../src/features/documents/utils/soft-breaks.utils.ts";

test("ngắt dòng mềm của Word, PowerPoint thành xuống dòng thường", () => {
  assert.equal(normalizeSoftBreaks("tiềm\vnăng"), "tiềm\nnăng");
  assert.equal(normalizeSoftBreaks("đánh\u2028giá\u2029xong"), "đánh\ngiá\nxong");
});

test("CRLF chỉ thành một dòng mới", () => {
  assert.equal(normalizeSoftBreaks("a\r\nb\rc\nd"), "a\nb\nc\nd");
});

test("không đổi văn bản bình thường, tab và khoảng trắng", () => {
  const text = "Khách hàng:\n\t- Anh Nam  (Chuỗi Bán lẻ C)";
  assert.equal(normalizeSoftBreaks(text), text);
});
