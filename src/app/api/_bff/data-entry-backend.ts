import { NextResponse } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { HR_WORKFORCE_KEYS } from "@/features/data-entry";
import type {
  AccountingMonthData,
  ClosingStatus,
  DataEntryAuditMeta,
  FinanceMonthData,
  FinanceTotals,
  HrMonthData,
  PaymentMilestoneRecord,
  PlannedExpenseRecord,
  SaasCostsMonthData,
  SaasSubscriptionRecord,
} from "@/features/data-entry";
import { BackendApiPaths } from "@/shared/api/api-routes";
import type { ApiResponse } from "@/shared/types/api.type";
import {
  buildEmptyAccounting,
  buildEmptyFinance,
  buildEmptyHr,
  buildEmptySaasCosts,
  type DataEntryState,
} from "./data-entry-model";

/**
 * Cầu nối màn Nhập số liệu ⇄ BE (`/api/monthly-metrics`, `/api/planned-expenses`, `/api/payment-milestones`,
 * `/api/saas-subscriptions`, `/api/v1/dashboard/executive/manual-entries`).
 * Mọi lỗi của BE (401, 403, 404, 5xx, mất mạng) được trả nguyên về trình duyệt.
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

export type DataEntryAccess =
  { kind: "error"; response: NextResponse } | { kind: "backend"; state: DataEntryState };

export const callBackend = async <T>(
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

/* ── Sheet BE ⇄ kiểu của màn nhập liệu ── */

const pick = (sheet: BackendSheet | undefined, code: string): number | null =>
  sheet?.values[code] ?? null;

const DEPARTMENT_CODE = /^dept:([1-9]\d*)$/;

/** Các mã động `dept:{orgUnitId}` của mục HR_METRICS → `{ [orgUnitId]: quân số }`. */
const pickDepartments = (sheet: BackendSheet | undefined): Record<string, number | null> =>
  Object.fromEntries(
    Object.entries(sheet?.values ?? {}).flatMap(([code, value]) => {
      const orgUnitId = DEPARTMENT_CODE.exec(code)?.[1];
      return orgUnitId ? [[orgUnitId, value ?? null]] : [];
    }),
  );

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

const emptyState = (): DataEntryState => ({
  financeByMonth: {},
  accountingByMonth: {},
  hrByMonth: {},
  saasCostsByMonth: {},
  plannedExpenses: [],
  paymentMilestones: [],
  subscriptions: [],
});

