import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

// Node không hiểu alias `@/` và import thiếu đuôi file của Next.
registerHooks({
  resolve(specifier, context, next) {
    const target = specifier.startsWith("@/")
      ? new URL(`../src/${specifier.slice(2)}`, import.meta.url).href
      : specifier;
    if (/^(file:|\.)/.test(target) && !/\.[mc]?[jt]sx?$/.test(target)) {
      const url = new URL(`${target}.ts`, context.parentURL);
      if (existsSync(fileURLToPath(url))) return next(url.href, context);
    }
    return next(target, context);
  },
});

const { POLICY_CATALOG } = await import("../src/shared/config/policies.ts");
const { canOpenSettingsTab, findSettingsTab, SETTINGS_GROUPS } =
  await import("../src/shared/config/settings-groups.ts");
const { APP_NAVIGATION, isNavItemVisible } = await import("../src/app/_config/navigation.ts");
const { groupPoliciesByArea } = await import("../src/features/roles/utils/role.policies.ts");

const codes = Object.entries(POLICY_CATALOG).flatMap(([module, actions]) =>
  actions.map((action) => `${module}.${action}`),
);
const areas = groupPoliciesByArea(
  codes.map((code, id) => ({ id, code, module: code.split(".")[0] })) as never,
);
const settingsCodes = areas.find((a) => a.key === "settings")!.policies.map((p) => p.code);
const reportCodes = codes.filter((code) => !settingsCodes.includes(code));
const settingsMenu = APP_NAVIGATION.find((item) => item.key === "settings")!;
const tabs = SETTINGS_GROUPS.flatMap((group) => group.tabs);
const canWith = (list: readonly string[]) => (policy: string) => list.includes(policy);

test("tick hết phân hệ báo cáo, để trống Cấu Hình Hệ Thống: không mở được màn cấu hình nào", () => {
  const can = canWith(reportCodes);
  assert.deepEqual(
    tabs.filter((tab) => canOpenSettingsTab(tab, can)).map((tab) => tab.href),
    [],
  );
  assert.equal(isNavItemVisible(settingsMenu, can), false);
  for (const item of APP_NAVIGATION.filter((i) => i !== settingsMenu && !i.hidden)) {
    assert.equal(isNavItemVisible(item, can), true, item.key);
  }
});

test("có đủ quyền thì mở được mọi màn cấu hình", () => {
  assert.equal(
    tabs.every((tab) => canOpenSettingsTab(tab, canWith(codes))),
    true,
  );
  assert.equal(isNavItemVisible(settingsMenu, canWith(codes)), true);
});

test("người sửa dự án chỉ mở được màn dự án", () => {
  const can = canWith(["Project.ReadAll", "Project.Read", "Project.Update", "Product.ReadAll"]);
  assert.deepEqual(
    tabs.filter((tab) => canOpenSettingsTab(tab, can)).map((tab) => tab.href),
    ["/projects", "/digital-transformation-projects"],
  );
});

test("phân hệ báo cáo chỉ có quyền xem dự án; quyền ghi nằm ở Cấu Hình Hệ Thống", () => {
  const codesOf = (key: string) => areas.find((a) => a.key === key)!.policies.map((p) => p.code);
  assert.deepEqual(codesOf("projectBase"), ["Project.ReadAll", "Project.Read"]);
  assert.equal(settingsCodes.includes("Project.Update"), true);
  assert.equal(settingsCodes.includes("Aop.Read"), true);
  assert.deepEqual(areas.flatMap((a) => a.policies.map((p) => p.code)).sort(), [...codes].sort());
});

test("link chi tiết cũ có màn chỉ xem tương ứng", () => {
  assert.equal(findSettingsTab("/projects/12")?.viewDetail?.("12"), "/project-base/12");
  assert.equal(findSettingsTab("/crm/leads/12"), undefined);
});
