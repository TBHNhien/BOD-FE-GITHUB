export const PROJECT_STATUS = {
  ON_TRACK: "on_track",
  WATCHING: "watching",
  ALMOST_DONE: "almost_done",
  COMPLETED: "completed",
} as const;

export type ProjectStatus = (typeof PROJECT_STATUS)[keyof typeof PROJECT_STATUS];

export const PROJECT_STATUS_LIST: readonly ProjectStatus[] = [
  PROJECT_STATUS.ON_TRACK,
  PROJECT_STATUS.WATCHING,
  PROJECT_STATUS.ALMOST_DONE,
  PROJECT_STATUS.COMPLETED,
];

export const PROJECT_ARCHITECTURE = {
  MODULAR_MONOLITH: "modular_monolith",
  MICROSERVICES: "microservices",
  MULTI_TENANT_SAAS: "multi_tenant_saas",
  EVENT_DRIVEN: "event_driven",
  DATA_PLATFORM: "data_platform",
  AI_AGENT_PLATFORM: "ai_agent_platform",
} as const;

export type ProjectArchitecture = (typeof PROJECT_ARCHITECTURE)[keyof typeof PROJECT_ARCHITECTURE];

export const PROJECT_ARCHITECTURE_LIST: readonly ProjectArchitecture[] =
  Object.values(PROJECT_ARCHITECTURE);

/** Chi phí đã dùng (% dự toán) vượt tiến độ quá ngưỡng này thì cảnh báo nguy cơ vượt ngân sách. */
export const COST_BURN_TOLERANCE_PERCENT = 10;

export const MAX_REUSABLE_ASSETS = 20;

export const BUSINESS_UNIT_OPTIONS = [
  { value: "Khối Enterprise", label: "Khối Enterprise" },
  { value: "Product Lab", label: "Product Lab" },
  { value: "AI Center", label: "AI Center" },
  { value: "Digital Commerce", label: "Digital Commerce" },
] as const;

export const DOMAIN_OPTIONS = [
  { value: "Năng lượng & Công nghiệp", label: "Năng lượng & Công nghiệp" },
  { value: "Đa ngành B2B", label: "Đa ngành B2B" },
  { value: "Sản xuất & Dệt may", label: "Sản xuất & Dệt may" },
  { value: "Bán lẻ & Chuỗi cửa hàng", label: "Bán lẻ & Chuỗi cửa hàng" },
  { value: "Khách sạn & Spa", label: "Khách sạn & Spa" },
  { value: "Phòng khám & Y tế", label: "Phòng khám & Y tế" },
  { value: "Tài chính & Pháp lý", label: "Tài chính & Pháp lý" },
  { value: "Logistics", label: "Logistics" },
  { value: "Giáo dục & Trường học", label: "Giáo dục & Trường học" },
] as const;

export const TECH_STACK_PRESETS = [
  "Next.js, TanStack Query, shadcn/ui, NestJS, PostgreSQL",
  "Next.js, Go, ClickHouse, Kafka, MebiOS",
  "Python, MebiOS Agent Protocol, FastAPI, TimescaleDB",
  "Next.js, WebRTC, FreeSWITCH, Redis, PostgreSQL",
] as const;
