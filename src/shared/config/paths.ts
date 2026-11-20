export const PATHS = {
  HOME: "/",
  AUTH: {
    LOGIN: "/login",
  },
  PROJECTS: {
    ROOT: "/projects",
    CREATE: "/projects/create",
    DETAIL: (id: string | number) => `/projects/${id}`,
    INDUSTRIES: "/projects/industries",
  },
  PRODUCTS: {
    ROOT: "/products",
    CREATE: "/products/create",
    DETAIL: (id: string | number) => `/products/${id}`,
  },
  AI_AGENTS: {
    ROOT: "/ai-agents",
  },
  PARTNERS: {
    ROOT: "/partners",
    CREATE: "/partners/create",
    DETAIL: (id: string | number) => `/partners/${id}`,
  },
} as const;
