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
    ROOT: "/api/mock/products",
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
