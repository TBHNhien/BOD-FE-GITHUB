import type { AuthUser, DemoRoleKey } from "@/shared/auth/auth.types";
import type { PolicyCode } from "@/shared/config/policies";

const VIEWER_POLICIES: PolicyCode[] = [
  "Menu.Dashboard",
  "Menu.Project",
  "Menu.Product",
  "Menu.AiAgent",
  "Menu.Partner",
  "Dashboard.Read",
  "Project.ReadAll",
  "Project.Read",
  "Product.ReadAll",
  "Product.Read",
  "AiAgent.ReadAll",
  "AiAgent.Read",
  "Partner.ReadAll",
  "Partner.Read",
];

const BOD_POLICIES: PolicyCode[] = [
  ...VIEWER_POLICIES,
  "Project.Create",
  "Project.Update",
  "Project.Delete",
  "Project.Export",
  "Product.Create",
  "Product.Update",
  "Product.Delete",
  "AiAgent.Update",
  "Partner.Create",
  "Partner.Update",
];

export const buildDemoUser = (roleKey: DemoRoleKey): AuthUser => {
  if (roleKey === "viewer") {
    return {
      id: "usr-02",
      username: "khoa.nguyen",
      fullName: "Nguyễn Minh Khoa",
      initials: "MK",
      email: "khoa.nguyen@mebisoft.vn",
      roleName: "Chuyên viên phân tích",
      roleKey: "viewer",
      isSuperAdmin: false,
      allowedPolicyCodes: VIEWER_POLICIES,
      authSource: "mock",
    };
  }

  return {
    id: "usr-01",
    username: "thinh.truong",
    fullName: "Trương Ngọc Thịnh",
    initials: "TT",
    email: "thinh.truong@mebisoft.vn",
    roleName: "Ban điều hành",
    roleKey: "bod",
    isSuperAdmin: true,
    allowedPolicyCodes: BOD_POLICIES,
    authSource: "mock",
  };
};
