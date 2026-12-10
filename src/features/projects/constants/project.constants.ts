export const PROJECT_LIFECYCLE = {
  PLANNED: "PLANNED",
  IN_PROGRESS: "IN_PROGRESS",
  ON_HOLD: "ON_HOLD",
  ACCEPTED: "ACCEPTED",
  CANCELLED: "CANCELLED",
} as const;

export type ProjectLifecycleStatus = (typeof PROJECT_LIFECYCLE)[keyof typeof PROJECT_LIFECYCLE];

export const PROJECT_LIFECYCLE_LIST: readonly ProjectLifecycleStatus[] = [
  PROJECT_LIFECYCLE.PLANNED,
  PROJECT_LIFECYCLE.IN_PROGRESS,
  PROJECT_LIFECYCLE.ON_HOLD,
  PROJECT_LIFECYCLE.ACCEPTED,
  PROJECT_LIFECYCLE.CANCELLED,
];

export const PROJECT_SCHEDULE = {
  NOT_ASSESSED: "NOT_ASSESSED",
  ON_TRACK: "ON_TRACK",
  AT_RISK: "AT_RISK",
  DELAYED: "DELAYED",
} as const;

export type ProjectScheduleStatus = (typeof PROJECT_SCHEDULE)[keyof typeof PROJECT_SCHEDULE];

export const PROJECT_SCHEDULE_LIST: readonly ProjectScheduleStatus[] = [
  PROJECT_SCHEDULE.NOT_ASSESSED,
  PROJECT_SCHEDULE.ON_TRACK,
  PROJECT_SCHEDULE.AT_RISK,
  PROJECT_SCHEDULE.DELAYED,
];

export const NEXT_LIFECYCLE: Record<ProjectLifecycleStatus, ProjectLifecycleStatus | null> = {
  PLANNED: PROJECT_LIFECYCLE.IN_PROGRESS,
  IN_PROGRESS: PROJECT_LIFECYCLE.ACCEPTED,
  ON_HOLD: PROJECT_LIFECYCLE.IN_PROGRESS,
  ACCEPTED: null,
  CANCELLED: null,
};

/** Đổi status đi từ các trạng thái này cần lý do (+ quyền DocumentCorrect trên BE). */
export const isClosedLifecycleStatus = (status: string): boolean =>
  status === PROJECT_LIFECYCLE.ACCEPTED || status === PROJECT_LIFECYCLE.CANCELLED;

export const LIFECYCLE_COUNT_KEY = {
  PLANNED: "planned",
  IN_PROGRESS: "inProgress",
  ON_HOLD: "onHold",
  ACCEPTED: "accepted",
  CANCELLED: "cancelled",
} as const satisfies Record<
  ProjectLifecycleStatus,
  "planned" | "inProgress" | "onHold" | "accepted" | "cancelled"
>;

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

export const PROJECT_PROGRESS_METHOD = {
  MANUAL: "MANUAL",
} as const;

/** Chi phí đã dùng (% dự toán) vượt tiến độ quá ngưỡng này thì cảnh báo nguy cơ vượt ngân sách. */
export const COST_BURN_TOLERANCE_PERCENT = 10;

export const TECH_STACK_PRESETS = [
  "Next.js, TanStack Query, shadcn/ui, NestJS, PostgreSQL",
  "Next.js, Go, ClickHouse, Kafka, MebiOS",
  "Python, MebiOS Agent Protocol, FastAPI, TimescaleDB",
  "Next.js, WebRTC, FreeSWITCH, Redis, PostgreSQL",
] as const;

export const isLifecycleStatus = (value: string): value is ProjectLifecycleStatus =>
  (PROJECT_LIFECYCLE_LIST as readonly string[]).includes(value);

export const isScheduleStatus = (value: string): value is ProjectScheduleStatus =>
  (PROJECT_SCHEDULE_LIST as readonly string[]).includes(value);

export const isArchitecture = (value: string): value is ProjectArchitecture =>
  (PROJECT_ARCHITECTURE_LIST as readonly string[]).includes(value);

/** Gợi ý vai trò sản phẩm trong dự án (`relationType`). BE nhận chuỗi tự do, phân biệt hoa thường. */
export const PROJECT_PRODUCT_RELATION = {
  DEVELOPMENT: "DEVELOPMENT",
  IMPLEMENTATION: "IMPLEMENTATION",
  INTEGRATION: "INTEGRATION",
  MAINTENANCE: "MAINTENANCE",
} as const;

export type ProjectProductRelation =
  (typeof PROJECT_PRODUCT_RELATION)[keyof typeof PROJECT_PRODUCT_RELATION];

export const PROJECT_PRODUCT_RELATION_LIST: readonly ProjectProductRelation[] =
  Object.values(PROJECT_PRODUCT_RELATION);

export const isProductRelation = (value: string): value is ProjectProductRelation =>
  (PROJECT_PRODUCT_RELATION_LIST as readonly string[]).includes(value);

export const PROJECT_CONTRACT_STATUS = {
  DRAFT: "DRAFT",
  SIGNED: "SIGNED",
  EFFECTIVE: "EFFECTIVE",
  EXPIRED: "EXPIRED",
  LIQUIDATED: "LIQUIDATED",
  TERMINATED: "TERMINATED",
} as const;

export type ProjectContractStatus =
  (typeof PROJECT_CONTRACT_STATUS)[keyof typeof PROJECT_CONTRACT_STATUS];

