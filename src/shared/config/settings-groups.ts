import { PATHS } from "./paths";
import type { PolicyCode } from "./policies";

export type SettingsTabLabelKey =
  | "orgChart"
  | "workflows"
  | "users"
  | "roles"
  | "industries"
  | "saasCategories"
  | "projects"
  | "products"
  | "companyExpenses"
  | "partners"
  | "dataEntry"
  | "digitalTransformRevenue"
  | "accountingDocuments"
  | "audits"
  | "userGuide";

export type SettingsGroupLabelKey =
  | "settingsOrg"
  | "settingsWorkflow"
  | "settingsAccess"
  | "settingsCatalog"
  | "dataEntry"
  | "settingsAudit"
  | "userGuide";

export interface SettingsTab {
  href: string;
  labelKey: SettingsTabLabelKey;
  policy: PolicyCode;
}

export interface SettingsGroup {
  key: string;
  labelKey: SettingsGroupLabelKey;
  tabs: readonly SettingsTab[];
}

/**
 * Phân hệ 7 — Cấu hình hệ thống, chia menu con theo ảnh sếp (7.2 / 7.3 / 7.6).
 * Mỗi nhóm = 1 menu con trên sidebar; các màn trong nhóm hiện thành tab ở đầu trang.
 * Chưa có màn: 7.1 Tổ chức & Org Chart, 7.4 Workflow & Phê duyệt, 7.5 Tích hợp & Quản trị dữ liệu.
 */
export const SETTINGS_GROUPS: readonly SettingsGroup[] = [
  {
    key: "org",
    labelKey: "settingsOrg",
    tabs: [{ href: PATHS.ORG_CHART.ROOT, labelKey: "orgChart", policy: "OrgUnit.Read" }],
  },
  {
    key: "catalog",
    labelKey: "settingsCatalog",
    tabs: [
      { href: PATHS.INDUSTRIES.ROOT, labelKey: "industries", policy: "Industry.ReadAll" },
      {
        href: PATHS.SAAS_CATEGORIES.ROOT,
        labelKey: "saasCategories",
        policy: "SaasCategory.ReadAll",
      },
      { href: PATHS.PROJECTS.ROOT, labelKey: "projects", policy: "Project.ReadAll" },
      { href: PATHS.PRODUCTS.ROOT, labelKey: "products", policy: "Product.ReadAll" },
      {
        href: PATHS.COMPANY_EXPENSES.ROOT,
        labelKey: "companyExpenses",
        policy: "CompanyExpense.ReadAll",
      },
      { href: PATHS.PARTNERS.ROOT, labelKey: "partners", policy: "Partner.ReadAll" },
    ],
  },
  {
    key: "dataEntry",
    labelKey: "dataEntry",
    // Menu chỉ gate được một quyền; BE vẫn chặn theo quyền riêng của từng tab.
    tabs: [
      { href: PATHS.DATA_ENTRY.ROOT, labelKey: "dataEntry", policy: "CompanyExpense.ReadAll" },
      {
        href: PATHS.DIGITAL_TRANSFORMATION_REVENUES.ROOT,
        labelKey: "digitalTransformRevenue",
        policy: "DigitalTransformationRevenue.Read",
      },
      {
        href: PATHS.ACCOUNTING_DOCUMENTS.ROOT,
        labelKey: "accountingDocuments",
        policy: "AccountingDocument.ReadAll",
      },
    ],
  },
  {
    key: "workflow",
    labelKey: "settingsWorkflow",
    // shortcut: BE chưa có policy Workflow — tạm gate theo Role.ReadAll.
    tabs: [{ href: PATHS.APPROVAL_WORKFLOWS.ROOT, labelKey: "workflows", policy: "Role.ReadAll" }],
  },
  {
    key: "audit",
    labelKey: "settingsAudit",
    tabs: [{ href: PATHS.AUDITS.ROOT, labelKey: "audits", policy: "AuditLog.ReadAll" }],
  },
  {
    // Đặt cuối menu Cấu hình hệ thống theo yêu cầu.
    key: "access",
    labelKey: "settingsAccess",
    tabs: [
      { href: PATHS.USERS.ROOT, labelKey: "users", policy: "User.ReadAll" },
      { href: PATHS.ROLES.ROOT, labelKey: "roles", policy: "Role.ReadAll" },
    ],
  },
  {
    // Mục cuối Cấu Hình Hệ Thống. Hướng dẫn nhập liệu nên gate cùng quyền với màn Nhập số liệu.
    key: "guide",
    labelKey: "userGuide",
    tabs: [
      { href: PATHS.USER_GUIDE.ROOT, labelKey: "userGuide", policy: "CompanyExpense.ReadAll" },
    ],
  },
];

export const isOnTab = (pathname: string, href: string): boolean =>
  pathname === href || pathname.startsWith(`${href}/`);

export const findSettingsGroup = (pathname: string): SettingsGroup | undefined =>
  SETTINGS_GROUPS.find((group) => group.tabs.some((tab) => isOnTab(pathname, tab.href)));
