/** Đường dẫn nội bộ trên Next.js FE / BFF (trình duyệt gọi vào đây). */
export const ApiRouters = {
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
    OPTIONS: "/api/users/options",
  },
  DASHBOARD: {
    OVERVIEW: "/api/dashboard/executive/overview",
    PORTFOLIO: "/api/dashboard/executive/portfolio",
  },
  /** Phân hệ 1.x — BE chưa có API: toàn bộ đang trỏ về BFF mock `/api/mock/overview/*`. Khi BE xong đổi sang `/api/overview/*`. */
  OVERVIEW: {
    EXECUTIVE_EXTRA: "/api/mock/overview/executive",
    HR: "/api/mock/overview/hr",
    GENERAL: "/api/mock/overview/general",
  },
  PROJECT_BASE: {
    PORTFOLIO: "/api/mock/project-base/portfolio",
    DETAIL: (id: string) => `/api/mock/project-base/${id}`,
  },
  PROJECTS: {
    ROOT: "/api/projects",
    DASHBOARD: "/api/projects/dashboard",
    DETAIL: (id: string | number) => `/api/projects/${id}`,
    STATUS: (id: string | number) => `/api/projects/${id}/status`,
    LOOKUPS: "/api/projects/lookups",
    STATUS_COUNTS: "/api/projects/status-counts",
    CONTRACT: (id: string | number) => `/api/projects/${id}/contract`,
    PHASES: (id: string | number) => `/api/projects/${id}/phases`,
    PHASE: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}`,
    PHASE_FINANCES: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/finances`,
    PHASE_FINANCE_LATEST: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/finances/latest`,
    FINANCES: (id: string | number) => `/api/projects/${id}/finances`,
    FINANCE_LATEST: (id: string | number) => `/api/projects/${id}/finances/latest`,
    PROGRESS_REPORTS: (id: string | number) => `/api/projects/${id}/progress-reports`,
    PRODUCTS: (id: string | number) => `/api/projects/${id}/products`,
    PARTNERS: (id: string | number) => `/api/projects/${id}/partners`,
  },
  PRODUCTS: {
    ROOT: "/api/products",
    ANALYTICS: "/api/products/analytics",
    LOOKUPS: "/api/products/lookups",
    DETAIL: (id: string | number) => `/api/products/${id}`,
    PARTNERS: (id: string | number) => `/api/products/${id}/partners`,
    AI_ANALYTICS: (id: string | number) => `/api/products/${id}/ai-analytics`,
    AI_MODELS: (id: string | number) => `/api/products/${id}/ai-models`,
    AI_MODEL: (id: string | number, aiModelId: string | number) =>
      `/api/products/${id}/ai-models/${aiModelId}`,
    AI_USAGES: (id: string | number) => `/api/products/${id}/ai-usages`,
    AI_USAGE: (id: string | number, usageId: string | number) =>
      `/api/products/${id}/ai-usages/${usageId}`,
  },
  INDUSTRIES: {
    ROOT: "/api/industries",
    MANAGEMENT: "/api/industries/management",
    DETAIL: (id: string | number) => `/api/industries/${id}`,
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
    STATUS: "/api/mock/data-entry/status",
    FINANCE_MONTH: (month: string) => `/api/mock/data-entry/finance/${month}`,
    ACCOUNTING_MONTH: (month: string) => `/api/mock/data-entry/accounting/${month}`,
    PLANNED_EXPENSES: "/api/mock/data-entry/planned-expenses",
    PLANNED_EXPENSE_DETAIL: (id: string | number) => `/api/mock/data-entry/planned-expenses/${id}`,
    PLANNED_EXPENSE_APPROVE: (id: string | number) =>
      `/api/mock/data-entry/planned-expenses/${id}/approve`,
    PLANNED_EXPENSE_REJECT: (id: string | number) =>
      `/api/mock/data-entry/planned-expenses/${id}/reject`,
    PAYMENT_MILESTONES: "/api/mock/data-entry/payment-milestones",
    PAYMENT_MILESTONE_DETAIL: (id: string | number) =>
      `/api/mock/data-entry/payment-milestones/${id}`,
    HR_MONTH: (month: string) => `/api/mock/data-entry/hr/${month}`,
    SUBSCRIPTIONS: "/api/mock/data-entry/subscriptions",
    SUBSCRIPTION_DETAIL: (id: string | number) => `/api/mock/data-entry/subscriptions/${id}`,
    SAAS_COSTS_MONTH: (month: string) => `/api/mock/data-entry/saas-costs/${month}`,
  },
  ORG_CHART: {
    ROOT: "/api/org-chart",
    UNITS: "/api/org-chart/units",
    UNIT_DETAIL: (id: string | number) => `/api/org-chart/units/${id}`,
    UNIT_HEADCOUNT: (id: string | number) => `/api/org-chart/units/${id}/headcount`,
  },
  /** Phân hệ 6 — màn cấu hình BE chưa có API: BFF mock `/api/mock/settings/*`. */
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
  CRM: {
    FUNNEL: "/api/crm/analytics/funnel",
    LEADS: "/api/crm/leads",
    LEAD_DETAIL: (id: string | number) => `/api/crm/leads/${id}`,
    LEAD_CONVERT: (id: string | number) => `/api/crm/leads/${id}/convert`,
    OPPORTUNITIES: "/api/crm/opportunities",
    OPPORTUNITY_PIPELINE: "/api/crm/opportunities/pipeline",
    OPPORTUNITY_DETAIL: (id: string | number) => `/api/crm/opportunities/${id}`,
    OPPORTUNITY_STAGE: (id: string | number) => `/api/crm/opportunities/${id}/stage`,
    OPPORTUNITY_CLOSE_WON: (id: string | number) => `/api/crm/opportunities/${id}/close-won`,
    OPPORTUNITY_CLOSE_LOST: (id: string | number) => `/api/crm/opportunities/${id}/close-lost`,
    CUSTOMER_PORTFOLIO: "/api/crm/customers/portfolio",
    CUSTOMER_360: (id: string | number) => `/api/crm/customers/${id}/360`,
    CUSTOMER_CROSS_SELL: (id: string | number) => `/api/crm/customers/${id}/cross-sell`,
  },
  SAAS: {
    /** BE chưa có API SaaS Portfolio / Detail 360: gói mock theo quy chuẩn `/api/mock/*`. */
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
  },
  DASHBOARD: {
    OVERVIEW: "/api/v1/dashboard/executive/overview",
    PORTFOLIO: "/api/v1/dashboard/executive/portfolio",
    /** Số liệu nhập tay mà dashboard đọc (quyền `Dashboard.ExecutiveRead`). */
    MANUAL_ENTRIES: "/api/v1/dashboard/executive/manual-entries",
  },
  PRODUCTS: {
    ROOT: "/api/products",
    ANALYTICS: "/api/products/analytics",
    LOOKUPS: "/api/products/lookups",
    DETAIL: (id: string | number) => `/api/products/${id}`,
    PARTNERS: (id: string | number) => `/api/products/${id}/partners`,
    AI_ANALYTICS: (id: string | number) => `/api/products/${id}/ai-analytics`,
    AI_MODELS: (id: string | number) => `/api/products/${id}/ai-models`,
    AI_MODEL: (id: string | number, aiModelId: string | number) =>
      `/api/products/${id}/ai-models/${aiModelId}`,
    AI_USAGES: (id: string | number) => `/api/products/${id}/ai-usages`,
    AI_USAGE: (id: string | number, usageId: string | number) =>
      `/api/products/${id}/ai-usages/${usageId}`,
  },
  INDUSTRIES: {
    ROOT: "/api/industries",
    MANAGEMENT: "/api/industries/management",
    DETAIL: (id: string | number) => `/api/industries/${id}`,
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
  /** Nhập số liệu phân hệ 1: số theo tháng (một sheet / tháng / mục) và ba danh sách. */
  DATA_ENTRY: {
    MONTHLY_METRICS: "/api/monthly-metrics",
    MONTHLY_METRIC_SECTION: (periodStart: string, section: string) =>
      `/api/monthly-metrics/${periodStart}/${section}`,
    PLANNED_EXPENSES: "/api/planned-expenses",
    PLANNED_EXPENSE: (id: string | number) => `/api/planned-expenses/${id}`,
    PAYMENT_MILESTONES: "/api/payment-milestones",
    PAYMENT_MILESTONE: (id: string | number) => `/api/payment-milestones/${id}`,
    SAAS_SUBSCRIPTIONS: "/api/saas-subscriptions",
    SAAS_SUBSCRIPTION: (id: string | number) => `/api/saas-subscriptions/${id}`,
  },
  PARTNERS: {
    ROOT: "/api/partners",
    DETAIL: (id: string | number) => `/api/partners/${id}`,
  },
  CRM: {
    FUNNEL: "/api/crm/analytics/funnel",
    LEADS: "/api/crm/leads",
    LEAD_DETAIL: (id: string | number) => `/api/crm/leads/${id}`,
    LEAD_CONVERT: (id: string | number) => `/api/crm/leads/${id}/convert`,
    OPPORTUNITIES: "/api/crm/opportunities",
    OPPORTUNITY_PIPELINE: "/api/crm/opportunities/pipeline",
    OPPORTUNITY_DETAIL: (id: string | number) => `/api/crm/opportunities/${id}`,
    OPPORTUNITY_STAGE: (id: string | number) => `/api/crm/opportunities/${id}/stage`,
    OPPORTUNITY_CLOSE_WON: (id: string | number) => `/api/crm/opportunities/${id}/close-won`,
    OPPORTUNITY_CLOSE_LOST: (id: string | number) => `/api/crm/opportunities/${id}/close-lost`,
    CUSTOMER_PORTFOLIO: "/api/crm/customers/portfolio",
    CUSTOMER_360: (id: string | number) => `/api/crm/customers/${id}/360`,
    CUSTOMER_CROSS_SELL: (id: string | number) => `/api/crm/customers/${id}/cross-sell`,
  },
  PROJECTS: {
    ROOT: "/api/projects",
    DASHBOARD: "/api/projects/dashboard",
    DETAIL: (id: string | number) => `/api/projects/${id}`,
    STATUS: (id: string | number) => `/api/projects/${id}/status`,
    LOOKUPS: "/api/projects/lookups",
    STATUS_COUNTS: "/api/projects/status-counts",
    CONTRACT: (id: string | number) => `/api/projects/${id}/contract`,
    PHASES: (id: string | number) => `/api/projects/${id}/phases`,
    PHASE: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}`,
    PHASE_FINANCES: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/finances`,
    PHASE_FINANCE_LATEST: (id: string | number, phaseId: string | number) =>
      `/api/projects/${id}/phases/${phaseId}/finances/latest`,
    FINANCES: (id: string | number) => `/api/projects/${id}/finances`,
    FINANCE_LATEST: (id: string | number) => `/api/projects/${id}/finances/latest`,
    PROGRESS_REPORTS: (id: string | number) => `/api/projects/${id}/progress-reports`,
    PRODUCTS: (id: string | number) => `/api/projects/${id}/products`,
    PARTNERS: (id: string | number) => `/api/projects/${id}/partners`,
  },
  ORG_CHART: {
    ROOT: "/api/v1/org-chart",
    UNITS: "/api/v1/org-chart/units",
    UNIT_DETAIL: (id: string | number) => `/api/v1/org-chart/units/${id}`,
    UNIT_HEADCOUNT: (id: string | number) => `/api/v1/org-chart/units/${id}/headcount`,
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
