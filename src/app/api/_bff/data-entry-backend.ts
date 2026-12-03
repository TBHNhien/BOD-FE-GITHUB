import { NextResponse } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import {
  buildEmptyAccounting,
  buildEmptyFinance,
  buildEmptyHr,
  buildEmptySaasCosts,
  type DataEntryMockState,
} from "@/app/api/_mock-db/data-entry.mock";
import { getMockDb } from "@/app/api/_mock-db/store";
import type {
  AccountingMonthData,
  ClosingStatus,
  DataEntryAuditMeta,
  FinanceMonthData,
  HrMonthData,
  PaymentMilestoneRecord,
  PlannedExpenseRecord,
  SaasCostsMonthData,
  SaasSubscriptionRecord,
} from "@/features/data-entry";
import { BackendApiPaths } from "@/shared/api/api-routes";
import type { ApiResponse } from "@/shared/types/api.type";

/**
 * Cầu nối màn Nhập số liệu ⇄ BE (`/api/monthly-metrics`, `/api/planned-expenses`, `/api/payment-milestones`,
 * `/api/saas-subscriptions`, `/api/v1/dashboard/executive/manual-entries`).
 * BE chưa triển khai các API này (trả 404) thì tự lùi về kho mock trong bộ nhớ để màn vẫn dùng được;
 * mọi lỗi khác (401, 403, 5xx, mất mạng) trả nguyên về trình duyệt, KHÔNG lùi về mock.
 */

type BackendSection =
  | "FINANCE"
  | "BALANCE_SHEET"
  | "CASH_FUND"
  | "HR_METRICS"
  | "HIRING_PLAN"
  | "PERSONNEL_COST"
  | "SAAS_COST";

interface BackendAudit {
  createdAt: string | null;
  lastModifiedAt: string | null;
}

interface BackendSheet extends BackendAudit {
  periodStart: string;
  section: BackendSection;
  closingStatus: ClosingStatus | null;
  notes: string | null;
  values: Record<string, number>;
}

type BackendPlannedExpense = Omit<PlannedExpenseRecord, keyof DataEntryAuditMeta> & BackendAudit;
type BackendPaymentMilestone = Omit<PaymentMilestoneRecord, keyof DataEntryAuditMeta> &
  BackendAudit;
type BackendSubscription = Omit<SaasSubscriptionRecord, keyof DataEntryAuditMeta> & BackendAudit;

interface BackendManualEntries {
  sheets: BackendSheet[];
  plannedExpenses: BackendPlannedExpense[];
  paymentMilestones: BackendPaymentMilestone[];
  subscriptions: BackendSubscription[];
}

export interface SectionWrite {
  section: BackendSection;
  values: Record<string, number | null>;
  notes: string | null;
  closingStatus?: ClosingStatus | null;
}

type BackendMethod = "GET" | "POST" | "PUT" | "DELETE";

type BackendResult<T> =
  { ok: true; data: T } | { ok: false; status: number; response: NextResponse };

export type DataEntrySource = "backend" | "mock";

export type DataEntryAccess =
  { kind: "error"; response: NextResponse } | { kind: DataEntrySource; state: DataEntryMockState };

const callBackend = async <T>(
  request: Request,
  backendPath: string,
  method: BackendMethod = "GET",
  body?: unknown,
): Promise<BackendResult<T>> => {
  const response = await forwardBackendJson<T>({ request, backendPath, method, body });
  if (response.status === 200) {
    const payload = (await response.clone().json()) as ApiResponse<T | null>;
    if (payload.result) return { ok: true, data: payload.data as T };
  }
  return { ok: false, status: response.status, response };
};

/* ── Nguồn dữ liệu: BE có API hay chưa ── */

const BACKEND_PRESENT_TTL_MS = 5 * 60_000;
const BACKEND_MISSING_TTL_MS = 60_000;
let sourceCache: { source: DataEntrySource; expiresAt: number } | null = null;