export const PROJECT_CONTRACT_STATUS_LIST: readonly ProjectContractStatus[] =
  Object.values(PROJECT_CONTRACT_STATUS);

export const isContractStatus = (value: string): value is ProjectContractStatus =>
  (PROJECT_CONTRACT_STATUS_LIST as readonly string[]).includes(value);

/**
 * Trạng thái Phase. Năm mã đầu là bộ GHI mới (FE_PROJECT_RECEIPT_FINANCE_CONTRACT);
 * bốn mã cuối là legacy: Phase cũ vẫn có thể mang chúng, chỉ đọc và hiển thị, FE không tự đổi.
 */
export const PROJECT_PHASE_STATUS = {
  NOT_ACCEPTED: "NOT_ACCEPTED",
  UAT: "UAT",
  PENDING_ACCEPTANCE: "PENDING_ACCEPTANCE",
  PARTIALLY_ACCEPTED: "PARTIALLY_ACCEPTED",
  ACCEPTED: "ACCEPTED",
  PLANNED: "PLANNED",
  IN_PROGRESS: "IN_PROGRESS",
  ON_HOLD: "ON_HOLD",
  CANCELLED: "CANCELLED",
} as const;

export type ProjectPhaseStatus = (typeof PROJECT_PHASE_STATUS)[keyof typeof PROJECT_PHASE_STATUS];

export const PROJECT_PHASE_STATUS_LIST: readonly ProjectPhaseStatus[] =
  Object.values(PROJECT_PHASE_STATUS);

/** Bộ trạng thái được phép ghi; dùng khi lookups chưa trả danh sách. */
export const PROJECT_PHASE_WRITE_STATUS_LIST: readonly ProjectPhaseStatus[] = [
  PROJECT_PHASE_STATUS.NOT_ACCEPTED,
  PROJECT_PHASE_STATUS.UAT,
  PROJECT_PHASE_STATUS.PENDING_ACCEPTANCE,
  PROJECT_PHASE_STATUS.PARTIALLY_ACCEPTED,
  PROJECT_PHASE_STATUS.ACCEPTED,
];

export const isPhaseStatus = (value: string): value is ProjectPhaseStatus =>
  (PROJECT_PHASE_STATUS_LIST as readonly string[]).includes(value);

/** Trạng thái thanh toán Phase do người dùng chọn — tách khỏi trạng thái nghiệm thu; `null` = chưa chọn. */
export const PROJECT_PHASE_PAYMENT_STATUS = {
  NOT_RECEIVED: "NOT_RECEIVED",
  PARTIAL: "PARTIAL",
  COLLECTED: "COLLECTED",
} as const;

export type ProjectPhasePaymentStatus =
  (typeof PROJECT_PHASE_PAYMENT_STATUS)[keyof typeof PROJECT_PHASE_PAYMENT_STATUS];

export const PROJECT_PHASE_PAYMENT_STATUS_LIST: readonly ProjectPhasePaymentStatus[] =
  Object.values(PROJECT_PHASE_PAYMENT_STATUS);

/** Giá trị form cho "Chưa chọn" — Radix Select không nhận item rỗng; gửi BE là `null`. */
export const PHASE_PAYMENT_STATUS_NONE = "NONE" as const;

export const PHASE_PAYMENT_STATUS_TONE: Record<
  ProjectPhasePaymentStatus,
  "success" | "warning" | "info"
> = {
  NOT_RECEIVED: "warning",
  PARTIAL: "info",
  COLLECTED: "success",
};

/** `RECEIPT_NET`: mô hình thực thu chưa VAT; `LEGACY`: số cũ, đọc theo nguồn cũ. */
export const PROJECT_PHASE_FINANCE_MODE = {
  RECEIPT_NET: "RECEIPT_NET",
  LEGACY: "LEGACY",
} as const;

export type ProjectPhaseFinanceMode =
  (typeof PROJECT_PHASE_FINANCE_MODE)[keyof typeof PROJECT_PHASE_FINANCE_MODE];

export const PROJECT_FINANCE_SNAPSHOT_SOURCE = {
  PHASE_ROLLUP: "PHASE_ROLLUP",
  LEGACY_MANUAL: "LEGACY_MANUAL",
} as const;

export type ProjectFinanceSnapshotSource =
  (typeof PROJECT_FINANCE_SNAPSHOT_SOURCE)[keyof typeof PROJECT_FINANCE_SNAPSHOT_SOURCE];

/** Sáu nhóm cơ cấu chi phí cấp dự án. Mã gửi đúng chuỗi BE nhận ở `costBreakdown.items.category`. */
export const PROJECT_COST_CATEGORIES = [
  "PERSONNEL",
  "INFRA_CLOUD",
  "EQUIPMENT_IOT",
  "OUTSOURCE",
  "OPERATIONS",
  "OTHER",
] as const;

export type ProjectCostCategory = (typeof PROJECT_COST_CATEGORIES)[number];

export const PROJECT_RESOURCE_ROLES = [
  "dev",
  "ba",
  "qa",
  "implementation",
  "supportOps",
  "pmo",
] as const;

export type ProjectResourceRole = (typeof PROJECT_RESOURCE_ROLES)[number];

/** Tình trạng mô tả của tài liệu, không điều khiển quy trình ký. */
export const PROJECT_DOCUMENT_STATUSES = ["UNSIGNED", "SIGNED", "RECONCILING"] as const;

export type ProjectDocumentStatus = (typeof PROJECT_DOCUMENT_STATUSES)[number];
