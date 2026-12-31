const companyContactRoutes = {
  LIST: (scope: "customer" | "partner", id: string | number) =>
    scope === "customer" ? `/api/crm/customers/${id}/contacts` : `/api/partners/${id}/contacts`,
  DETAIL: (scope: "customer" | "partner", id: string | number, contactId: string | number) =>
    scope === "customer"
      ? `/api/crm/customers/${id}/contacts/${contactId}`
      : `/api/partners/${id}/contacts/${contactId}`,
};

/** Đường dẫn nội bộ trên Next.js FE / BFF (trình duyệt gọi vào đây). */
export const ApiRouters = {
  AOP: {
    ROOT: "/api/aop",
    LOOKUPS: "/api/aop/lookups",
    PLAN: "/api/aop/plans",
    REPORT: "/api/aop/report",
    SAVE: (year: number) => `/api/aop/plans/${year}`,
    DOCUMENTS: (year: number) => `/api/aop/plans/${year}/documents`,
    MONTH_DOCUMENTS: (year: number, month: number) =>
      `/api/aop/plans/${year}/months/${month}/documents`,
    UPLOAD: (year: number, month: number) =>
      `/api/aop/plans/${year}/months/${month}/document-files`,
    DOCUMENT: (year: number, id: number) => `/api/aop/plans/${year}/documents/${id}`,
    FILE: (year: number, id: number) => `/api/aop/plans/${year}/document-files/${id}/download`,
  },
  COMPANY_CONTACTS: companyContactRoutes,
  ACCOUNTING_DOCUMENTS: {
    ROOT: "/api/accounting-documents",
    DETAIL: (id: string | number) => `/api/accounting-documents/${id}`,
    FILE: (id: string | number) => `/api/accounting-documents/${id}/file`,
    CATEGORIES: "/api/accounting-document-categories",
    CATEGORY: (id: string | number) => `/api/accounting-document-categories/${id}`,
    /** Điều Hành (quyền `Dashboard.ExecutiveRead`). */
    EXECUTIVE: "/api/dashboard/executive/accounting-documents",
    EXECUTIVE_FILE: (id: string | number) =>
      `/api/dashboard/executive/accounting-documents/${id}/file`,
  },
  AUTH: {
    LOGIN: "/api/auth/login",
    LOGOUT: "/api/auth/logout",
    REFRESH: "/api/auth/refresh",
    ME: "/api/auth/me",
    CHANGE_PASSWORD: "/api/auth/change-password",
  },
  LOCALE: {
    SET: "/api/locale",
  },
  USERS: {
    ROOT: "/api/users",
    DETAIL: (id: string | number) => `/api/users/${id}`,
    AI_PERMISSIONS: (id: string | number) => `/api/users/${id}/ai-permissions`,
    AVATAR: (id: string | number) => `/api/users/${id}/avatar`,
    RESET_PASSWORD: (id: string | number) => `/api/users/${id}/reset-password`,
    OPTIONS: "/api/users/options",
  },
  DASHBOARD: {
    OVERVIEW: "/api/dashboard/executive/overview",
    PORTFOLIO: "/api/dashboard/executive/portfolio",
    CUSTOMER_SEGMENTS: "/api/dashboard/executive/customer-segments",
    /** 12 tháng nhập tay (tổng + dự án), quyền xem dashboard: 1.1 Doanh Thu Và Chi Phí, Phân hệ 2 biểu đồ dự án. */
    REVENUE_COST_MONTHS: "/api/dashboard/executive/revenue-cost-months",
  },
  /** Phân hệ 1.x — BE chưa có API: toàn bộ đang trỏ về BFF mock `/api/mock/overview/*`. Khi BE xong đổi sang `/api/overview/*`. */
  OVERVIEW: {
    /** Số nhập tay của màn 1.1 — BFF gọi BE `/api/v1/dashboard/executive/manual-entries`. */
    EXECUTIVE_EXTRA: "/api/dashboard/executive/manual-entries",
    HR: "/api/mock/overview/hr",
    GENERAL: "/api/mock/overview/general",
  },
  PROJECT_BASE: {
    PORTFOLIO: "/api/mock/project-base/portfolio",
  },
  PROJECTS: {
    ROOT: "/api/projects",
    DASHBOARD: "/api/projects/dashboard",
    DETAIL: (id: string | number) => `/api/projects/${id}`,
    STATUS: (id: string | number) => `/api/projects/${id}/status`,
    LOOKUPS: "/api/projects/lookups",
    CUSTOMER_CONTACTS: (id: string | number) => `/api/projects/customers/${id}/contacts`,
    STATUS_COUNTS: "/api/projects/status-counts",
    OVERVIEW: (id: string | number) => `/api/projects/${id}/overview`,
    PHASE_MILESTONES: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/milestones`,
    CONTRACT: (id: string | number) => `/api/projects/${id}/contract`,
    CONTRACT_SIGN: (id: string | number) => `/api/projects/${id}/contract/sign`,
    CONTRACT_CORRECTIONS: (id: string | number) => `/api/projects/${id}/contract/corrections`,
    CONTRACT_STATUS: (id: string | number) => `/api/projects/${id}/contract/status`,
    CONTRACT_TERMS: (id: string | number) => `/api/projects/${id}/contract/terms`,
    CONTRACT_FILES: (id: string | number, fileId: string | number) =>
      `/api/projects/${id}/contract/files/${fileId}`,
    ADDENDA: (id: string | number) => `/api/projects/${id}/contract/addenda`,
    ADDENDUM: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}`,
    ADDENDUM_SIGN_PREVIEW: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/sign-preview`,
    ADDENDUM_SIGN: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/sign`,
    ADDENDUM_SUBMIT: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/submit`,
    ADDENDUM_CANCEL: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/cancel`,
    ADDENDUM_RETURN_TO_DRAFT: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/return-to-draft`,
    ADDENDUM_VOID: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/void`,
    ADDENDUM_REPLACEMENT_DRAFTS: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/replacement-drafts`,
    ADDENDUM_FILES: (id: string | number, addendumId: string | number, fileId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/files/${fileId}`,
    PHASES: (id: string | number) => `/api/projects/${id}/phases`,
    PHASE: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}`,
    PHASE_CONTRACT_VALUE_CHECK: (id: string | number) =>
      `/api/projects/${id}/phases/contract-value-check`,
    PHASE_ALLOCATIONS: (id: string | number) => `/api/projects/${id}/phase-allocations`,
    PHASE_ACCEPT: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/accept`,
    PHASE_REOPEN_ACCEPTANCE: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/reopen-acceptance`,
    PHASE_FINANCES: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/finances`,
    PHASE_FINANCE_LATEST: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/finances/latest`,
    PHASE_FINANCE_UPDATES: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/finance-updates`,
    PHASE_DOSSIER: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/dossier`,
    SOWS: (id: string | number) => `/api/projects/${id}/sows`,
    SOW: (id: string | number, sowId: string | number) => `/api/projects/${id}/sows/${sowId}`,
    SOW_VERSIONS: (id: string | number, sowId: string | number) =>
      `/api/projects/${id}/sows/${sowId}/versions`,
    SOW_VERSION: (id: string | number, sowId: string | number, versionId: string | number) =>
      `/api/projects/${id}/sows/${sowId}/versions/${versionId}`,
    SOW_VERSION_CONFIRM: (
      id: string | number,
      sowId: string | number,
      versionId: string | number,
    ) => `/api/projects/${id}/sows/${sowId}/versions/${versionId}/confirm`,
    SOW_VERSION_SUBMIT: (id: string | number, sowId: string | number, versionId: string | number) =>
      `/api/projects/${id}/sows/${sowId}/versions/${versionId}/submit`,
    SOW_VERSION_CANCEL: (id: string | number, sowId: string | number, versionId: string | number) =>
      `/api/projects/${id}/sows/${sowId}/versions/${versionId}/cancel`,
    SOW_VERSION_RETURN_TO_DRAFT: (
      id: string | number,
      sowId: string | number,
      versionId: string | number,
    ) => `/api/projects/${id}/sows/${sowId}/versions/${versionId}/return-to-draft`,
    SOW_VERSION_VOID: (id: string | number, sowId: string | number, versionId: string | number) =>
      `/api/projects/${id}/sows/${sowId}/versions/${versionId}/void`,
    SOW_VERSION_FILES: (
      id: string | number,
      sowId: string | number,
      versionId: string | number,
      fileId: string | number,
    ) => `/api/projects/${id}/sows/${sowId}/versions/${versionId}/files/${fileId}`,
    ACCEPTANCES: (id: string | number) => `/api/projects/${id}/acceptances`,
    ACCEPTANCE: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}`,
    ACCEPTANCE_SIGN_PREVIEW: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}/sign-preview`,
    ACCEPTANCE_SIGN: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}/sign`,
    ACCEPTANCE_SUBMIT: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}/submit`,
    ACCEPTANCE_CANCEL: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}/cancel`,
    ACCEPTANCE_RETURN_TO_DRAFT: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}/return-to-draft`,
    ACCEPTANCE_VOID: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}/void`,
    ACCEPTANCE_REPLACEMENT_DRAFTS: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}/replacement-drafts`,
    ACCEPTANCE_FILES: (
      id: string | number,
      acceptanceId: string | number,
      fileId: string | number,
    ) => `/api/projects/${id}/acceptances/${acceptanceId}/files/${fileId}`,
    DOCUMENTS: (id: string | number) => `/api/projects/${id}/documents`,
    DOCUMENT: (id: string | number, documentId: string | number) =>
      `/api/projects/${id}/documents/${documentId}`,
    DOCUMENT_FILES: (id: string | number) => `/api/projects/${id}/document-files`,
    DOCUMENT_FILE_DOWNLOAD: (id: string | number, fileId: string | number) =>
      `/api/projects/${id}/document-files/${fileId}/download`,
    FINANCES: (id: string | number) => `/api/projects/${id}/finances`,
    FINANCE_LATEST: (id: string | number) => `/api/projects/${id}/finances/latest`,
    FINANCIAL_DETAILS: (id: string | number) => `/api/projects/${id}/financial-details`,
    PROGRESS_REPORTS: (id: string | number) => `/api/projects/${id}/progress-reports`,
    PRODUCTS: (id: string | number) => `/api/projects/${id}/products`,
    SAAS_SUBSCRIPTIONS: (id: string | number) => `/api/projects/${id}/saas-subscriptions`,
    PARTNERS: (id: string | number) => `/api/projects/${id}/partners`,
    LOGO: (id: string | number) => `/api/projects/${id}/logo`,
  },
  PRODUCTS: {
    ROOT: "/api/products",
    ANALYTICS: "/api/products/analytics",
    LOOKUPS: "/api/products/lookups",
    DETAIL: (id: string | number) => `/api/products/${id}`,
    PARTNERS: (id: string | number) => `/api/products/${id}/partners`,
    LOGO: (id: string | number) => `/api/products/${id}/logo`,
    DOCUMENTS: (id: string | number) => `/api/products/${id}/documents`,
    DOCUMENT: (id: string | number, documentId: string | number) =>
      `/api/products/${id}/documents/${documentId}`,
    DOCUMENTS_FROM_COMPANY: (id: string | number) => `/api/products/${id}/documents/from-company`,
    DOCUMENT_FILE_DOWNLOAD_URL: (id: string | number, fileId: string | number) =>
      `/api/products/${id}/document-files/${fileId}/download-url`,
    DOCUMENT_FILES: (id: string | number) => `/api/products/${id}/document-files`,
    DOCUMENT_FILE_DOWNLOAD: (id: string | number, fileId: string | number) =>
      `/api/products/${id}/document-files/${fileId}/download`,
  },
  INDUSTRIES: {
    ROOT: "/api/industries",
    MANAGEMENT: "/api/industries/management",
    DETAIL: (id: string | number) => `/api/industries/${id}`,
  },
  RESOURCE_ROLES: {
    ROOT: "/api/resource-roles",
    DETAIL: (id: string | number) => `/api/resource-roles/${id}`,
  },
  SAAS_CATEGORIES: {
    ROOT: "/api/saas-categories",
    DETAIL: (id: string | number) => `/api/saas-categories/${id}`,
  },
  COMPANY_EXPENSES: {
    ROOT: "/api/company-expenses",
    SUMMARY: "/api/company-expenses/summary",
    DETAIL: (id: string | number) => `/api/company-expenses/${id}`,
  },
  COMPANY_EXPENSE_CATEGORIES: {
    ROOT: "/api/company-expense-categories",
    DETAIL: (id: string | number) => `/api/company-expense-categories/${id}`,
  },
  /**
   * Màn Nhập số liệu phân hệ 1. Các route này gọi BE thật (`BackendApiPaths.DATA_ENTRY`); khi BE chưa
   * triển khai API (404) thì tự lùi về kho mock trong bộ nhớ. Đường dẫn còn chữ `mock` vì lý do lịch sử.
   */
  DATA_ENTRY: {
    // Route BFF đặt trùng tên resource BE (BackendApiPaths.DATA_ENTRY) để tra cứu 2 phía khớp nhau.
    // Số liệu tháng: BFF gom các section BE của một tab thành một form → `/api/monthly-metrics/{YYYY-MM}/{tab}`.
    STATUS: "/api/monthly-metrics/status",
    /** Lưới năm "Tổng doanh thu – Tổng chi phí" ở tab Chi phí doanh nghiệp (GET ?year, PUT { year, months }). */
    REVENUE_COST_TOTALS: "/api/monthly-metrics/revenue-cost-totals",
    FINANCE_MONTH: (month: string) => `/api/monthly-metrics/${month}/finance`,
    ACCOUNTING_MONTH: (month: string) => `/api/monthly-metrics/${month}/accounting`,
    HR_MONTH: (month: string) => `/api/monthly-metrics/${month}/hr`,
    // Danh sách thuê bao: path BFF = path BE 1:1.
    SUBSCRIPTIONS: "/api/saas-subscriptions",
    SAAS_CONTRACTS: "/api/saas-contracts",
    SAAS_CONTRACT_SCHEDULES: (id: string | number) => `/api/saas-contracts/${id}/payment-schedules`,
    SAAS_SCHEDULE: (id: string | number) => `/api/saas-payment-schedules/${id}`,
    SAAS_SCHEDULE_RECEIPTS: (id: string | number) => `/api/saas-payment-schedules/${id}/receipts`,
    SUBSCRIPTIONS_PAGED: "/api/saas-subscriptions/paged",
    SUBSCRIPTION_DETAIL: (id: string | number) => `/api/saas-subscriptions/${id}`,
  },
  ORG_CHART: {
    ROOT: "/api/org-chart",
    UNITS: "/api/org-chart/units",
    UNIT_DETAIL: (id: string | number) => `/api/org-chart/units/${id}`,
  },
  PROVINCES: {
    ROOT: "/api/provinces",
    WARDS: (provinceId: string | number) => `/api/provinces/${provinceId}/wards`,
  },
  DIGITAL_TRANSFORMATION: {
    ROOT: "/api/digital-transformation",
    SUMMARY: "/api/digital-transformation/summary",
    PROVINCES: "/api/digital-transformation/provinces",
  },
  /** Phân hệ 7 — màn cấu hình BE chưa có API: BFF mock `/api/mock/settings/*`. */
  SETTINGS: {
    ORG_CHART: "/api/mock/settings/org-chart",
    WORKFLOWS: "/api/mock/settings/workflows",
    WORKFLOW_DETAIL: (id: string | number) => `/api/mock/settings/workflows/${id}`,
    ORG_CHART_BOD: "/api/mock/settings/org-chart/bod",
    ORG_CHART_BOD_DETAIL: (id: string | number) => `/api/mock/settings/org-chart/bod/${id}`,
  },
  AI_AGENTS: {
    ROOT: "/api/mock/ai-agents",
  },
  /** 5.1 Tổng Quan - Tài Liệu — quyền `Document.*` / `DocumentFolder.*`. */
  DOCUMENTS: {
    ROOT: "/api/documents",
    DETAIL: (id: string | number) => `/api/documents/${id}`,
    FILE: (id: string | number) => `/api/documents/${id}/file`,
    PREVIEW: (id: string | number) => `/api/documents/${id}/preview`,
    DOWNLOAD_URL: (id: string | number) => `/api/documents/${id}/download-url`,
    /** Gửi file lớn thẳng lên kho lưu trữ: xin link → PUT file → lưu tài liệu. */
    UPLOAD_INIT: "/api/documents/upload/init",
    UPLOAD_COMMIT: "/api/documents/upload/commit",
    UPLOAD_COMMIT_REPLACE: (id: string | number) => `/api/documents/${id}/upload/commit`,
    SYNC_SHAREPOINT: "/api/documents/sync-sharepoint",
    CANCEL_SYNC_SHAREPOINT: "/api/documents/sync-sharepoint/cancel",
    SHAREPOINT_CONFIG: "/api/documents/sharepoint-config",
    TOGGLE_SHAREPOINT: "/api/documents/sharepoint-config/toggle",
    SYNC_LOGS: "/api/documents/sync-logs",
    FOLDERS: "/api/document-folders",
    FOLDER: (id: string | number) => `/api/document-folders/${id}`,
    FOLDER_TREE: "/api/document-folders/tree",
  },
  /** 5.2 Tương Tác AI — quyền `Ai.Chat`. */
  AI_CHAT: {
    ROOT: "/api/ai/chat",
    HISTORY: "/api/ai/chat/history",
    CONVERSATIONS: "/api/ai/chat/conversations",
    CONVERSATION: (id: string) => `/api/ai/chat/conversations/${encodeURIComponent(id)}`,
    /** multipart: `message` + 1–5 file `image` (JPEG/PNG/WebP). */
    WITH_IMAGE: "/api/ai/chat/with-image",
    /** CopilotKit Runtime BFF (AG-UI + SSE + GenUI Frontend Tools). */
    COPILOTKIT: "/api/ai/copilotkit",
    /** File AI tạo ra (`att_<uuid>`), chỉ chủ phiên chat tải được. */
    FILE: (id: string) => `/api/ai/chat/files/${encodeURIComponent(id)}`,
  },
  CRM: {
    FUNNEL: "/api/crm/analytics/funnel",
    STATUS_BREAKDOWN: "/api/crm/analytics/status-breakdown",
    LEADS: "/api/crm/leads",
    LEADS_PRIORITY_TOP: "/api/crm/leads/priority-top",
    LEAD_DETAIL: (id: string | number) => `/api/crm/leads/${id}`,
    LEAD_CONVERT: (id: string | number) => `/api/crm/leads/${id}/convert`,
    LEAD_CONVERT_TO_CUSTOMER: (id: string | number) => `/api/crm/leads/${id}/convert-to-customer`,
    LEAD_DATES: (id: string | number) => `/api/crm/leads/${id}/dates`,
    OPPORTUNITIES: "/api/crm/opportunities",
    OPPORTUNITY_PIPELINE: "/api/crm/opportunities/pipeline",
    OPPORTUNITY_DETAIL: (id: string | number) => `/api/crm/opportunities/${id}`,
    OPPORTUNITY_STAGE: (id: string | number) => `/api/crm/opportunities/${id}/stage`,
    OPPORTUNITY_DATES: (id: string | number) => `/api/crm/opportunities/${id}/dates`,
    OPPORTUNITY_CLOSE_WON: (id: string | number) => `/api/crm/opportunities/${id}/close-won`,
    OPPORTUNITY_CLOSE_LOST: (id: string | number) => `/api/crm/opportunities/${id}/close-lost`,
    CUSTOMERS: "/api/crm/customers",
    CUSTOMER_DETAIL: (id: string | number) => `/api/crm/customers/${id}`,
    CUSTOMER_PORTFOLIO: "/api/crm/customers/portfolio",
    CUSTOMER_360: (id: string | number) => `/api/crm/customers/${id}/360`,
    CUSTOMER_CROSS_SELL: (id: string | number) => `/api/crm/customers/${id}/cross-sell`,
    CUSTOMER_LOGO: (id: string | number) => `/api/crm/customers/${id}/logo`,
  },
  SAAS: {
    PORTFOLIO: "/api/saas/portfolio",
    PRODUCT_OVERVIEW: (id: string | number) => `/api/saas/products/${id}/overview`,
    MOCK: "/api/mock/saas",
  },
  AI_USAGE: {
    OVERVIEW: "/api/mock/ai-usage/overview",
    PRODUCTS: "/api/mock/ai-usage/products",
    PRODUCT_DETAIL: (productId: string) => `/api/mock/ai-usage/products/${productId}`,
    PROVIDERS: "/api/mock/ai-usage/providers",
    BUDGETS: "/api/mock/ai-usage/budgets",
    PRODUCT_BUDGET: (productId: string) => `/api/mock/ai-usage/budgets/${productId}`,
    ALERT_RULES: "/api/mock/ai-usage/alert-rules",
  },
  PARTNERS: {
    ROOT: "/api/partners",
    ALL: "/api/partners/all",
    DETAIL: (id: string | number) => `/api/partners/${id}`,
  },
  ROLES: {
    ROOT: "/api/roles",
    POLICY: "/api/roles/policy",
    DETAIL: (id: string | number) => `/api/roles/${id}`,
  },
  AUDITS: {
    ROOT: "/api/audits",
    FILTERS: "/api/audits/filters",
    DETAIL: (changeSetId: string) => `/api/audits/${changeSetId}`,
  },
  NOTIFICATIONS: {
    ROOT: "/api/mock/notifications",
    MARK_READ: "/api/mock/notifications/read",
  },
} as const;