const rememberSource = (source: DataEntrySource): DataEntrySource => {
  const ttl = source === "backend" ? BACKEND_PRESENT_TTL_MS : BACKEND_MISSING_TTL_MS;
  sourceCache = { source, expiresAt: Date.now() + ttl };
  return source;
};

/** 404 trên một endpoint danh sách nghĩa là BE chưa có route; 403 nghĩa là có route nhưng thiếu quyền. */
export const resolveDataEntrySource = async (
  request: Request,
): Promise<DataEntrySource | NextResponse> => {
  if (sourceCache && Date.now() < sourceCache.expiresAt) return sourceCache.source;

  const probe = await callBackend<unknown>(
    request,
    `${BackendApiPaths.DATA_ENTRY.MONTHLY_METRICS}?from=2000-01-01&to=2000-01-01`,
  );
  if (probe.ok || probe.status === 403) return rememberSource("backend");
  if (probe.status === 404) return rememberSource("mock");
  return probe.response;
};

/* ── Sheet BE ⇄ kiểu của màn nhập liệu ── */

const pick = (sheet: BackendSheet | undefined, code: string): number | null =>
  sheet?.values[code] ?? null;

const earliest = (values: (string | null | undefined)[]): string | null =>
  values.filter((v): v is string => Boolean(v)).sort()[0] ?? null;

const latest = (values: (string | null | undefined)[]): string | null =>
  values
    .filter((v): v is string => Boolean(v))
    .sort()
    .at(-1) ?? null;

const auditOf = (sheets: (BackendSheet | undefined)[]): DataEntryAuditMeta => ({
  createdAt: earliest(sheets.map((s) => s?.createdAt)),
  updatedAt: latest(sheets.map((s) => s?.lastModifiedAt)),
  // BE trả id người sửa (lastModifierId), chưa trả tên.
  updatedBy: null,
});

const emptyState = (): DataEntryMockState => ({
  financeByMonth: {},
  accountingByMonth: {},
  hrByMonth: {},
  saasCostsByMonth: {},
  plannedExpenses: [],
  paymentMilestones: [],
  subscriptions: [],
});

const applySheets = (state: DataEntryMockState, sheets: BackendSheet[]): void => {
  const byMonth = new Map<string, Partial<Record<BackendSection, BackendSheet>>>();
  for (const sheet of sheets) {
    const month = sheet.periodStart.slice(0, 7);
    const sections = byMonth.get(month) ?? {};
    sections[sheet.section] = sheet;
    byMonth.set(month, sections);
  }

  for (const [month, sections] of byMonth) {
    const finance = sections.FINANCE;
    if (finance) {
      state.financeByMonth[month] = {
        ...buildEmptyFinance(month),
        revenue: {
          project: pick(finance, "revenueProject"),
          saas: pick(finance, "revenueSaas"),
          service: pick(finance, "revenueService"),
          other: pick(finance, "revenueOther"),
        },
        costOfGoods: {
          project: pick(finance, "cogsProject"),
          saas: pick(finance, "cogsSaas"),
          service: pick(finance, "cogsService"),
          other: pick(finance, "cogsOther"),
        },
        taxAmount: pick(finance, "taxAmount"),
        notes: finance.notes,
        ...auditOf([finance]),
      };
    }

    const balance = sections.BALANCE_SHEET;
    const fund = sections.CASH_FUND;
    if (balance || fund) {
      state.accountingByMonth[month] = {
        ...buildEmptyAccounting(month),
        balanceSheet: {
          currentAssets: pick(balance, "currentAssets"),
          nonCurrentAssets: pick(balance, "nonCurrentAssets"),
          currentLiabilities: pick(balance, "currentLiabilities"),
          longTermLiabilities: pick(balance, "longTermLiabilities"),
          equity: pick(balance, "equity"),
          closingStatus: balance?.closingStatus ?? "OPEN",
          notes: balance?.notes ?? null,
        },
        cashFund: {
          bankBalance: pick(fund, "bankBalance"),
          cashOnHand: pick(fund, "cashOnHand"),
          operatingReserveMonths: pick(fund, "operatingReserveMonths"),
          notes: fund?.notes ?? null,
        },
        ...auditOf([balance, fund]),
      };
    }

    const metrics = sections.HR_METRICS;
    const hiring = sections.HIRING_PLAN;
    const cost = sections.PERSONNEL_COST;
    if (metrics || hiring || cost) {
      state.hrByMonth[month] = {
        ...buildEmptyHr(month),
        metrics: {
          trainingHours: pick(metrics, "trainingHours"),
          mandatoryTrainingPercent: pick(metrics, "mandatoryTrainingPercent"),
          enps: pick(metrics, "enps"),
          headcount: pick(metrics, "headcount"),
        },
        hiringPlan: { plannedHires: pick(hiring, "plannedHires"), notes: hiring?.notes ?? null },
        personnelCost: {
          baseSalary: pick(cost, "baseSalary"),
          bonusAllowance: pick(cost, "bonusAllowance"),
          insuranceWelfare: pick(cost, "insuranceWelfare"),
          trainingRecruiting: pick(cost, "trainingRecruiting"),
          notes: cost?.notes ?? null,
        },
        ...auditOf([metrics, hiring, cost]),
      };
    }

    const saasCost = sections.SAAS_COST;
    if (saasCost) {
      state.saasCostsByMonth[month] = {
        ...buildEmptySaasCosts(month),
        infrastructure: pick(saasCost, "infrastructure"),
        support: pick(saasCost, "support"),
        rnd: pick(saasCost, "rnd"),
        other: pick(saasCost, "other"),
        notes: saasCost.notes,
        ...auditOf([saasCost]),
      };
    }
  }
};

