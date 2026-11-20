/** Đường dẫn nội bộ trên Next.js FE / BFF (trình duyệt gọi vào đây). */
export const ApiRouters = {
  AUTH: {
    LOGIN: "/api/auth/login",
    LOGOUT: "/api/auth/logout",
    REFRESH: "/api/auth/refresh",
    ME: "/api/auth/me",
  },
  LOCALE: {
    SET: "/api/locale",
  },
  USERS: {
    OPTIONS: "/api/users/options",
  },
  DASHBOARD: {
    OVERVIEW: "/api/dashboard/executive/overview",
    PORTFOLIO: "/api/dashboard/executive/portfolio",
  },
  PROJECTS: {
    ROOT: "/api/projects",
    DETAIL: (id: string | number) => `/api/projects/${id}`,
    STATUS: (id: string | number) => `/api/projects/${id}/status`,
    LOOKUPS: "/api/projects/lookups",
    STATUS_COUNTS: "/api/projects/status-counts",
    FINANCES: (id: string | number) => `/api/projects/${id}/finances`,
    FINANCE_LATEST: (id: string | number) => `/api/projects/${id}/finances/latest`,
    PROGRESS_REPORTS: (id: string | number) => `/api/projects/${id}/progress-reports`,
    PRODUCTS: (id: string | number) => `/api/projects/${id}/products`,
    PARTNERS: (id: string | number) => `/api/projects/${id}/partners`,
  },
  PRODUCTS: {
    ROOT: "/api/products",
    DETAIL: (id: string | number) => `/api/products/${id}`,
  },
  INDUSTRIES: {
    ROOT: "/api/industries",
    MANAGEMENT: "/api/industries/management",
    DETAIL: (id: string | number) => `/api/industries/${id}`,
  },
  AI_AGENTS: {
    ROOT: "/api/mock/ai-agents",
  },
  PARTNERS: {
    ROOT: "/api/partners",
    DETAIL: (id: string | number) => `/api/partners/${id}`,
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
  },
  USERS: {
    ROOT: "/users",
  },
  DASHBOARD: {
    OVERVIEW: "/api/v1/dashboard/executive/overview",
    PORTFOLIO: "/api/v1/dashboard/executive/portfolio",
  },
  PRODUCTS: {
    ROOT: "/api/products",
    DETAIL: (id: string | number) => `/api/products/${id}`,
  },
  INDUSTRIES: {
    ROOT: "/api/industries",
    MANAGEMENT: "/api/industries/management",
    DETAIL: (id: string | number) => `/api/industries/${id}`,
  },
  PARTNERS: {
    ROOT: "/api/partners",
    DETAIL: (id: string | number) => `/api/partners/${id}`,
  },
  PROJECTS: {
    ROOT: "/api/projects",
    DETAIL: (id: string | number) => `/api/projects/${id}`,
    STATUS: (id: string | number) => `/api/projects/${id}/status`,
    LOOKUPS: "/api/projects/lookups",
    STATUS_COUNTS: "/api/projects/status-counts",
    FINANCES: (id: string | number) => `/api/projects/${id}/finances`,
    FINANCE_LATEST: (id: string | number) => `/api/projects/${id}/finances/latest`,
    PROGRESS_REPORTS: (id: string | number) => `/api/projects/${id}/progress-reports`,
    PRODUCTS: (id: string | number) => `/api/projects/${id}/products`,
    PARTNERS: (id: string | number) => `/api/projects/${id}/partners`,
  },
} as const;
