/** Đường dẫn nội bộ trên Next.js FE / BFF (trình duyệt gọi vào đây). */
export const ApiRouters = {
  AUTH: {
    LOGIN: "/api/auth/login",
    LOGOUT: "/api/auth/logout",
    REFRESH: "/api/auth/refresh",
    ME: "/api/auth/me",
    SWITCH_ROLE: "/api/auth/switch-role",
  },
  LOCALE: {
    SET: "/api/locale",
  },
  USERS: {
    OPTIONS: "/api/users/options",
  },
  DASHBOARD: {
    OVERVIEW: "/api/mock/dashboard",
  },
  PROJECTS: {
    ROOT: "/api/mock/projects",
    DETAIL: (id: string) => `/api/mock/projects/${id}`,
    STATUS: (id: string) => `/api/mock/projects/${id}/status`,
    EXPORT_EXCEL: "/api/mock/projects/export-excel",
    LOOKUPS: "/api/mock/projects/lookups",
  },
  PRODUCTS: {
    ROOT: "/api/products",
    DETAIL: (id: string | number) => `/api/products/${id}`,
  },
  AI_AGENTS: {
    ROOT: "/api/mock/ai-agents",
  },
  PARTNERS: {
    ROOT: "/api/mock/partners",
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
  PRODUCTS: {
    ROOT: "/api/products",
    DETAIL: (id: string | number) => `/api/products/${id}`,
  },
} as const;
