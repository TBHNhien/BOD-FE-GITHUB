import { PATHS } from "./paths";
import { readPolicies, writePolicies, type PolicyCode } from "./policies";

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
  /**
   * Bắt buộc khi `policy` cũng là quyền xem của phân hệ 1–6: cần thêm ít nhất một quyền ở đây,
   * để vai trò chỉ xem (BOD) không mở được Cấu Hình Hệ Thống.
   */
  manage?: readonly PolicyCode[];
  /** Màn chỉ xem của cùng bản ghi; người không có quyền `manage` mở link chi tiết sẽ được đưa sang đây. */
  viewDetail?: (id: string) => string;
}

const DATA_ENTRY_POLICIES: readonly PolicyCode[] = [
  ...writePolicies("CompanyExpense"),
  ...readPolicies("CompanyExpenseCategory"),
  ...writePolicies("CompanyExpenseCategory"),
  ...readPolicies("MonthlyMetric"),
  ...writePolicies("MonthlyMetric"),
  ...readPolicies("SaasSubscription"),
  ...writePolicies("SaasSubscription"),
];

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
    tabs: [
      {
        href: PATHS.ORG_CHART.ROOT,
        labelKey: "orgChart",
        policy: "OrgUnit.Read",
        manage: writePolicies("OrgUnit"),
      },
    ],
  },
  {
    key: "catalog",
    labelKey: "settingsCatalog",
    tabs: [
      {
        href: PATHS.PROJECTS.ROOT,
        labelKey: "projects",
        policy: "Project.ReadAll",
        manage: writePolicies("Project"),
        viewDetail: PATHS.PROJECT_BASE.DETAIL,
      },
      {
        href: PATHS.DX_PROJECTS.ROOT,
        labelKey: "digitalTransformProjects",
        policy: "Project.ReadAll",
        manage: writePolicies("Project"),
        viewDetail: PATHS.GOV_DX.DETAIL,
      },
      {
        href: PATHS.PRODUCTS.ROOT,
        labelKey: "products",
        policy: "Product.ReadAll",
        manage: writePolicies("Product"),
        viewDetail: PATHS.SAAS.DETAIL,
      },
      { href: PATHS.INDUSTRIES.ROOT, labelKey: "industries", policy: "Industry.ReadAll" },
      {
        href: PATHS.DX_PROVINCE_CONFIG.ROOT,
        labelKey: "digitalTransformProvinces",
        policy: "DigitalTransformationRevenue.Read",
        manage: writePolicies("DigitalTransformationRevenue"),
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
      {
        href: PATHS.LEADS.ROOT,
        labelKey: "crmLeads",
        policy: "CrmLead.ReadAll",
        manage: writePolicies("CrmLead"),
        viewDetail: PATHS.CRM.LEAD_DETAIL,
      },
      {
        href: PATHS.OPPORTUNITIES.ROOT,
        labelKey: "crmOpportunities",
        policy: "CrmOpportunity.ReadAll",
        manage: writePolicies("CrmOpportunity"),
        viewDetail: PATHS.CRM.OPPORTUNITY_DETAIL,
      },
      {
        href: PATHS.OPPORTUNITIES.CLOSED_WON,
        labelKey: "crmClosedWon",
        policy: "CrmOpportunity.ReadAll",
        manage: writePolicies("CrmOpportunity"),
      },
      { href: PATHS.CRM.CUSTOMERS, labelKey: "crmCustomers", policy: "CrmCustomer.ReadAll" },
    ],
  },
  {
    key: "dataEntry",
    labelKey: "dataEntry",
    // Menu chỉ gate được một quyền; BE vẫn chặn theo quyền riêng của từng tab.
    tabs: [
      {
        href: PATHS.DATA_ENTRY.ROOT,
        labelKey: "dataEntry",
        policy: "CompanyExpense.ReadAll",
        manage: DATA_ENTRY_POLICIES,
      },
      {
        href: PATHS.COMPANY_EXPENSES.ROOT,
        labelKey: "companyExpenses",
        policy: "CompanyExpense.ReadAll",
        manage: DATA_ENTRY_POLICIES,
      },
      {
        href: PATHS.ACCOUNTING_DOCUMENTS.ROOT,
        labelKey: "accountingDocuments",
        policy: "AccountingDocument.ReadAll",
        manage: writePolicies("AccountingDocument"),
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
      {
        href: PATHS.USER_GUIDE.ROOT,
        labelKey: "userGuide",
        policy: "CompanyExpense.ReadAll",
        manage: DATA_ENTRY_POLICIES,
      },
    ],
  },
];

export const isOnTab = (pathname: string, href: string): boolean =>
  pathname === href || pathname.startsWith(`${href}/`);

export const canOpenSettingsTab = (
  tab: SettingsTab,
  can: (policy: PolicyCode) => boolean,
): boolean => can(tab.policy) && (!tab.manage || tab.manage.some(can));

export const findSettingsTab = (pathname: string): SettingsTab | undefined =>
  SETTINGS_GROUPS.flatMap((group) => group.tabs).find((tab) => isOnTab(pathname, tab.href));

export const findSettingsGroup = (pathname: string): SettingsGroup | undefined =>
  SETTINGS_GROUPS.find((group) => group.tabs.some((tab) => isOnTab(pathname, tab.href)));
