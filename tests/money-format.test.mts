import assert from "node:assert/strict";
import { test } from "node:test";
import { formatVndCompact, formatVndReadable } from "../src/shared/utils/format.utils.ts";

test("tỷ và triệu đều giữ tối đa 3 chữ số thập phân, bỏ số 0 thừa", () => {
  assert.equal(formatVndCompact(2_000_000), "2 triệu");
  assert.equal(formatVndCompact(2_450_000), "2,45 triệu");
  assert.equal(formatVndCompact(1_234_567), "1,235 triệu");
  assert.equal(formatVndCompact(500_000_000), "500 triệu");
  assert.equal(formatVndCompact(1_250_500_000), "1,251 tỷ");
  assert.equal(formatVndCompact(500_000), "500.000 đ");
  assert.equal(formatVndCompact(null), "0 đ");
  assert.equal(formatVndReadable("2455000"), "2,455 triệu đồng");
});
