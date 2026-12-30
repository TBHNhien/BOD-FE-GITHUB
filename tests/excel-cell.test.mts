import assert from "node:assert/strict";
import { test } from "node:test";
import {
  formatExcelCell,
  layoutMergedCells,
} from "../src/features/accounting-documents/utils/excel-cell.utils.ts";

const vi = (value: string | number | boolean | Date | null, format?: string, formatId?: number) =>
  formatExcelCell({ value, format, formatId }, "vi-VN");

test("số giữ đúng định dạng của ô Excel", () => {
  assert.equal(vi(2026), "2026");
  assert.equal(vi(0.1 + 0.2), "0,3");
  assert.equal(vi(1500000, undefined, 3), "1.500.000");
  assert.equal(vi(1234.5, "#,##0.00"), "1.234,50");
  assert.equal(vi(0.256, undefined, 10), "25,60%");
  assert.equal(vi(1500000, '#,##0 "đ";[Red]-#,##0 "đ"'), "1.500.000");
});

test("ngày, chữ, ô trống", () => {
  assert.equal(vi(new Date(Date.UTC(2026, 11, 30))), "30/12/2026");
  assert.equal(vi(new Date(Date.UTC(2026, 11, 30, 8, 5))), "30/12/2026 08:05");
  assert.equal(vi("00123"), "00123");
  assert.equal(vi(null), "");
  assert.equal(formatExcelCell(undefined, "vi-VN"), "");
});

test("ô gộp A1:D1 chỉ che dòng đầu, không nuốt dòng tiêu đề bên dưới", () => {
  const { spans, covered } = layoutMergedCells(
    [
      [
        [1, 1],
        [1, 4],
      ],
    ],
    3,
    4,
  );
  assert.deepEqual(spans.get("0:0"), { rowSpan: 1, colSpan: 4 });
  assert.deepEqual([...covered], ["0:1", "0:2", "0:3"]);
});
