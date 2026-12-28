export const PATHS = {
  HOME: "/",
  OVERVIEW: {
    EXECUTIVE: "/",
    HR: "/overview/hr",
    GENERAL: "/overview/general",
    AOP: "/overview/aop",
  },
  AUTH: {
    LOGIN: "/login",
  },
  PROJECTS: {
    ROOT: "/projects",
    CREATE: "/projects/create",
    DETAIL: (id: string | number) => `/projects/${id}`,
  },
  /** Quản lý dự án Chuyển Đổi Số Nhà Nước: cùng bản ghi Project, khách hàng chính là khách hàng Chuyển Đổi Số. */
  DX_PROJECTS: {
    ROOT: "/digital-transformation-projects",
    CREATE: "/digital-transformation-projects/create",
    DETAIL: (id: string | number) => `/digital-transformation-projects/${id}`,
  },
  PROJECT_BASE: {
    ROOT: "/project-base",
    PORTFOLIO: "/project-base/portfolio",
    DEFAULT_DETAIL: "/project-base/pb-2026-014",
    DETAIL: (id: string) => `/project-base/${id}`,
  },
  PRODUCTS: {
    ROOT: "/products",
    CREATE: "/products/create",
    DETAIL: (id: string | number) => `/products/${id}`,
  },
  SAAS: {
    ROOT: "/saas",
    DEFAULT_DETAIL: "/saas/crm-callcenter",
    DETAIL: (id: string | number) => `/saas/${id}`,
  },
  GOV_DX: {
    ROOT: "/gov-dx",
    PORTFOLIO: "/gov-dx",
    // Không phải id số: trang chi tiết mở dự án đầu tiên của nhóm Chuyển đổi số (như `/project-base/pb-2026-014`).
    DEFAULT_DETAIL: "/gov-dx/first",
    DETAIL: (id: string | number) => `/gov-dx/${id}`,
  },
  DOCUMENTS: {
    ROOT: "/documents",
    AI: "/documents/ai",
  },
  AI: {
    ROOT: "/ai",
    PRODUCTS: "/ai/products",
    PRODUCT_DETAIL: (productId: string) => `/ai/products/${productId}`,
    PROVIDERS: "/ai/providers",
    BUDGETS: "/ai/budgets",
    AGENTS: "/ai/agents",
  },
  /** Đường dẫn cũ của menu "AI Agent" — chuyển hướng sang `AI.AGENTS`. */
  LEGACY_AI_AGENTS: "/ai-agents",
  AOP_PLANS: { ROOT: "/aop-plans" },
  DATA_ENTRY: {
    ROOT: "/data-entry",
  },
  DX_PROVINCE_CONFIG: {
    ROOT: "/digital-transformation-provinces",
  },
  DIGITAL_TRANSFORMATION_REVENUES: {
    ROOT: "/digital-transformation-revenues",
  },
  INDUSTRIES: {
    ROOT: "/industries",
  },
  RESOURCE_ROLES: {
    ROOT: "/resource-roles",
  },
  SAAS_CATEGORIES: {
    ROOT: "/saas-categories",
  },
  APPROVAL_WORKFLOWS: {
    ROOT: "/approval-workflows",
    DETAIL: (id: string | number) => `/approval-workflows/${id}`,
  },
  ORG_CHART: {
    ROOT: "/org-chart",
  },
  COMPANY_EXPENSES: {
    ROOT: "/company-expenses",
  },
  ACCOUNTING_DOCUMENTS: {
    ROOT: "/accounting-documents",
  },
  /** Quản lý tài liệu (CRUD) — màn xem cho BOD là `DOCUMENTS.ROOT`. */
  DOCUMENT_LIBRARY: {
    ROOT: "/document-library",
  },
  ROLES: {
    ROOT: "/roles",
    CREATE: "/roles/create",
    DETAIL: (id: string | number) => `/roles/${id}`,
  },
  USERS: {
    ROOT: "/users",
    CREATE: "/users/create",
    DETAIL: (id: string | number) => `/users/${id}`,
  },
  LEADS: {
    ROOT: "/leads",
    DETAIL: (id: string | number) => `/leads/${id}`,
  },
  OPPORTUNITIES: {
    ROOT: "/opportunities",
    CLOSED_WON: "/opportunities/closed-won",
    DETAIL: (id: string | number) => `/opportunities/${id}`,
  },
  CRM: {
    ROOT: "/crm",
    LEADS: "/crm/leads",
    LEAD_DETAIL: (id: string | number) => `/crm/leads/${id}`,
    OPPORTUNITIES: "/crm/opportunities",
    CLOSED_WON: "/crm/closed-won",
    CLOSED_WON_DETAIL: (id: string | number) => `/crm/closed-won/${id}`,
    OPPORTUNITY_DETAIL: (id: string | number) => `/crm/opportunities/${id}`,
    CUSTOMERS: "/crm/customers",
    CUSTOMER_CREATE: "/crm/customers/create",
    CUSTOMER_DETAIL: (id: string | number) => `/crm/customers/${id}`,
    PARTNERS: "/crm/partners",
    PARTNER_DETAIL: (id: string | number) => `/crm/partners/${id}`,
  },
  AUDITS: {
    ROOT: "/audits",
  },
  USER_GUIDE: {
    ROOT: "/user-guide",
  },
} as const;
