import type {
  AiAlert,
  AiAlertRule,
  AiCustomerStage,
  AiLicensePlan,
  AiOverBudgetAction,
  AiPlanQuota,
  AiProvider,
  AiStageCost,
} from "@/features/ai-usage";

/** Dữ liệu mock chi phí AI tháng 11/2026 (tính đến 20/11) — thay bằng API BE khi có. */
export const AI_USAGE_MONTH = {
  label: "11/2026",
  start: "2026-11-01",
  end: "2026-11-20",
  daysElapsed: 20,
  daysInMonth: 30,
};

export interface MockAiProductUsage {
  productId: string;
  name: string;
  description: string;
  /** Request & token tháng tính đến hiện tại (mọi giai đoạn). */
  requests: number;
  tokensMillion: number;
  costByStage: AiStageCost;
  successRate: number | null;
  previousCost: number;
  monthlyBudget: number | null;
  overBudgetAction: AiOverBudgetAction;
}

export const INITIAL_AI_PRODUCT_USAGE: MockAiProductUsage[] = [
  {
    productId: "ai-chatbot",
    name: "AI Chatbot",
    description: "AI tư vấn, hỗ trợ tự động",
    requests: 412_300,
    tokensMillion: 386,
    costByStage: { demo: 180, trial: 610, paid: 2120 },
    successRate: 99.1,
    previousCost: 2480,
    monthlyBudget: 3000,
    overBudgetAction: "downgradeModel",
  },
  {
    productId: "context-hub",
    name: "Context Hub",
    description: "Lưu trữ, tổ chức và khai thác tri thức AI",
    requests: 158_200,
    tokensMillion: 214,
    costByStage: { demo: 120, trial: 260, paid: 1260 },
    successRate: 98.7,
    previousCost: 1310,
    monthlyBudget: 1500,
    overBudgetAction: "requireApproval",
  },
  {
    productId: "call-center",
    name: "Call Center",
    description: "Tổng đài, CSKH đa kênh",
    requests: 96_500,
    tokensMillion: 121,
    costByStage: { demo: 60, trial: 140, paid: 980 },
    successRate: 97.9,
    previousCost: 1150,
    monthlyBudget: 1500,
    overBudgetAction: "alertOnly",
  },
  {
    productId: "crm",
    name: "CRM",
    description: "Quản lý bán hàng, khách hàng",
    requests: 88_400,
    tokensMillion: 64,
    costByStage: { demo: 40, trial: 90, paid: 490 },
    successRate: 99.4,
    previousCost: 640,
    monthlyBudget: 900,
    overBudgetAction: "alertOnly",
  },
  {
    productId: "smart-contract",
    name: "Smart Contract",
    description: "Quản lý hợp đồng, tài liệu",
    requests: 18_900,
    tokensMillion: 52,
    costByStage: { demo: 40, trial: 70, paid: 420 },
    successRate: 98.1,
    previousCost: 410,
    monthlyBudget: 500,
    overBudgetAction: "blockRequests",
  },
  {
    productId: "cdp",
    name: "CDP",
    description: "Dữ liệu khách hàng, marketing",
    requests: 42_100,
    tokensMillion: 38,
    costByStage: { demo: 30, trial: 60, paid: 320 },
    successRate: 99.2,
    previousCost: 380,
    monthlyBudget: 600,
    overBudgetAction: "alertOnly",
  },
  {
    productId: "kpi-hr",
    name: "KPI, HR System",
    description: "Quản lý, đánh giá KPI, HR",
    requests: 26_700,
    tokensMillion: 22,
    costByStage: { demo: 10, trial: 20, paid: 160 },
    successRate: 99.6,
    previousCost: 205,
    monthlyBudget: 400,
    overBudgetAction: "alertOnly",
  },
  {
    productId: "e-commerce",
    name: "E-commerce",
    description: "Bán hàng đa kênh",
    requests: 31_600,
    tokensMillion: 19,
    costByStage: { demo: 10, trial: 10, paid: 140 },
    successRate: 99.5,
    previousCost: 150,
    monthlyBudget: 300,
    overBudgetAction: "alertOnly",
  },
  {
    productId: "data-warehouse",
    name: "Data Warehouse",
    description: "Kho dữ liệu, phân tích báo cáo",
    requests: 0,
    tokensMillion: 0,
    costByStage: { demo: 0, trial: 0, paid: 0 },
    successRate: null,
    previousCost: 0,
    monthlyBudget: null,
    overBudgetAction: "alertOnly",
  },
];

