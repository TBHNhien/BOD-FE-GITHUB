import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ORG_UNIT_FORM_DEFAULTS,
  toCreateOrgUnitPayload,
  toUpdateOrgUnitPayload,
} from "../src/features/org-chart/schemas/org-unit.schema.ts";

test("sửa đơn vị giữ nguyên quân số đang lưu, tạo mới bắt đầu từ 0", () => {
  const values = { ...ORG_UNIT_FORM_DEFAULTS, name: "Dự án" };
  assert.equal(toUpdateOrgUnitPayload(values, 14).headcount, 14);
  assert.equal(toCreateOrgUnitPayload(values).headcount, 0);
});