/** Đường dẫn gốc trên Backend .NET API (ghép với BACKEND_API_URL). */
export const BackendApiPaths = {
  COMPANY_CONTACTS: companyContactRoutes,
  ACCOUNTING_DOCUMENTS: {
    ROOT: "/api/accounting-documents",
    DETAIL: (id: string | number) => `/api/accounting-documents/${id}`,
    FILE: (id: string | number) => `/api/accounting-documents/${id}/file`,
    CATEGORIES: "/api/accounting-document-categories",
    CATEGORY: (id: string | number) => `/api/accounting-document-categories/${id}`,
    EXECUTIVE: "/api/v1/dashboard/executive/accounting-documents",
    EXECUTIVE_FILE: (id: string | number) =>
      `/api/v1/dashboard/executive/accounting-documents/${id}/file`,
  },
  AUTH: {
    LOGIN: "/auth/login",
    ME: "/auth/me",
    REFRESH_TOKEN: "/auth/refresh-token",
    LOGOUT: "/auth/logout",
    CHANGE_PASSWORD: "/users/me/change-password",
  },
  USERS: {
    ROOT: "/users",
    DETAIL: (id: string | number) => `/users/${id}`,
    AI_PERMISSIONS: (id: string | number) => `/users/${id}/ai-permissions`,
    AVATAR: (id: string | number) => `/users/${id}/avatar`,
    RESET_PASSWORD: (id: string | number) => `/users/${id}/reset-password`,
  },
  DASHBOARD: {
    OVERVIEW: "/api/v1/dashboard/executive/overview",
    PORTFOLIO: "/api/v1/dashboard/executive/portfolio",
    /** Số liệu nhập tay mà dashboard đọc (quyền `Dashboard.ExecutiveRead`). */
    MANUAL_ENTRIES: "/api/v1/dashboard/executive/manual-entries",
    HR_OVERVIEW: "/api/v1/dashboard/executive/hr-overview",
    CUSTOMER_SEGMENTS: "/api/v1/dashboard/executive/customer-segments",
  },
  PRODUCTS: {
    ROOT: "/api/products",
    ANALYTICS: "/api/products/analytics",
    LOOKUPS: "/api/products/lookups",
    DETAIL: (id: string | number) => `/api/products/${id}`,
    PARTNERS: (id: string | number) => `/api/products/${id}/partners`,
    LOGO: (id: string | number) => `/api/products/${id}/logo`,
    DOCUMENTS: (id: string | number) => `/api/products/${id}/documents`,
    DOCUMENT: (id: string | number, documentId: string | number) =>
      `/api/products/${id}/documents/${documentId}`,
    DOCUMENTS_FROM_COMPANY: (id: string | number) => `/api/products/${id}/documents/from-company`,
    DOCUMENT_FILE_DOWNLOAD_URL: (id: string | number, fileId: string | number) =>
      `/api/products/${id}/document-files/${fileId}/download-url`,
    DOCUMENT_FILES: (id: string | number) => `/api/products/${id}/document-files`,
    DOCUMENT_FILE_DOWNLOAD: (id: string | number, fileId: string | number) =>
      `/api/products/${id}/document-files/${fileId}/download`,
  },
  INDUSTRIES: {
    ROOT: "/api/industries",
    MANAGEMENT: "/api/industries/management",
    DETAIL: (id: string | number) => `/api/industries/${id}`,
  },
  RESOURCE_ROLES: {
    ROOT: "/api/resource-roles",
    DETAIL: (id: string | number) => `/api/resource-roles/${id}`,
  },
  SAAS_CATEGORIES: {
    ROOT: "/api/saas-categories",
    DETAIL: (id: string | number) => `/api/saas-categories/${id}`,
  },
  COMPANY_EXPENSES: {
    ROOT: "/api/company-expenses",
    SUMMARY: "/api/company-expenses/summary",
    DETAIL: (id: string | number) => `/api/company-expenses/${id}`,
  },
  COMPANY_EXPENSE_CATEGORIES: {
    ROOT: "/api/company-expense-categories",
    DETAIL: (id: string | number) => `/api/company-expense-categories/${id}`,
  },
  /** Nhập số liệu phân hệ 1: số theo tháng (một sheet / tháng / mục) và danh sách thuê bao. */
  DATA_ENTRY: {
    MONTHLY_METRICS: "/api/monthly-metrics",
    MONTHLY_METRIC_SECTION: (periodStart: string, section: string) =>
      `/api/monthly-metrics/${periodStart}/${section}`,
    SAAS_SUBSCRIPTIONS: "/api/saas-subscriptions",
    SAAS_CONTRACTS: "/api/saas-contracts",
    SAAS_CONTRACT_SCHEDULES: (id: string | number) => `/api/saas-contracts/${id}/payment-schedules`,
    SAAS_SCHEDULE: (id: string | number) => `/api/saas-payment-schedules/${id}`,
    SAAS_SCHEDULE_RECEIPTS: (id: string | number) => `/api/saas-payment-schedules/${id}/receipts`,
    SAAS_SUBSCRIPTIONS_PAGED: "/api/saas-subscriptions/paged",
    SAAS_SUBSCRIPTION: (id: string | number) => `/api/saas-subscriptions/${id}`,
  },
  PARTNERS: {
    ROOT: "/api/partners",
    ALL: "/api/partners/all",
    DETAIL: (id: string | number) => `/api/partners/${id}`,
  },
  CRM: {
    FUNNEL: "/api/crm/analytics/funnel",
    STATUS_BREAKDOWN: "/api/crm/analytics/status-breakdown",
    LEADS: "/api/crm/leads",
    LEADS_PRIORITY_TOP: "/api/crm/leads/priority-top",
    LEAD_DETAIL: (id: string | number) => `/api/crm/leads/${id}`,
    LEAD_CONVERT: (id: string | number) => `/api/crm/leads/${id}/convert`,
    LEAD_CONVERT_TO_CUSTOMER: (id: string | number) => `/api/crm/leads/${id}/convert-to-customer`,
    LEAD_DATES: (id: string | number) => `/api/crm/leads/${id}/dates`,
    OPPORTUNITIES: "/api/crm/opportunities",
    OPPORTUNITY_PIPELINE: "/api/crm/opportunities/pipeline",
    OPPORTUNITY_DETAIL: (id: string | number) => `/api/crm/opportunities/${id}`,
    OPPORTUNITY_STAGE: (id: string | number) => `/api/crm/opportunities/${id}/stage`,
    OPPORTUNITY_DATES: (id: string | number) => `/api/crm/opportunities/${id}/dates`,
    OPPORTUNITY_CLOSE_WON: (id: string | number) => `/api/crm/opportunities/${id}/close-won`,
    OPPORTUNITY_CLOSE_LOST: (id: string | number) => `/api/crm/opportunities/${id}/close-lost`,
    CUSTOMERS: "/api/crm/customers",
    CUSTOMER_DETAIL: (id: string | number) => `/api/crm/customers/${id}`,
    CUSTOMER_PORTFOLIO: "/api/crm/customers/portfolio",
    CUSTOMER_360: (id: string | number) => `/api/crm/customers/${id}/360`,
    CUSTOMER_CROSS_SELL: (id: string | number) => `/api/crm/customers/${id}/cross-sell`,
    CUSTOMER_LOGO: (id: string | number) => `/api/crm/customers/${id}/logo`,
  },
  PROJECTS: {
    ROOT: "/api/projects",
    DASHBOARD: "/api/projects/dashboard",
    DETAIL: (id: string | number) => `/api/projects/${id}`,
    STATUS: (id: string | number) => `/api/projects/${id}/status`,
    LOOKUPS: "/api/projects/lookups",
    CUSTOMER_CONTACTS: (id: string | number) => `/api/projects/customers/${id}/contacts`,
    STATUS_COUNTS: "/api/projects/status-counts",
    OVERVIEW: (id: string | number) => `/api/projects/${id}/overview`,
    PHASE_MILESTONES: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/milestones`,
    CONTRACT: (id: string | number) => `/api/projects/${id}/contract`,
    CONTRACT_SIGN: (id: string | number) => `/api/projects/${id}/contract/sign`,
    CONTRACT_CORRECTIONS: (id: string | number) => `/api/projects/${id}/contract/corrections`,
    CONTRACT_STATUS: (id: string | number) => `/api/projects/${id}/contract/status`,
    CONTRACT_TERMS: (id: string | number) => `/api/projects/${id}/contract/terms`,
    CONTRACT_FILES: (id: string | number, fileId: string | number) =>
      `/api/projects/${id}/contract/files/${fileId}`,
    ADDENDA: (id: string | number) => `/api/projects/${id}/contract/addenda`,
    ADDENDUM: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}`,
    ADDENDUM_SIGN_PREVIEW: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/sign-preview`,
    ADDENDUM_SIGN: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/sign`,
    ADDENDUM_SUBMIT: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/submit`,
    ADDENDUM_CANCEL: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/cancel`,
    ADDENDUM_RETURN_TO_DRAFT: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/return-to-draft`,
    ADDENDUM_VOID: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/void`,
    ADDENDUM_REPLACEMENT_DRAFTS: (id: string | number, addendumId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/replacement-drafts`,
    ADDENDUM_FILES: (id: string | number, addendumId: string | number, fileId: string | number) =>
      `/api/projects/${id}/contract/addenda/${addendumId}/files/${fileId}`,
    PHASES: (id: string | number) => `/api/projects/${id}/phases`,
    PHASE: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}`,
    PHASE_CONTRACT_VALUE_CHECK: (id: string | number) =>
      `/api/projects/${id}/phases/contract-value-check`,
    PHASE_ALLOCATIONS: (id: string | number) => `/api/projects/${id}/phase-allocations`,
    PHASE_ACCEPT: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/accept`,
    PHASE_REOPEN_ACCEPTANCE: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/reopen-acceptance`,
    PHASE_FINANCES: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/finances`,
    PHASE_FINANCE_LATEST: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/finances/latest`,
    PHASE_FINANCE_UPDATES: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/finance-updates`,
    PHASE_DOSSIER: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/dossier`,
    SOWS: (id: string | number) => `/api/projects/${id}/sows`,
    SOW: (id: string | number, sowId: string | number) => `/api/projects/${id}/sows/${sowId}`,
    SOW_VERSIONS: (id: string | number, sowId: string | number) =>
      `/api/projects/${id}/sows/${sowId}/versions`,
    SOW_VERSION: (id: string | number, sowId: string | number, versionId: string | number) =>
      `/api/projects/${id}/sows/${sowId}/versions/${versionId}`,
    SOW_VERSION_CONFIRM: (
      id: string | number,
      sowId: string | number,
      versionId: string | number,
    ) => `/api/projects/${id}/sows/${sowId}/versions/${versionId}/confirm`,
    SOW_VERSION_SUBMIT: (id: string | number, sowId: string | number, versionId: string | number) =>
      `/api/projects/${id}/sows/${sowId}/versions/${versionId}/submit`,
    SOW_VERSION_CANCEL: (id: string | number, sowId: string | number, versionId: string | number) =>
      `/api/projects/${id}/sows/${sowId}/versions/${versionId}/cancel`,
    SOW_VERSION_RETURN_TO_DRAFT: (
      id: string | number,
      sowId: string | number,
      versionId: string | number,
    ) => `/api/projects/${id}/sows/${sowId}/versions/${versionId}/return-to-draft`,
    SOW_VERSION_VOID: (id: string | number, sowId: string | number, versionId: string | number) =>
      `/api/projects/${id}/sows/${sowId}/versions/${versionId}/void`,
    SOW_VERSION_FILES: (
      id: string | number,
      sowId: string | number,
      versionId: string | number,
      fileId: string | number,
    ) => `/api/projects/${id}/sows/${sowId}/versions/${versionId}/files/${fileId}`,
    ACCEPTANCES: (id: string | number) => `/api/projects/${id}/acceptances`,
    ACCEPTANCE: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}`,
    ACCEPTANCE_SIGN_PREVIEW: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}/sign-preview`,
    ACCEPTANCE_SIGN: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}/sign`,
    ACCEPTANCE_SUBMIT: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}/submit`,
    ACCEPTANCE_CANCEL: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}/cancel`,
    ACCEPTANCE_RETURN_TO_DRAFT: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}/return-to-draft`,
    ACCEPTANCE_VOID: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}/void`,
    ACCEPTANCE_REPLACEMENT_DRAFTS: (id: string | number, acceptanceId: string | number) =>
      `/api/projects/${id}/acceptances/${acceptanceId}/replacement-drafts`,
    ACCEPTANCE_FILES: (
      id: string | number,
      acceptanceId: string | number,
      fileId: string | number,
    ) => `/api/projects/${id}/acceptances/${acceptanceId}/files/${fileId}`,
    DOCUMENTS: (id: string | number) => `/api/projects/${id}/documents`,
    DOCUMENT: (id: string | number, documentId: string | number) =>
      `/api/projects/${id}/documents/${documentId}`,
    DOCUMENT_FILES: (id: string | number) => `/api/projects/${id}/document-files`,
    DOCUMENT_FILE_DOWNLOAD: (id: string | number, fileId: string | number) =>
      `/api/projects/${id}/document-files/${fileId}/download`,
    FINANCES: (id: string | number) => `/api/projects/${id}/finances`,
    FINANCE_LATEST: (id: string | number) => `/api/projects/${id}/finances/latest`,
    FINANCIAL_DETAILS: (id: string | number) => `/api/projects/${id}/financial-details`,
    PROGRESS_REPORTS: (id: string | number) => `/api/projects/${id}/progress-reports`,
    PRODUCTS: (id: string | number) => `/api/projects/${id}/products`,
    PARTNERS: (id: string | number) => `/api/projects/${id}/partners`,
    LOGO: (id: string | number) => `/api/projects/${id}/logo`,
  },
  ORG_CHART: {
    ROOT: "/api/v1/org-chart",
    UNITS: "/api/v1/org-chart/units",
    UNIT_DETAIL: (id: string | number) => `/api/v1/org-chart/units/${id}`,
  },
  PROVINCES: {
    ROOT: "/provinces",
    WARDS: (provinceId: string | number) => `/provinces/${provinceId}/wards`,
  },
  DIGITAL_TRANSFORMATION: {
    ROOT: "/api/v1/digital-transformation",
    SUMMARY: "/api/v1/digital-transformation/summary",
    PROVINCES: "/api/v1/digital-transformation/provinces",
  },
  SAAS: {
    PORTFOLIO: "/api/v1/saas/portfolio",
    PRODUCT_OVERVIEW: (id: string | number) => `/api/v1/saas/products/${id}/overview`,
  },
  DOCUMENTS: {
    ROOT: "/api/documents",
    DETAIL: (id: string | number) => `/api/documents/${id}`,
    FILE: (id: string | number) => `/api/documents/${id}/file`,
    PREVIEW: (id: string | number) => `/api/documents/${id}/preview`,
    DOWNLOAD_URL: (id: string | number) => `/api/documents/${id}/download-url`,
    /** Gửi file lớn thẳng lên kho lưu trữ: xin link → PUT file → lưu tài liệu. */
    UPLOAD_INIT: "/api/documents/upload/init",
    UPLOAD_COMMIT: "/api/documents/upload/commit",
    UPLOAD_COMMIT_REPLACE: (id: string | number) => `/api/documents/${id}/upload/commit`,
    SYNC_SHAREPOINT: "/api/documents/sync-sharepoint",
    CANCEL_SYNC_SHAREPOINT: "/api/documents/sync-sharepoint/cancel",
    SHAREPOINT_CONFIG: "/api/documents/sharepoint-config",
    TOGGLE_SHAREPOINT: "/api/documents/sharepoint-config/toggle",
    SYNC_LOGS: "/api/documents/sync-logs",
    FOLDERS: "/api/document-folders",
    FOLDER: (id: string | number) => `/api/document-folders/${id}`,
    FOLDER_TREE: "/api/document-folders/tree",
  },
  AI_CHAT: {
    ROOT: "/api/ai/chat",
    HISTORY: "/api/ai/chat/history",
    CONVERSATIONS: "/api/ai/chat/conversations",
    CONVERSATION: (id: string) => `/api/ai/chat/conversations/${encodeURIComponent(id)}`,
    WITH_IMAGE: "/api/ai/chat/with-image",
    /** Endpoint AG-UI SSE trên `bod-api` (`POST /api/ai/chat/stream`). */
    STREAM: "/api/ai/chat/stream",
    FILE: (id: string) => `/api/ai/chat/files/${encodeURIComponent(id)}`,
    IMAGE: (exchangeId: string | number, imageId: string | number) =>
      `/api/ai/chat/${exchangeId}/images/${imageId}`,
  },
  ROLES: {
    ROOT: "/roles",
    POLICY: "/roles/policy",
    DETAIL: (id: string | number) => `/roles/${id}`,
  },
  AUDITS: {
    ROOT: "/audits",
    FILTERS: "/audits/filters",
    DETAIL: (changeSetId: string) => `/audits/${changeSetId}`,
  },
} as const;