/** Chi phí AI toàn hệ thống theo ngày 01–20/11/2026 (USD). */
export const AI_DAILY_COST_CURRENT_MONTH = [
  310, 325, 298, 340, 352, 370, 288, 276, 365, 420, 432, 440, 415, 298, 305, 450, 466, 478, 482,
  530,
];

/** Chi phí AI 22–31/10/2026 — dùng cho kỳ "30 ngày gần nhất". */
export const AI_DAILY_COST_PREVIOUS_MONTH_TAIL = [300, 312, 268, 255, 320, 335, 340, 318, 322, 290];

export interface MockAiTenantUsage {
  tenantId: string;
  name: string;
  industry: string;
  customerType: string;
  stage: AiCustomerStage;
  plan: AiLicensePlan;
  requests: number;
  cost: number;
  monthlyQuota: number;
}

/** Phân bổ tenant mẫu theo AI Chatbot; sản phẩm khác được quy đổi theo tỷ lệ chi phí. */
export const AI_TENANT_USAGE_TEMPLATE: MockAiTenantUsage[] = [
  {
    tenantId: "tn-phuong-nam",
    name: "Dệt may Phương Nam",
    industry: "Dệt may",
    customerType: "Doanh nghiệp tư nhân",
    stage: "paid",
    plan: "enterprise",
    requests: 98_200,
    cost: 720,
    monthlyQuota: 800,
  },
  {
    tenantId: "tn-bien-xanh",
    name: "Khách sạn Biển Xanh",
    industry: "Khách sạn",
    customerType: "Doanh nghiệp tư nhân",
    stage: "paid",
    plan: "business",
    requests: 86_400,
    cost: 610,
    monthlyQuota: 500,
  },
  {
    tenantId: "tn-sen-vang",
    name: "Nhà hàng Sen Vàng",
    industry: "Nhà hàng",
    customerType: "Doanh nghiệp tư nhân",
    stage: "paid",
    plan: "business",
    requests: 71_300,
    cost: 480,
    monthlyQuota: 500,
  },
  {
    tenantId: "tn-an-tam",
    name: "Phòng khám An Tâm",
    industry: "Phòng khám",
    customerType: "Doanh nghiệp tư nhân",
    stage: "trial",
    plan: "trial",
    requests: 58_900,
    cost: 390,
    monthlyQuota: 300,
  },
  {
    tenantId: "tn-moc-an",
    name: "Cà phê Mộc An",
    industry: "Cà phê",
    customerType: "Doanh nghiệp tư nhân",
    stage: "paid",
    plan: "sme",
    requests: 44_100,
    cost: 310,
    monthlyQuota: 400,
  },
  {
    tenantId: "tn-anh-duong",
    name: "Trường THCS Ánh Dương",
    industry: "Trường học",
    customerType: "Cơ quan nhà nước",
    stage: "trial",
    plan: "trial",
    requests: 30_600,
    cost: 220,
    monthlyQuota: 300,
  },
  {
    tenantId: "tn-presale",
    name: "Demo pre-sale (nội bộ)",
    industry: "—",
    customerType: "Nội bộ",
    stage: "demo",
    plan: "demo",
    requests: 22_800,
    cost: 180,
    monthlyQuota: 200,
  },
];

export const AI_TENANT_TEMPLATE_PRODUCT_ID = "ai-chatbot";

type ModelShare = readonly [AiProvider, string, number];

export const AI_PRODUCT_MODEL_MIX: Record<string, readonly ModelShare[]> = {
  "ai-chatbot": [
    ["OpenAI", "GPT-4o", 0.62],
    ["Anthropic", "Claude Sonnet", 0.25],
    ["OpenAI", "GPT-4o mini", 0.1],
    ["OpenAI", "text-embedding-3-small", 0.03],
  ],
  "context-hub": [
    ["Anthropic", "Claude Sonnet", 0.7],
    ["Google", "Gemini 2.5 Flash", 0.25],
    ["OpenAI", "text-embedding-3-small", 0.05],
  ],
  "call-center": [
    ["Google", "Speech-to-Text", 0.85],
    ["OpenAI", "GPT-4o mini", 0.15],
  ],
  "smart-contract": [
    ["Anthropic", "Claude Sonnet", 0.8],
    ["OpenAI", "GPT-4o", 0.2],
  ],
};

export const AI_DEFAULT_MODEL_MIX: readonly ModelShare[] = [
  ["OpenAI", "GPT-4o", 0.55],
  ["OpenAI", "GPT-4o mini", 0.3],
  ["Google", "Gemini 2.5 Flash", 0.15],
];

export interface MockAiModelUsage {
  provider: AiProvider;
  model: string;
  usage: number;
  usageUnit: "millionTokens" | "minutes";
  cost: number;
  successRate: number;
  products: string[];
}

