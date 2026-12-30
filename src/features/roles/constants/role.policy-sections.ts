/**
 * Cây phân quyền = cây sidebar: Phân hệ (menu cha) → Màn (menu con) → nhóm quyền BE (`module`).
 * Thứ tự phân hệ và màn đúng thứ tự trên sidebar (APP_NAVIGATION + SETTINGS_GROUPS).
 * Module có mặt ở cả hai nơi được tách: quyền xem (`isViewPolicy`) ở phân hệ báo cáo, còn lại ở
 * Cấu Hình Hệ Thống. Module chỉ nằm một nơi thì hiện đủ quyền ở đó.
 * Module BE không nằm trong cây → phân hệ "Khác" cuối danh sách.
 */
export type PolicyAreaKey =
  "financeAccounting" | "projectBase" | "saas" | "documents" | "crm" | "settings";

export type PolicyAreaIcon = "landmark" | "folder" | "layers" | "file" | "handshake" | "settings";

export interface PolicyScreenDef {
  /** Khóa `roles.policies.screens.*`. */
  key: string;
  /** Mã nhóm quyền BE (`module`), theo thứ tự hiển thị. Rỗng = màn chưa có quyền riêng. */
  modules: readonly string[];
}

export interface PolicyAreaDef {
  /** Trùng khóa `nav.*` của menu cha trên sidebar. */
  key: PolicyAreaKey;
  icon: PolicyAreaIcon;
  screens: readonly PolicyScreenDef[];
}

export const POLICY_AREAS: readonly PolicyAreaDef[] = [
  {
    key: "financeAccounting",
    icon: "landmark",
    screens: [
      { key: "dashboards", modules: ["Dashboard", "CompanyExpense", "AccountingDocument"] },
      { key: "hr", modules: ["Hr", "OrgUnit"] },
      { key: "general", modules: ["DigitalTransformationRevenue"] },
      { key: "aop", modules: ["Aop"] },
    ],
  },
  {
    key: "projectBase",
    icon: "folder",
    screens: [{ key: "projects", modules: ["Project"] }],
  },
  {
    key: "saas",
    icon: "layers",
    screens: [
      { key: "products", modules: ["Product", "SaasCategory"] },
      { key: "aiAgents", modules: ["AiAgent"] },
    ],
  },
  {
    key: "documents",
    icon: "file",
    screens: [
      { key: "documents", modules: ["Document"] },
      { key: "documentsAi", modules: ["Ai"] },
    ],
  },
  {
    key: "crm",
    icon: "handshake",
    screens: [
      { key: "crmOverview", modules: ["CrmAnalytics"] },
      { key: "crmLeads", modules: ["CrmLead"] },
      { key: "crmOpportunities", modules: ["CrmOpportunity"] },
      { key: "crmPartners", modules: ["Partner"] },
    ],
  },
  {
    key: "settings",
    icon: "settings",
    screens: [
      { key: "settingsOrg", modules: ["OrgUnit", "Hr"] },
      {
        key: "settingsCatalog",
        modules: [
          "Project",
          "Product",
          "SaasCategory",
          "Industry",
          "DigitalTransformationRevenue",
          "ResourceRole",
        ],
      },
      // Hồ sơ khách hàng (/crm/customers) chỉ có ở Cấu Hình Hệ Thống nên cả quyền xem cũng nằm đây.
      {
        key: "settingsCrm",
        modules: ["CrmLead", "CrmOpportunity", "CrmCustomer", "Partner"],
      },
      {
        key: "dataEntry",
        modules: [
          "MonthlyMetric",
          "CompanyExpenseCategory",
          "CompanyExpense",
          "SaasSubscription",
          "AccountingDocument",
          // Mở màn Quản lý tài liệu (Nhập Số Liệu); BOD Sales chỉ cần Document.ReadAll.
          "DocumentFolder",
          "Document",
        ],
      },
      { key: "aopPlans", modules: ["Aop"] },
      // shortcut: BE chưa có Workflow.* — màn đang mở theo quyền Role.ReadAll.
      { key: "settingsWorkflow", modules: [] },
      { key: "settingsAudit", modules: ["AuditLog", "Setting", "Menu"] },
      { key: "settingsAccess", modules: ["User", "UserGroup", "Role"] },
    ],
  },
];

/** Thứ tự thao tác trong một nhóm quyền: xem → thêm/sửa/xoá → nghiệp vụ riêng. */
export const POLICY_ACTION_ORDER: readonly string[] = [
  "ReadAll",
  "Read",
  "Create",
  "Update",
  "Delete",
  "Export",
  "ExecutiveRead",
  "ReportRead",
  "Approve",
  "Convert",
  "Close",
  "Sync",
  "FunnelRead",
  "DocumentConfirm",
  "DocumentCorrect",
  "FinanceUpdate",
  "Chat",
];