const applySheets = (state: DataEntryState, sheets: BackendSheet[]): void => {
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
          training: pick(finance, "revenueTraining"),
          other: pick(finance, "revenueOther"),
        },
        costOfGoods: {
          project: pick(finance, "cogsProject"),
          saas: pick(finance, "cogsSaas"),
          service: pick(finance, "cogsService"),
          other: pick(finance, "cogsOther"),
        },
        taxAmount: pick(finance, "taxAmount"),
        notes: finance.notes ?? null,
        totals: {
          revenue: pick(finance, "revenueTotal"),
          opportunity: pick(finance, "opportunityTotal"),
        },
        costTotal: pick(finance, "costTotal"),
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
        },
        cashFund: {
          bankBalance: pick(fund, "bankBalance"),
          cashOnHand: pick(fund, "cashOnHand"),
          fundLoan: pick(fund, "fundLoan"),
        },
        ...auditOf([balance, fund]),
      };
    }

    const metrics = sections.HR_METRICS;
    const cost = sections.PERSONNEL_COST;
    if (metrics || cost) {
      state.hrByMonth[month] = {
        ...buildEmptyHr(month),
        metrics: {
          headcount: pick(metrics, "headcount"),
          existingHeadcount: pick(metrics, "existingHeadcount"),
          departments: pickDepartments(metrics),
          workforce: Object.fromEntries(
            HR_WORKFORCE_KEYS.map((key) => [key, pick(metrics, key)]),
          ) as HrMonthData["metrics"]["workforce"],
        },
        personnelCost: {
          baseSalary: pick(cost, "baseSalary"),
          bonusAllowance: pick(cost, "bonusAllowance"),
          insuranceWelfare: pick(cost, "insuranceWelfare"),
          trainingRecruiting: pick(cost, "trainingRecruiting"),
          personnelCostTotal: pick(cost, "personnelCostTotal"),
        },
        ...auditOf([metrics, cost]),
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
  partnerId: item.partnerId ?? null,
  partnerCode: item.partnerCode ?? null,
  partnerName: item.partnerName ?? null,
  productId: item.productId,
  productCode: item.productCode ?? null,
  productName: item.productName,
  customerName: item.customerName,
  saasCategoryId: item.saasCategoryId ?? null,
  saasCategoryCode: item.saasCategoryCode ?? null,
  saasCategoryName: item.saasCategoryName ?? null,
  saasCategoryPrice: item.saasCategoryPrice ?? null,
  saasCategoryBillingCycle: item.saasCategoryBillingCycle ?? null,
  isCombo: Boolean(item.isCombo),
  products: item.products ?? [],
  planTier: item.planTier ?? null,
  listPrice: item.listPrice ?? null,
  mrr: item.mrr,
  currency: item.currency ?? "VND",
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
  const feed = await callBackend<BackendManualEntries>(
    request,
    `${BackendApiPaths.DASHBOARD.MANUAL_ENTRIES}?from=${fromMonth}-01&to=${toMonth}-01`,
  );
  if (!feed.ok) return { kind: "error", response: feed.response };

  const state = emptyState();
  applySheets(state, feed.data.sheets);
  state.plannedExpenses = feed.data.plannedExpenses.map(toPlannedExpenseRecord);
  state.paymentMilestones = feed.data.paymentMilestones.map(toPaymentMilestoneRecord);
  state.subscriptions = feed.data.subscriptions.map(toSubscriptionRecord);
  return { kind: "backend", state };
};

/* ── Ghi theo tháng ── */

export const financeSections = (
  data: FinanceMonthData & { totals: FinanceTotals },
): SectionWrite[] => [
  {
    section: "FINANCE",
    values: {
      // Chỉ gửi khi có số: BE chưa có mã này sẽ từ chối cả khoá null; PUT thay cả section nên bỏ khoá = để trống.
      ...(data.totals.revenue !== null && { revenueTotal: data.totals.revenue }),
      ...(data.totals.opportunity !== null && { opportunityTotal: data.totals.opportunity }),
      ...(data.revenue.training !== null && { revenueTraining: data.revenue.training }),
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
  // "OPEN" là mặc định của form: không có số thì coi như chưa nhập gì.
  const balanceUntouched =
    Object.values(balanceValues).every((v) => v === null) && balanceSheet.closingStatus === "OPEN";

  return [
    {
      section: "BALANCE_SHEET",
      values: balanceValues,
      notes: null,
      closingStatus: balanceUntouched ? null : balanceSheet.closingStatus,
    },
    {
      section: "CASH_FUND",
      values: {
        bankBalance: cashFund.bankBalance,
        cashOnHand: cashFund.cashOnHand,
        fundLoan: cashFund.fundLoan,
      },
      notes: null,
    },
  ];
};

export const hrSections = ({ metrics, personnelCost }: HrMonthData): SectionWrite[] => [
  {
    section: "HR_METRICS",
    values: {
      headcount: metrics.headcount,
      // Chỉ gửi khi có số: PUT thay cả section nên bỏ khoá = để trống (BE cũ chưa có mã này sẽ từ chối khoá null).
      ...(metrics.existingHeadcount !== null && { existingHeadcount: metrics.existingHeadcount }),
      ...metrics.workforce,
      ...Object.fromEntries(
        Object.entries(metrics.departments).flatMap(([orgUnitId, value]) =>
          value === null ? [] : [[`dept:${orgUnitId}`, value]],
        ),
      ),
    },
    notes: null,
  },
  {
    section: "PERSONNEL_COST",
    values: {
      baseSalary: personnelCost.baseSalary,
      bonusAllowance: personnelCost.bonusAllowance,
      insuranceWelfare: personnelCost.insuranceWelfare,
      trainingRecruiting: personnelCost.trainingRecruiting,
    },
    notes: null,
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
    notes: null,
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

const numericIdQuery = (key: string, value?: string | null): string =>
  value && /^\d+$/.test(value) ? `${key}=${encodeURIComponent(value)}` : "";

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
  paged: async (request: Request, search: string) => {
    const result = await callBackend<{
      size: number;
      page: number;
      total: number;
      totalPages: number;
      items: BackendSubscription[];
    }>(request, `${BackendApiPaths.DATA_ENTRY.SAAS_SUBSCRIPTIONS_PAGED}${search}`);
    if (!result.ok) return result.response;
    return ok({ ...result.data, items: result.data.items.map(toSubscriptionRecord) });
  },
  list: (
    request: Request,
    params: {
      status?: string | null;
      partnerId?: string | null;
      productId?: string | null;
      saasCategoryId?: string | null;
    },
  ) =>
    listResponse(
      request,
      withQuery(BackendApiPaths.DATA_ENTRY.SAAS_SUBSCRIPTIONS, [
        statusQuery(params.status ?? null),
        numericIdQuery("partnerId", params.partnerId),
        numericIdQuery("productId", params.productId),
        numericIdQuery("saasCategoryId", params.saasCategoryId),
      ]),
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