const toRecordAudit = (item: BackendAudit): DataEntryAuditMeta => ({
  createdAt: item.createdAt,
  updatedAt: item.lastModifiedAt ?? item.createdAt,
  updatedBy: null,
});

const toPlannedExpenseRecord = (item: BackendPlannedExpense): PlannedExpenseRecord => ({
  id: item.id,
  title: item.title,
  categoryId: item.categoryId,
  categoryCode: item.categoryCode,
  categoryName: item.categoryName,
  dueDate: item.dueDate,
  amount: item.amount,
  approvalStatus: item.approvalStatus,
  notes: item.notes,
  ...toRecordAudit(item),
});

const toPaymentMilestoneRecord = (item: BackendPaymentMilestone): PaymentMilestoneRecord => ({
  id: item.id,
  projectId: item.projectId,
  projectName: item.projectName,
  title: item.title,
  dueDate: item.dueDate,
  amount: item.amount,
  status: item.status,
  paidDate: item.paidDate,
  paidAmount: item.paidAmount,
  notes: item.notes,
  ...toRecordAudit(item),
});

const toSubscriptionRecord = (item: BackendSubscription): SaasSubscriptionRecord => ({
  id: item.id,
  productId: item.productId,
  productName: item.productName,
  customerName: item.customerName,
  planTier: item.planTier,
  mrr: item.mrr,
  startDate: item.startDate,
  endDate: item.endDate,
  status: item.status,
  renewedAt: item.renewedAt,
  notes: item.notes,
  ...toRecordAudit(item),
});

/* ── Đọc ── */

/** Một danh sách người dùng không có quyền xem thì coi như trống, để các tab còn lại vẫn dùng được. */
const readList = async <TBackend, TRecord>(
  request: Request,
  path: string,
  map: (item: TBackend) => TRecord,
): Promise<TRecord[] | NextResponse> => {
  const result = await callBackend<TBackend[]>(request, path);
  if (result.ok) return result.data.map(map);
  if (result.status === 403) return [];
  return result.response;
};

interface OpenOptions {
  fromMonth: string;
  toMonth: string;
  /** Kèm ba danh sách (dự chi, thu tiền, thuê bao) — cần cho trạng thái nhập liệu. */
  lists?: boolean;
}

