import assert from "node:assert/strict";
import { test } from "node:test";
import {
  calcDeltaPercent,
  calcRatioPercent,
  pickStock,
  resolvePeriod,
  sumFlow,
} from "../src/app/api/_mock-db/overview/entry-rollup.ts";

test("flow: tổng các tháng đã nhập, không tháng nào nhập thì null (khác 0)", () => {
  assert.equal(sumFlow([100, 200, 300]).total, 600);
  assert.equal(sumFlow([100, null, 300]).total, 400);
  assert.equal(sumFlow([100, null, 300]).status, "partial");
  assert.equal(sumFlow([null, null, null]).total, null);
  assert.equal(sumFlow([null, null, null]).status, "none");
  assert.equal(sumFlow([0, 0, 0]).total, 0);
});

test("quý = 3 tháng, năm = 12 tháng, kỳ trước đúng", () => {
  const q = resolvePeriod({ period: "quarter", year: 2026, quarter: 4, todayIso: "2026-12-03" });
  assert.deepEqual(q.months, ["2026-10", "2026-11", "2026-12"]);
  assert.equal(q.fromDate, "2026-10-01");
  assert.equal(q.toDate, "2026-12-31");
  assert.deepEqual(q.previous.months, ["2026-07", "2026-08", "2026-09"]);

  const q1 = resolvePeriod({ period: "quarter", year: 2026, quarter: 1, todayIso: "2026-12-03" });
  assert.deepEqual(q1.previous.months, ["2025-10", "2025-11", "2025-12"]);

  const y = resolvePeriod({ period: "year", year: 2026, todayIso: "2026-12-03" });
  assert.equal(y.months.length, 12);
  assert.equal(y.previous.year, 2025);
});

test("tỷ lệ tính lại từ tổng, không trung bình các tỷ lệ tháng", () => {
  // Doanh thu 1,0 / 0,2 / 1,8 và lợi nhuận 0,5 / 0 / 0,9: quý = 1,4 / 3,0 = 46,7% (trung bình tỷ lệ sẽ là 33,3%).
  const revenue = sumFlow([1, 0.2, 1.8]).total;
  const profit = sumFlow([0.5, 0, 0.9]).total;
  assert.equal(calcRatioPercent(profit, revenue), 46.7);
  assert.equal(calcRatioPercent(1, 0), null);
  assert.equal(calcRatioPercent(null, 5), null);
});

test("tồn: lấy tháng cuối có dữ liệu ≤ cuối kỳ", () => {
  const records = { "2026-09": { v: 1 }, "2026-11": { v: 2 }, "2027-01": { v: 9 } };
  const pick = pickStock(["2026-10", "2026-11", "2026-12"], records, () => true);
  assert.equal(pick.record?.v, 2);
  assert.equal(pick.month, "2026-11");
  assert.equal(pick.status, "partial");

  const none = pickStock(["2026-01", "2026-02", "2026-03"], {}, () => true);
  assert.equal(none.record, null);
  assert.equal(none.status, "none");

  const full = pickStock(["2026-10", "2026-11", "2026-12"], { "2026-12": { v: 3 } }, () => true);
  assert.equal(full.status, "actual");
});

test("so sánh: kỳ trước trống hoặc bằng 0 thì null, không trả 0", () => {
  assert.equal(calcDeltaPercent(120, 100), 20);
  assert.equal(calcDeltaPercent(100, null), null);
  assert.equal(calcDeltaPercent(100, 0), null);
  assert.equal(calcDeltaPercent(null, 100), null);
});
