import assert from "node:assert/strict";
import { test } from "node:test";
import { isCommissionCategory } from "../src/features/company-expenses/utils/commission-category.ts";

test("nhận ra nhóm Hoa hồng dù mã sinh theo tên, không bắt nhầm nhóm khác", () => {
  assert.equal(isCommissionCategory({ code: "HOA-HONG", name: "Hoa Hồng" }), true);
  assert.equal(isCommissionCategory({ code: "HOA_HONG-2", name: "Khác" }), true);
  assert.equal(isCommissionCategory({ code: "commission", name: "Sales" }), true);
  assert.equal(isCommissionCategory({ code: "X1", name: " Hoa hồng bán hàng" }), true);
  assert.equal(isCommissionCategory({ code: "EQUIPMENT_IOT", name: "Thiết bị & IoT" }), false);
  assert.equal(isCommissionCategory({ code: "OTHER", name: "Khác" }), false);
});