/** Mở dữ liệu nhập liệu của một khoảng tháng `YYYY-MM` cho các route của màn Nhập số liệu. */
export const openDataEntry = async (
  request: Request,
  { fromMonth, toMonth, lists = false }: OpenOptions,
): Promise<DataEntryAccess> => {
  const source = await resolveDataEntrySource(request);
  if (source instanceof NextResponse) return { kind: "error", response: source };
  if (source === "mock") return { kind: "mock", state: getMockDb().dataEntry };

  const sheets = await callBackend<BackendSheet[]>(
    request,
    `${BackendApiPaths.DATA_ENTRY.MONTHLY_METRICS}?from=${fromMonth}-01&to=${toMonth}-01`,
  );
  if (!sheets.ok) return { kind: "error", response: sheets.response };

  const state = emptyState();
  applySheets(state, sheets.data);
  if (!lists) return { kind: "backend", state };

  const planned = await readList(
    request,
    BackendApiPaths.DATA_ENTRY.PLANNED_EXPENSES,
    toPlannedExpenseRecord,
  );
  if (planned instanceof NextResponse) return { kind: "error", response: planned };
  const milestones = await readList(
    request,
    BackendApiPaths.DATA_ENTRY.PAYMENT_MILESTONES,
    toPaymentMilestoneRecord,
  );
  if (milestones instanceof NextResponse) return { kind: "error", response: milestones };
  const subscriptions = await readList(
    request,
    BackendApiPaths.DATA_ENTRY.SAAS_SUBSCRIPTIONS,
    toSubscriptionRecord,
  );
  if (subscriptions instanceof NextResponse) return { kind: "error", response: subscriptions };

  state.plannedExpenses = planned;
  state.paymentMilestones = milestones;
  state.subscriptions = subscriptions;
  return { kind: "backend", state };
};

/**
 * Dữ liệu nhập liệu cho dashboard 1.1 · 1.2 · 1.3: một lệnh gọi, dùng quyền xem dashboard
 * (người xem không cần quyền nhập liệu).
 */
export const openDashboardEntries = async (
  request: Request,
  fromMonth: string,
  toMonth: string,
): Promise<DataEntryAccess> => {
  if (sourceCache?.source === "mock" && Date.now() < sourceCache.expiresAt) {
    return { kind: "mock", state: getMockDb().dataEntry };
  }

  const feed = await callBackend<BackendManualEntries>(
    request,
    `${BackendApiPaths.DASHBOARD.MANUAL_ENTRIES}?from=${fromMonth}-01&to=${toMonth}-01`,
  );
  if (!feed.ok) {
    if (feed.status !== 404) return { kind: "error", response: feed.response };
    rememberSource("mock");
    return { kind: "mock", state: getMockDb().dataEntry };
  }

  rememberSource("backend");
  const state = emptyState();
  applySheets(state, feed.data.sheets);
  state.plannedExpenses = feed.data.plannedExpenses.map(toPlannedExpenseRecord);
  state.paymentMilestones = feed.data.paymentMilestones.map(toPaymentMilestoneRecord);
  state.subscriptions = feed.data.subscriptions.map(toSubscriptionRecord);
  return { kind: "backend", state };
};

/* ── Ghi theo tháng ── */

export const financeSections = (data: FinanceMonthData): SectionWrite[] => [
  {
    section: "FINANCE",
    values: {
      revenueProject: data.revenue.project,
      revenueSaas: data.revenue.saas,
      revenueService: data.revenue.service,
      revenueOther: data.revenue.other,
      cogsProject: data.costOfGoods.project,
      cogsSaas: data.costOfGoods.saas,
      cogsService: data.costOfGoods.service,
      cogsOther: data.costOfGoods.other,
      taxAmount: data.taxAmount,
    },
    notes: data.notes,
  },
];