export const AI_MODEL_USAGE: MockAiModelUsage[] = [
  {
    provider: "OpenAI",
    model: "GPT-4o",
    usage: 312,
    usageUnit: "millionTokens",
    cost: 3120,
    successRate: 99.0,
    products: ["AI Chatbot", "CRM", "CDP", "E-commerce", "Smart Contract"],
  },
  {
    provider: "Anthropic",
    model: "Claude Sonnet",
    usage: 168,
    usageUnit: "millionTokens",
    cost: 2450,
    successRate: 98.8,
    products: ["Context Hub", "Smart Contract", "AI Chatbot"],
  },
  {
    provider: "Google",
    model: "Speech-to-Text",
    usage: 62_500,
    usageUnit: "minutes",
    cost: 1000,
    successRate: 97.6,
    products: ["Call Center"],
  },
  {
    provider: "OpenAI",
    model: "GPT-4o mini",
    usage: 280,
    usageUnit: "millionTokens",
    cost: 520,
    successRate: 99.3,
    products: ["AI Chatbot", "Call Center", "KPI, HR System"],
  },
  {
    provider: "Google",
    model: "Gemini 2.5 Flash",
    usage: 96,
    usageUnit: "millionTokens",
    cost: 460,
    successRate: 98.9,
    products: ["Context Hub", "CRM"],
  },
  {
    provider: "OpenAI",
    model: "text-embedding-3-small",
    usage: 60,
    usageUnit: "millionTokens",
    cost: 90,
    successRate: 99.9,
    products: ["AI Chatbot", "Context Hub"],
  },
];

export const AI_PLAN_QUOTAS: AiPlanQuota[] = [
  {
    plan: "demo",
    quotaUsd: 200,
    quotaPeriod: "month",
    tenantCount: 6,
    overQuotaCount: 0,
    action: "block",
  },
  {
    plan: "trial",
    quotaUsd: 300,
    quotaPeriod: "trial",
    tenantCount: 14,
    overQuotaCount: 2,
    action: "throttle",
  },
  {
    plan: "sme",
    quotaUsd: 400,
    quotaPeriod: "month",
    tenantCount: 38,
    overQuotaCount: 1,
    action: "chargeOverage",
  },
  {
    plan: "business",
    quotaUsd: 500,
    quotaPeriod: "month",
    tenantCount: 21,
    overQuotaCount: 3,
    action: "chargeOverage",
  },
  {
    plan: "enterprise",
    quotaUsd: 800,
    quotaPeriod: "month",
    tenantCount: 7,
    overQuotaCount: 0,
    action: "alertOnly",
  },
];

export const INITIAL_AI_ALERT_RULES: AiAlertRule[] = [
  { id: "rule-budget-80", kind: "budget80Percent", enabled: true },
  { id: "rule-budget-100", kind: "budget100Percent", enabled: true },
  { id: "rule-forecast", kind: "forecastOverBudget", enabled: true },
  { id: "rule-tenant-quota", kind: "tenantOverQuota", enabled: true },
  { id: "rule-error-rate", kind: "errorRateSpike", enabled: false },
];

export const AI_ALERTS: AiAlert[] = [
  {
    id: "al-05",
    occurredAt: "2026-11-20T09:12:00+07:00",
    kind: "tenantOverQuota",
    productName: "AI Chatbot",
    tenantName: "Khách sạn Biển Xanh",
    plan: "business",
    used: 610,
    limit: 500,
    percent: 122,
  },
  {
    id: "al-04",
    occurredAt: "2026-11-20T08:30:00+07:00",
    kind: "productNearBudget",
    productName: "AI Chatbot",
    used: 2910,
    limit: 3000,
    percent: 97,
  },
  {
    id: "al-03",
    occurredAt: "2026-11-19T16:45:00+07:00",
    kind: "productOverBudget",
    productName: "Smart Contract",
    used: 530,
    limit: 500,
    percent: 106,
    actionTaken: "blocked",
  },
  {
    id: "al-02",
    occurredAt: "2026-11-18T11:02:00+07:00",
    kind: "productOverBudget",
    productName: "Context Hub",
    used: 1640,
    limit: 1500,
    percent: 109,
    actionTaken: "pendingApproval",
  },
  {
    id: "al-01",
    occurredAt: "2026-11-17T14:20:00+07:00",
    kind: "tenantOverQuota",
    productName: "AI Chatbot",
    tenantName: "Phòng khám An Tâm",
    plan: "trial",
    used: 390,
    limit: 300,
    percent: 130,
    actionTaken: "throttled",
  },
];
