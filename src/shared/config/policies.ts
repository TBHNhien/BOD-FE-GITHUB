export const POLICY_CATALOG = {
  Menu: ["Dashboard", "Project", "Product", "AiAgent", "Partner"] as const,
  Aop: ["Read", "ReportRead", "Update"] as const,
  Dashboard: ["ExecutiveRead"] as const,
  Project: [
    "ReadAll",
    "Read",
    "Create",
    "Update",
    "Delete",
    "Export",
    "DocumentConfirm",
    "DocumentCorrect",
    "FinanceUpdate",
  ] as const,
  Product: ["ReadAll", "Read", "Create", "Update", "Delete"] as const,
  AiAgent: ["ReadAll", "Read", "Update"] as const,
  Partner: ["ReadAll", "Read", "Create", "Update", "Delete"] as const,
  CrmLead: ["ReadAll", "Read", "Create", "Update", "Delete", "Convert"] as const,
  CrmOpportunity: ["ReadAll", "Read", "Create", "Update", "Delete", "Close"] as const,
  CrmCustomer: ["ReadAll", "Read", "Create", "Update"] as const,
  CrmAnalytics: ["FunnelRead"] as const,
  DigitalTransformationRevenue: ["Read", "Create", "Update", "Delete"] as const,
  Industry: ["ReadAll", "Read", "Create", "Update", "Delete"] as const,
  ResourceRole: ["ReadAll", "Read", "Create", "Update", "Delete"] as const,
  OrgUnit: ["Read", "Create", "Update", "Delete"] as const,
  CompanyExpense: ["ReadAll", "Read", "Create", "Update", "Delete"] as const,
  CompanyExpenseCategory: ["ReadAll", "Read", "Create", "Update", "Delete"] as const,
  AccountingDocument: ["ReadAll", "Create", "Update", "Delete"] as const,
  MonthlyMetric: ["ReadAll", "Update"] as const,
  SaasSubscription: ["ReadAll", "Create", "Update", "Delete"] as const,
  SaasCategory: ["ReadAll", "Read", "Create", "Update", "Delete"] as const,
  Role: ["ReadAll", "Read", "Create", "Update", "Delete"] as const,
  User: ["ReadAll", "Read", "Create", "Update", "Delete"] as const,
  AuditLog: ["ReadAll", "Read"] as const,
  Ai: ["Chat"] as const,
  Document: ["ReadAll", "Read", "Create", "Update", "Delete", "Sync"] as const,
  DocumentFolder: ["ReadAll", "Create", "Update", "Delete"] as const,
} as const;

export type PolicyResource = keyof typeof POLICY_CATALOG;

export type PolicyCode = {
  [R in PolicyResource]: `${R}.${(typeof POLICY_CATALOG)[R][number]}`;
}[PolicyResource];

export const MENU_POLICY_KEYS = {
  DASHBOARD: "Menu.Dashboard",
  PROJECT: "Menu.Project",
  PRODUCT: "Menu.Product",
  AI_AGENT: "Menu.AiAgent",
  PARTNER: "Menu.Partner",
} as const satisfies Record<string, Extract<PolicyCode, `Menu.${string}`>>;

export type MenuPolicyCode = (typeof MENU_POLICY_KEYS)[keyof typeof MENU_POLICY_KEYS];

export const menuPolicies = (key: MenuPolicyCode): PolicyCode[] => [key];

export const buildPolicy = <R extends PolicyResource, A extends (typeof POLICY_CATALOG)[R][number]>(
  resource: R,
  action: A,
): `${R}.${A}` => `${resource}.${action}`;

const VIEW_ACTIONS: readonly string[] = [
  "ReadAll",
  "Read",
  "ExecutiveRead",
  "ReportRead",
  "FunnelRead",
  "Chat",
];

/**
 * Quyền xem báo cáo (phân hệ 1–6), khác với quyền nhập liệu ở Cấu Hình Hệ Thống.
 * `Aop.Read` mở màn Kế Hoạch AOP nên tính là quyền cấu hình; báo cáo AOP dùng `Aop.ReportRead`.
 */
export const isViewPolicy = (code: string): boolean =>
  code !== "Aop.Read" && VIEW_ACTIONS.includes(code.slice(code.indexOf(".") + 1));

export const writePolicies = (resource: Exclude<PolicyResource, "Menu">): PolicyCode[] =>
  POLICY_CATALOG[resource]
    .map((action) => `${resource}.${action}` as PolicyCode)
    .filter((code) => !isViewPolicy(code));

export const readPolicies = (resource: Exclude<PolicyResource, "Menu">): PolicyCode[] => {
  const actions = POLICY_CATALOG[resource] as readonly string[];
  const result: PolicyCode[] = [];
  if (actions.includes("ReadAll")) {
    result.push(`${resource}.ReadAll` as PolicyCode);
  }
  if (actions.includes("Read")) {
    result.push(`${resource}.Read` as PolicyCode);
  }
  return result;
};
