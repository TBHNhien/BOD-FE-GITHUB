/**
 * Thứ tự nhóm quyền trên ma trận = thứ tự sidebar (APP_NAVIGATION + SETTINGS_GROUPS).
 * Module không nằm trong danh sách → nhóm "Khác" cuối bảng.
 */
export type PolicySidebarNavKey =
  | "financeAccounting"
  | "projectBase"
  | "saas"
  | "documents"
  | "crm"
  | "settingsOrg"
  | "settingsAccess"
  | "settingsCatalog"
  | "dataEntry"
  | "settingsWorkflow"
  | "settingsAudit";

export interface PolicySidebarSectionDef {
  key: string;
  /** Khóa `nav.*` — null = nhãn "Khác" trong roles.policies. */
  navKey: PolicySidebarNavKey | null;
  modules: readonly string[];
}

export const POLICY_SIDEBAR_SECTIONS: readonly PolicySidebarSectionDef[] = [
  {
    key: "financeAccounting",
    navKey: "financeAccounting",
    modules: ["Dashboard", "Hr", "DigitalTransformationRevenue"],
  },
  {
    key: "projectBase",
    navKey: "projectBase",
    modules: ["Project"],
  },
  {
    key: "saas",
    navKey: "saas",
    modules: ["Product", "AiAgent"],
  },
  {
    key: "documents",
    navKey: "documents",
    // shortcut: BE chưa có Document.* — giữ slot để sau này gắn quyền.
    modules: [],
  },
  {
    key: "crm",
    navKey: "crm",
    modules: ["CrmLead", "CrmOpportunity", "CrmCustomer", "CrmAnalytics", "Partner"],
  },
  {
    key: "settingsOrg",
    navKey: "settingsOrg",
    modules: ["OrgUnit"],
  },
  {
    key: "settingsAccess",
    navKey: "settingsAccess",
    modules: ["User", "UserGroup", "Role"],
  },
  {
    key: "settingsCatalog",
    navKey: "settingsCatalog",
    modules: ["Industry", "CompanyExpense", "CompanyExpenseCategory"],
  },
  {
    key: "dataEntry",
    navKey: "dataEntry",
    modules: ["MonthlyMetric", "PlannedExpense", "PaymentMilestone", "SaasSubscription"],
  },
  {
    key: "settingsWorkflow",
    navKey: "settingsWorkflow",
    // shortcut: BE chưa có Workflow.* — slot trống cho tới khi BE cấp quyền riêng.
    modules: [],
  },
  {
    key: "settingsAudit",
    navKey: "settingsAudit",
    modules: ["AuditLog", "Setting", "Menu"],
  },
];

export const POLICY_MODULE_SECTION_INDEX: ReadonlyMap<string, number> = (() => {
  const map = new Map<string, number>();
  POLICY_SIDEBAR_SECTIONS.forEach((section, sectionIndex) => {
    section.modules.forEach((module, moduleIndex) => {
      map.set(module, sectionIndex * 100 + moduleIndex);
    });
  });
  return map;
})();