export const accountingSections = ({
  balanceSheet,
  cashFund,
}: AccountingMonthData): SectionWrite[] => {
  const balanceValues = {
    currentAssets: balanceSheet.currentAssets,
    nonCurrentAssets: balanceSheet.nonCurrentAssets,
    currentLiabilities: balanceSheet.currentLiabilities,
    longTermLiabilities: balanceSheet.longTermLiabilities,
    equity: balanceSheet.equity,
  };
  // "OPEN" là mặc định của form: không có số, không có ghi chú thì coi như chưa nhập gì.
  const balanceUntouched =
    Object.values(balanceValues).every((v) => v === null) &&
    !balanceSheet.notes &&
    balanceSheet.closingStatus === "OPEN";

  return [
    {
      section: "BALANCE_SHEET",
      values: balanceValues,
      notes: balanceSheet.notes,
      closingStatus: balanceUntouched ? null : balanceSheet.closingStatus,
    },
    {
      section: "CASH_FUND",
      values: {
        bankBalance: cashFund.bankBalance,
        cashOnHand: cashFund.cashOnHand,
        operatingReserveMonths: cashFund.operatingReserveMonths,
      },
      notes: cashFund.notes,
    },
  ];
};

export const hrSections = ({ metrics, hiringPlan, personnelCost }: HrMonthData): SectionWrite[] => [
  {
    section: "HR_METRICS",
    values: {
      trainingHours: metrics.trainingHours,
      mandatoryTrainingPercent: metrics.mandatoryTrainingPercent,
      enps: metrics.enps,
      headcount: metrics.headcount,
    },
    notes: null,
  },
  {
    section: "HIRING_PLAN",
    values: { plannedHires: hiringPlan.plannedHires },
    notes: hiringPlan.notes,
  },
  {
    section: "PERSONNEL_COST",
    values: {
      baseSalary: personnelCost.baseSalary,
      bonusAllowance: personnelCost.bonusAllowance,
      insuranceWelfare: personnelCost.insuranceWelfare,
      trainingRecruiting: personnelCost.trainingRecruiting,
    },
    notes: personnelCost.notes,
  },
];

export const saasCostSections = (data: SaasCostsMonthData): SectionWrite[] => [
  {
    section: "SAAS_COST",
    values: {
      infrastructure: data.infrastructure,
      support: data.support,
      rnd: data.rnd,
      other: data.other,
    },
    notes: data.notes,
  },
];

/** Lưu lần lượt từng mục của tháng; trả về response lỗi đầu tiên, hoặc `null` khi xong. */
export const saveSections = async (
  request: Request,
  month: string,
  sections: SectionWrite[],
): Promise<NextResponse | null> => {
  for (const { section, values, notes, closingStatus = null } of sections) {
    const result = await callBackend<BackendSheet>(
      request,
      BackendApiPaths.DATA_ENTRY.MONTHLY_METRIC_SECTION(`${month}-01`, section),
      "PUT",
      { values, notes, closingStatus },
    );
    if (!result.ok) return result.response;
  }
  return null;
};

/* ── Ba danh sách: dự chi, thu tiền, thuê bao ── */

const ok = <T>(data: T, message = "OK") =>
  NextResponse.json({ result: true, data, message, statusCode: 200 });

/** Khoảng ngày của một tháng `YYYY-MM` dưới dạng query `from`/`to` của BE. */
const monthRangeQuery = (month: string | null): string => {
  if (!month || month === "all") return "";
  const [year, monthNumber] = month.split("-").map(Number);
  const lastDay = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  return `from=${month}-01&to=${month}-${String(lastDay).padStart(2, "0")}`;
};

const withQuery = (path: string, parts: string[]): string => {
  const query = parts.filter(Boolean).join("&");
  return query ? `${path}?${query}` : path;
};

const statusQuery = (status: string | null): string =>
  status && status !== "all" ? `status=${encodeURIComponent(status)}` : "";

const listResponse = async <TBackend, TRecord>(
  request: Request,
  path: string,
  map: (item: TBackend) => TRecord,
): Promise<NextResponse> => {
  const result = await callBackend<TBackend[]>(request, path);
  if (!result.ok) return result.response;
  const items = result.data.map(map);
  return ok({ items, total: items.length });
};

