import { PATHS } from "./paths";
import type { PolicyCode } from "./policies";

export type SettingsTabLabelKey =
  | "orgChart"
  | "workflows"
  | "users"
  | "roles"
  | "industries"
  | "resourceRoles"
  | "saasCategories"
  | "projects"
  | "products"
  | "companyExpenses"
  | "dataEntry"
  | "aopPlans"
  | "digitalTransformProjects"
  | "digitalTransformProvinces"
  | "accountingDocuments"
  | "documentLibrary"
  | "crmLeads"
  | "crmOpportunities"
  | "crmClosedWon"
  | "crmCustomers"
  | "audits"
  | "userGuide";

export type SettingsGroupLabelKey =
  | "settingsOrg"
  | "settingsWorkflow"
  | "settingsAccess"
  | "settingsCatalog"
  | "settingsCrm"
  | "dataEntry"
  | "aopPlans"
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
 * Phân hệ 7 — Cấu Hình Hệ Thống (nhập liệu & CRUD danh mục, tách khỏi báo cáo BOD phân hệ 1–6).
 * Mỗi nhóm = 1 menu con trên sidebar; các màn trong nhóm hiện thành tab ở đầu trang.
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
      { href: PATHS.PROJECTS.ROOT, labelKey: "projects", policy: "Project.ReadAll" },
      {
        href: PATHS.DX_PROJECTS.ROOT,
        labelKey: "digitalTransformProjects",
        policy: "Project.ReadAll",
      },
      { href: PATHS.PRODUCTS.ROOT, labelKey: "products", policy: "Product.ReadAll" },
      { href: PATHS.INDUSTRIES.ROOT, labelKey: "industries", policy: "Industry.ReadAll" },
      {
        href: PATHS.DX_PROVINCE_CONFIG.ROOT,
        labelKey: "digitalTransformProvinces",
        policy: "DigitalTransformationRevenue.Read",
      },
      {
        href: PATHS.RESOURCE_ROLES.ROOT,
        labelKey: "resourceRoles",
        policy: "ResourceRole.ReadAll",
      },
    ],
  },
  {
    // Toàn bộ màn CRUD của Phân hệ 6 (Lead → Opty → Customer) gom về Cấu Hình Hệ Thống.
    key: "crm",
    labelKey: "settingsCrm",
    tabs: [
      { href: PATHS.LEADS.ROOT, labelKey: "crmLeads", policy: "CrmLead.ReadAll" },
      {
        href: PATHS.OPPORTUNITIES.ROOT,
        labelKey: "crmOpportunities",
        policy: "CrmOpportunity.ReadAll",
      },
      {
        href: PATHS.OPPORTUNITIES.CLOSED_WON,
        labelKey: "crmClosedWon",
        policy: "CrmOpportunity.ReadAll",
      },
      { href: PATHS.CRM.CUSTOMERS, labelKey: "crmCustomers", policy: "CrmCustomer.ReadAll" },
    ],
  },
  {
    key: "dataEntry",
    labelKey: "dataEntry",
    // Menu chỉ gate được một quyền; BE vẫn chặn theo quyền riêng của từng tab.
    tabs: [
      { href: PATHS.DATA_ENTRY.ROOT, labelKey: "dataEntry", policy: "CompanyExpense.ReadAll" },
      {
        href: PATHS.COMPANY_EXPENSES.ROOT,
        labelKey: "companyExpenses",
        policy: "CompanyExpense.ReadAll",
      },
      {
        href: PATHS.ACCOUNTING_DOCUMENTS.ROOT,
        labelKey: "accountingDocuments",
        policy: "AccountingDocument.ReadAll",
      },
      {
        href: PATHS.DOCUMENT_LIBRARY.ROOT,
        labelKey: "documentLibrary",
        // Tách khỏi BOD Sales (Document.ReadAll): chỉ role được tick Thư mục tài liệu mới thấy màn quản lý.
        policy: "DocumentFolder.ReadAll",
      },
    ],
  },
  {
    key: "aopPlans",
    labelKey: "aopPlans",
    tabs: [{ href: PATHS.AOP_PLANS.ROOT, labelKey: "aopPlans", policy: "Aop.Read" }],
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
