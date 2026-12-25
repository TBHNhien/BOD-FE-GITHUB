import assert from "node:assert/strict";
import { test } from "node:test";
import { calculatePnlBreakdown } from "../src/features/dashboard/utils/pnl-donut.utils.ts";

test("lãi: chia theo Doanh thu, Chi phí + Thuế + Lãi = 100%", () => {
  const r = calculatePnlBreakdown(15_000, 9_000);
  assert.deepEqual(r, { tax: 1_200, profitAfterTax: 4_800, isLoss: false, shareBase: 15_000 });
  assert.equal(9_000 + r.tax + r.profitAfterTax, r.shareBase);
});

test("có thuế BE trả thì dùng đúng số đó", () => {
  const r = calculatePnlBreakdown(24_424, 24_110, 62.8);
  assert.equal(r.tax, 62.8);
  assert.equal(r.profitAfterTax, 314 - 62.8);
  assert.equal(calculatePnlBreakdown(9_424, 15_110, 0).profitAfterTax, -5_686);
});

test("thuế BE lớn hơn lãi trước thuế: lợi nhuận âm, vẫn chia theo Doanh thu", () => {
  const r = calculatePnlBreakdown(1_000, 900, 300);
  assert.deepEqual(r, { tax: 300, profitAfterTax: -200, isLoss: false, shareBase: 1_000 });
});

test("lỗ: chia theo Doanh thu + Chi phí, không phát sinh thuế", () => {
  const r = calculatePnlBreakdown(9_424, 15_110);
  assert.deepEqual(r, { tax: 0, profitAfterTax: -5_686, isLoss: true, shareBase: 24_534 });
});

test("hòa vốn hoặc chưa có số liệu: không lãi, không lỗ, không thuế", () => {
  assert.deepEqual(calculatePnlBreakdown(0, 0), {
    tax: 0,
    profitAfterTax: 0,
    isLoss: false,
    shareBase: 0,
  });
  assert.equal(calculatePnlBreakdown(500, 500).profitAfterTax, 0);
});