const writeResponse = async <TBackend, TRecord>(
  request: Request,
  path: string,
  method: "POST" | "PUT",
  body: unknown,
  map: (item: TBackend) => TRecord,
): Promise<NextResponse> => {
  const result = await callBackend<TBackend>(request, path, method, body);
  return result.ok ? ok(map(result.data)) : result.response;
};

const deleteResponse = async (request: Request, path: string): Promise<NextResponse> => {
  const result = await callBackend<null>(request, path, "DELETE");
  return result.ok ? ok(null) : result.response;
};

export const backendPlannedExpenses = {
  list: (request: Request, month: string | null, status: string | null) =>
    listResponse(
      request,
      withQuery(BackendApiPaths.DATA_ENTRY.PLANNED_EXPENSES, [
        monthRangeQuery(month),
        statusQuery(status),
      ]),
      toPlannedExpenseRecord,
    ),
  create: (request: Request, body: unknown) =>
    writeResponse(
      request,
      BackendApiPaths.DATA_ENTRY.PLANNED_EXPENSES,
      "POST",
      body,
      toPlannedExpenseRecord,
    ),
  update: (request: Request, id: string, body: unknown) =>
    writeResponse(
      request,
      BackendApiPaths.DATA_ENTRY.PLANNED_EXPENSE(id),
      "PUT",
      body,
      toPlannedExpenseRecord,
    ),
  decide: (request: Request, id: string, decision: "approve" | "reject") =>
    writeResponse(
      request,
      `${BackendApiPaths.DATA_ENTRY.PLANNED_EXPENSE(id)}/${decision}`,
      "POST",
      {},
      toPlannedExpenseRecord,
    ),
  remove: (request: Request, id: string) =>
    deleteResponse(request, BackendApiPaths.DATA_ENTRY.PLANNED_EXPENSE(id)),
};

export const backendPaymentMilestones = {
  list: (request: Request, month: string | null, status: string | null) =>
    listResponse(
      request,
      withQuery(BackendApiPaths.DATA_ENTRY.PAYMENT_MILESTONES, [
        monthRangeQuery(month),
        statusQuery(status),
      ]),
      toPaymentMilestoneRecord,
    ),
  create: (request: Request, body: unknown) =>
    writeResponse(
      request,
      BackendApiPaths.DATA_ENTRY.PAYMENT_MILESTONES,
      "POST",
      body,
      toPaymentMilestoneRecord,
    ),
  update: (request: Request, id: string, body: unknown) =>
    writeResponse(
      request,
      BackendApiPaths.DATA_ENTRY.PAYMENT_MILESTONE(id),
      "PUT",
      body,
      toPaymentMilestoneRecord,
    ),
  remove: (request: Request, id: string) =>
    deleteResponse(request, BackendApiPaths.DATA_ENTRY.PAYMENT_MILESTONE(id)),
};

export const backendSubscriptions = {
  list: (request: Request, status: string | null) =>
    listResponse(
      request,
      withQuery(BackendApiPaths.DATA_ENTRY.SAAS_SUBSCRIPTIONS, [statusQuery(status)]),
      toSubscriptionRecord,
    ),
  create: (request: Request, body: unknown) =>
    writeResponse(
      request,
      BackendApiPaths.DATA_ENTRY.SAAS_SUBSCRIPTIONS,
      "POST",
      body,
      toSubscriptionRecord,
    ),
  update: (request: Request, id: string, body: unknown) =>
    writeResponse(
      request,
      BackendApiPaths.DATA_ENTRY.SAAS_SUBSCRIPTION(id),
      "PUT",
      body,
      toSubscriptionRecord,
    ),
  remove: (request: Request, id: string) =>
    deleteResponse(request, BackendApiPaths.DATA_ENTRY.SAAS_SUBSCRIPTION(id)),
};
