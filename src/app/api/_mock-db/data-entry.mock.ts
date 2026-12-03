import type {
  AccountingMonthData,
  DataEntryAuditMeta,
  DataEntryStatusResponse,
  FinanceLedgerEntry,
  FinanceMonthData,
  HrMonthData,
  MonthTabStatusMap,
  PaymentMilestoneRecord,
  PlannedExpenseRecord,
  SaasCostEntry,
  SaasCostsMonthData,
  SaasSubscriptionRecord,
  TabCompletionStatus,
  YearMonthOverviewItem,
} from "@/features/data-entry";

export interface StoredFinanceMonth extends FinanceMonthData, DataEntryAuditMeta {
  periodStart: string;
}

export interface StoredAccountingMonth extends AccountingMonthData, DataEntryAuditMeta {
  periodStart: string;
  asOfDate: string;
}

export interface StoredHrMonth extends HrMonthData, DataEntryAuditMeta {
  periodStart: string;
}

export interface StoredSaasCostsMonth extends SaasCostsMonthData, DataEntryAuditMeta {
  periodStart: string;
}

export interface DataEntryMockState {
  financeByMonth: Record<string, StoredFinanceMonth>;
  accountingByMonth: Record<string, StoredAccountingMonth>;
  hrByMonth: Record<string, StoredHrMonth>;
  saasCostsByMonth: Record<string, StoredSaasCostsMonth>;
  plannedExpenses: PlannedExpenseRecord[];
  paymentMilestones: PaymentMilestoneRecord[];
  subscriptions: SaasSubscriptionRecord[];
}

/** Nhóm chi phí mẫu cho dữ liệu seed (mã seed của BE; id thật do BE cấp, UI tra tên theo id từ API nhóm chi phí). */
const MOCK_EXPENSE_CATEGORIES = [
  { id: 1, code: "PERSONNEL", name: "Nhân sự" },
  { id: 2, code: "INFRASTRUCTURE_CLOUD", name: "Hạ tầng & Cloud" },
  { id: 3, code: "EQUIPMENT_IOT", name: "Thiết bị & IoT" },
  { id: 4, code: "OPERATIONS", name: "Vận hành" },
  { id: 5, code: "OTHER", name: "Khác" },
] as const;

export const categoryRef = (code: string) => {
  const found = MOCK_EXPENSE_CATEGORIES.find((c) => c.code === code) ?? MOCK_EXPENSE_CATEGORIES[0];
  return { categoryId: found.id, categoryCode: found.code, categoryName: found.name };
};

/** Route mock không có bảng nhóm: nhận mọi id dương, tên lấy từ danh sách seed nếu trùng. */
export const resolveMockCategory = (rawId: unknown) => {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) return null;
  const found = MOCK_EXPENSE_CATEGORIES.find((c) => c.id === id);
  return {
    categoryId: id,
    categoryCode: found?.code ?? `CATEGORY_${id}`,
    categoryName: found?.name ?? `Nhóm #${id}`,
  };
};

export const isValidMonthKey = (month: string): boolean => /^\d{4}-(0[1-9]|1[0-2])$/.test(month);

export const prevMonthKey = (month: string): string => {
  const [yStr, mStr] = month.split("-");
  const y = Number(yStr);
  const m = Number(mStr);
  return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, "0")}`;
};

export const monthEndDate = (month: string): string => {
  const [yStr, mStr] = month.split("-");
  const lastDay = new Date(Number(yStr), Number(mStr), 0).getDate();
  return `${month}-${String(lastDay).padStart(2, "0")}`;
};

export const buildEmptyFinance = (month: string): StoredFinanceMonth => ({
  periodStart: `${month}-01`,
  revenue: { project: null, saas: null, service: null, other: null },
  costOfGoods: { project: null, saas: null, service: null, other: null },
  taxAmount: null,
  notes: null,
  createdAt: null,
  updatedAt: null,
  updatedBy: null,
});

export const toFinanceEntries = (data: FinanceMonthData): FinanceLedgerEntry[] => [
  { entryType: "REVENUE", stream: "PROJECT", amount: data.revenue.project, notes: data.notes },
  { entryType: "REVENUE", stream: "SAAS", amount: data.revenue.saas, notes: data.notes },
  { entryType: "REVENUE", stream: "SERVICE", amount: data.revenue.service, notes: data.notes },
  { entryType: "REVENUE", stream: "OTHER", amount: data.revenue.other, notes: data.notes },
  {
    entryType: "COST_OF_GOODS",
    stream: "PROJECT",
    amount: data.costOfGoods.project,
    notes: data.notes,
  },
  { entryType: "COST_OF_GOODS", stream: "SAAS", amount: data.costOfGoods.saas, notes: data.notes },
  {
    entryType: "COST_OF_GOODS",
    stream: "SERVICE",
    amount: data.costOfGoods.service,
    notes: data.notes,
  },
  {
    entryType: "COST_OF_GOODS",
    stream: "OTHER",
    amount: data.costOfGoods.other,
    notes: data.notes,
  },
  { entryType: "TAX", stream: null, amount: data.taxAmount, notes: data.notes },
];

export const buildEmptyAccounting = (month: string): StoredAccountingMonth => ({
  periodStart: `${month}-01`,
  asOfDate: monthEndDate(month),
  balanceSheet: {
    currentAssets: null,
    nonCurrentAssets: null,
    currentLiabilities: null,
    longTermLiabilities: null,
    equity: null,
    closingStatus: "OPEN",
    notes: null,
  },
  cashFund: {
    bankBalance: null,
    cashOnHand: null,
    operatingReserveMonths: null,
    notes: null,
  },
  createdAt: null,
  updatedAt: null,
  updatedBy: null,
});

export const buildEmptyHr = (month: string): StoredHrMonth => ({
  periodStart: `${month}-01`,
  metrics: {
    trainingHours: null,
    mandatoryTrainingPercent: null,
    enps: null,
    headcount: null,
  },
  hiringPlan: {
    plannedHires: null,
    notes: null,
  },
  personnelCost: {
    baseSalary: null,
    bonusAllowance: null,
    insuranceWelfare: null,
    trainingRecruiting: null,
    notes: null,
  },
  createdAt: null,
  updatedAt: null,
  updatedBy: null,
});

export const buildEmptySaasCosts = (month: string): StoredSaasCostsMonth => ({
  periodStart: `${month}-01`,
  infrastructure: null,
  support: null,
  rnd: null,
  other: null,
  notes: null,
  createdAt: null,
  updatedAt: null,
  updatedBy: null,
});

export const toSaasCostEntries = (data: SaasCostsMonthData): SaasCostEntry[] => [
  { costType: "INFRASTRUCTURE", amount: data.infrastructure },
  { costType: "SUPPORT", amount: data.support },
  { costType: "RND", amount: data.rnd },
  { costType: "OTHER", amount: data.other },
];

const completionOfNumbers = (values: readonly (number | null)[]): TabCompletionStatus => {
  const filled = values.filter((v) => v !== null).length;
  if (filled === 0) return "empty";
  if (filled === values.length) return "complete";
  return "partial";
};

export const computeMonthTabStatus = (
  state: DataEntryMockState,
  month: string,
): MonthTabStatusMap => {
  const fin = state.financeByMonth[month];
  const finance: TabCompletionStatus = fin
    ? completionOfNumbers([
        fin.revenue.project,
        fin.revenue.saas,
        fin.revenue.service,
        fin.revenue.other,
        fin.costOfGoods.project,
        fin.costOfGoods.saas,
        fin.costOfGoods.service,
        fin.costOfGoods.other,
        fin.taxAmount,
      ])
    : "empty";

  const acc = state.accountingByMonth[month];
  const accounting: TabCompletionStatus = acc
    ? completionOfNumbers([
        acc.balanceSheet.currentAssets,
        acc.balanceSheet.nonCurrentAssets,
        acc.balanceSheet.currentLiabilities,
        acc.balanceSheet.longTermLiabilities,
        acc.balanceSheet.equity,
        acc.cashFund.bankBalance,
        acc.cashFund.cashOnHand,
        acc.cashFund.operatingReserveMonths,
      ])
    : "empty";

  const monthPlanned = state.plannedExpenses.filter((item) => item.dueDate.startsWith(month));
  const plannedExpenses: TabCompletionStatus =
    monthPlanned.length === 0
      ? "empty"
      : monthPlanned.every((item) => item.approvalStatus !== "PENDING")
        ? "complete"
        : "partial";

  const monthMilestones = state.paymentMilestones.filter((item) => item.dueDate.startsWith(month));
  const paymentMilestones: TabCompletionStatus =
    monthMilestones.length === 0
      ? "empty"
      : monthMilestones.every((item) => item.status === "PAID")
        ? "complete"
        : "partial";

  const hrRec = state.hrByMonth[month];
  const hr: TabCompletionStatus = hrRec
    ? completionOfNumbers([
        hrRec.metrics.trainingHours,
        hrRec.metrics.mandatoryTrainingPercent,
        hrRec.metrics.enps,
        hrRec.hiringPlan.plannedHires,
        hrRec.personnelCost.baseSalary,
        hrRec.personnelCost.bonusAllowance,
        hrRec.personnelCost.insuranceWelfare,
        hrRec.personnelCost.trainingRecruiting,
      ])
    : "empty";

  const costRec = state.saasCostsByMonth[month];
  const costStatus: TabCompletionStatus = costRec
    ? completionOfNumbers([costRec.infrastructure, costRec.support, costRec.rnd, costRec.other])
    : "empty";
  const hasMonthSubActivity = state.subscriptions.some(
    (sub) =>
      sub.startDate.startsWith(month) ||
      Boolean(sub.renewedAt?.startsWith(month)) ||
      Boolean(sub.endDate?.startsWith(month)),
  );
  const saas: TabCompletionStatus =
    costStatus === "complete"
      ? "complete"
      : costStatus !== "empty" || hasMonthSubActivity
        ? "partial"
        : "empty";

  return {
    finance,
    accounting,
    plannedExpenses,
    paymentMilestones,
    hr,
    saas,
  };
};

export const computeDataEntryStatus = (
  state: DataEntryMockState,
  month: string,
  year: number,
): DataEntryStatusResponse => {
  const monthStatus = computeMonthTabStatus(state, month);
  const statuses = Object.values(monthStatus);
  const completedTabs = statuses.filter((s) => s === "complete").length;

  const yearOverview: YearMonthOverviewItem[] = Array.from({ length: 12 }, (_, idx) => {
    const key = `${year}-${String(idx + 1).padStart(2, "0")}`;
    const map = computeMonthTabStatus(state, key);
    const list = Object.values(map);
    const done = list.filter((s) => s === "complete").length;
    const anyEntered = list.some((s) => s !== "empty");
    const status: TabCompletionStatus =
      done === list.length ? "complete" : anyEntered ? "partial" : "empty";
    return {
      month: key,
      completedTabs: done,
      totalTabs: list.length,
      status,
    };
  });

  return {
    month,
    year,
    monthStatus,
    completedTabs,
    totalTabs: statuses.length,
    yearOverview,
  };
};

/**
 * Dữ liệu seed cho phân hệ 1 (tháng 09, 10, 11/2026 có số liệu thật sinh động;
 * tháng 12/2026 và các tháng trước 09/2026 để trống để thử luồng nhập mới & sao chép tháng trước).
 */
export const INITIAL_DATA_ENTRY_STATE: DataEntryMockState = {
  financeByMonth: {
    "2026-09": {
      periodStart: "2026-09-01",
      revenue: {
        project: 1_120_000_000,
        saas: 1_180_000_000,
        service: 640_000_000,
        other: 80_000_000,
      },
      costOfGoods: {
        project: 430_000_000,
        saas: 270_000_000,
        service: 215_000_000,
        other: 15_000_000,
      },
      taxAmount: 195_000_000,
      notes: "Bao gồm phí đào tạo vận hành khách hàng MebiFarm tại Đồng Nai.",
      createdAt: "2026-10-02T03:15:00Z",
      updatedAt: "2026-10-03T08:40:00Z",
      updatedBy: "Nguyễn Minh Anh",
    },
    "2026-10": {
      periodStart: "2026-10-01",
      revenue: {
        project: 1_350_000_000,
        saas: 1_260_000_000,
        service: 710_000_000,
        other: 95_000_000,
      },
      costOfGoods: {
        project: 495_000_000,
        saas: 285_000_000,
        service: 230_000_000,
        other: 20_000_000,
      },
      taxAmount: 235_000_000,
      notes: "Ghi nhận điều chỉnh phụ lục dự án Solar ERP và thu dịch vụ tư vấn tích hợp.",
      createdAt: "2026-11-02T02:20:00Z",
      updatedAt: "2026-11-04T07:10:00Z",
      updatedBy: "Nguyễn Minh Anh",
    },
    "2026-11": {
      periodStart: "2026-11-01",
      revenue: {
        project: 1_480_000_000,
        saas: 1_340_000_000,
        service: 760_000_000,
        other: 0,
      },
      costOfGoods: {
        project: 520_000_000,
        saas: 295_000_000,
        service: 245_000_000,
        other: 0,
      },
      taxAmount: 260_000_000,
      notes: "Tháng 11 hoàn thành vượt kế hoạch doanh thu SaaS nhờ 2 hợp đồng Enterprise mới.",
      createdAt: "2026-12-01T09:05:00Z",
      updatedAt: "2026-12-02T07:05:00Z",
      updatedBy: "Trần Quốc Bảo",
    },
  },
  accountingByMonth: {
    "2026-09": {
      periodStart: "2026-09-01",
      asOfDate: "2026-09-30",
      balanceSheet: {
        currentAssets: 17_400_000_000,
        nonCurrentAssets: 8_600_000_000,
        currentLiabilities: 6_200_000_000,
        longTermLiabilities: 3_400_000_000,
        equity: 16_400_000_000,
        closingStatus: "CLOSED",
        notes: "Đã chốt sổ quý 3 và đối chiếu ngân hàng.",
      },
      cashFund: {
        bankBalance: 8_900_000_000,
        cashOnHand: 420_000_000,
        operatingReserveMonths: 5.2,
        notes: "Tiền gửi thanh toán VCB + Techcombank.",
      },
      createdAt: "2026-10-04T04:00:00Z",
      updatedAt: "2026-10-05T09:15:00Z",
      updatedBy: "Lê Thị Hồng Nhung",
    },
    "2026-10": {
      periodStart: "2026-10-01",
      asOfDate: "2026-10-31",
      balanceSheet: {
        currentAssets: 18_600_000_000,
        nonCurrentAssets: 8_800_000_000,
        currentLiabilities: 6_500_000_000,
        longTermLiabilities: 3_300_000_000,
        equity: 17_600_000_000,
        closingStatus: "CLOSED",
        notes: "Số liệu đã khớp bảng cân đối phát sinh tháng 10.",
      },
      cashFund: {
        bankBalance: 9_650_000_000,
        cashOnHand: 480_000_000,
        operatingReserveMonths: 5.6,
        notes: "Bao gồm sổ tiết kiệm kỳ hạn 3 tháng (3 tỷ).",
      },
      createdAt: "2026-11-03T04:10:00Z",
      updatedAt: "2026-11-05T08:30:00Z",
      updatedBy: "Lê Thị Hồng Nhung",
    },
    "2026-11": {
      periodStart: "2026-11-01",
      asOfDate: "2026-11-30",
      balanceSheet: {
        currentAssets: 19_450_000_000,
        nonCurrentAssets: 8_950_000_000,
        currentLiabilities: 6_700_000_000,
        longTermLiabilities: 3_200_000_000,
        equity: 18_500_000_000,
        closingStatus: "CLOSING",
        notes: "Đang chờ sao kê ngân hàng cuối ngày 30/11 để hoàn tất quỹ tiền.",
      },
      cashFund: {
        bankBalance: 10_200_000_000,
        cashOnHand: null,
        operatingReserveMonths: null,
        notes: null,
      },
      createdAt: "2026-12-01T10:20:00Z",
      updatedAt: "2026-12-02T09:45:00Z",
      updatedBy: "Lê Thị Hồng Nhung",
    },
  },
  hrByMonth: {
    "2026-09": {
      periodStart: "2026-09-01",
      metrics: {
        trainingHours: 245,
        mandatoryTrainingPercent: 92,
        enps: 46,
        headcount: 86,
      },
      hiringPlan: {
        plannedHires: 4,
        notes: "Tuyển 2 QA Automation, 2 triển khai hiện trường.",
      },
      personnelCost: {
        baseSalary: 1_280_000_000,
        bonusAllowance: 260_000_000,
        insuranceWelfare: 245_000_000,
        trainingRecruiting: 55_000_000,
        notes: "Chi phí bảo hiểm định kỳ và đào tạo an toàn bảo mật.",
      },
      createdAt: "2026-10-02T05:00:00Z",
      updatedAt: "2026-10-03T06:30:00Z",
      updatedBy: "Phạm Thảo Vy",
    },
    "2026-10": {
      periodStart: "2026-10-01",
      metrics: {
        trainingHours: 310,
        mandatoryTrainingPercent: 95,
        enps: 51,
        headcount: 89,
      },
      hiringPlan: {
        plannedHires: 5,
        notes: "Tập trung đội AI & Data cho sản phẩm MebiFarm.",
      },
      personnelCost: {
        baseSalary: 1_340_000_000,
        bonusAllowance: 295_000_000,
        insuranceWelfare: 258_000_000,
        trainingRecruiting: 68_000_000,
        notes: "Thêm ngân sách tuyển dụng senior backend.",
      },
      createdAt: "2026-11-02T05:15:00Z",
      updatedAt: "2026-11-03T08:00:00Z",
      updatedBy: "Phạm Thảo Vy",
    },
    "2026-11": {
      periodStart: "2026-11-01",
      metrics: {
        trainingHours: 340,
        mandatoryTrainingPercent: 96.5,
        enps: 54,
        headcount: 92,
      },
      hiringPlan: {
        plannedHires: 6,
        notes: "Chuẩn bị nguồn lực cho 2 dự án ERP đầu năm 2027.",
      },
      personnelCost: {
        baseSalary: 1_410_000_000,
        bonusAllowance: 320_000_000,
        insuranceWelfare: 270_000_000,
        trainingRecruiting: 72_000_000,
        notes: "Bao gồm chương trình đào tạo lãnh đạo cấp trung.",
      },
      createdAt: "2026-12-01T08:10:00Z",
      updatedAt: "2026-12-02T07:50:00Z",
      updatedBy: "Phạm Thảo Vy",
    },
  },
  saasCostsByMonth: {
    "2026-09": {
      periodStart: "2026-09-01",
      infrastructure: 215_000_000,
      support: 145_000_000,
      rnd: 420_000_000,
      other: 25_000_000,
      notes: "Hạ tầng AWS Singapore + công cụ giám sát Datadog.",
      createdAt: "2026-10-02T07:00:00Z",
      updatedAt: "2026-10-02T07:00:00Z",
      updatedBy: "Trần Quốc Bảo",
    },
    "2026-10": {
      periodStart: "2026-10-01",
      infrastructure: 230_000_000,
      support: 155_000_000,
      rnd: 450_000_000,
      other: 30_000_000,
      notes: "Nâng cấp cụm DB cho khách hàng Enterprise mới.",
      createdAt: "2026-11-02T07:20:00Z",
      updatedAt: "2026-11-02T07:20:00Z",
      updatedBy: "Trần Quốc Bảo",
    },
    "2026-11": {
      periodStart: "2026-11-01",
      infrastructure: 248_000_000,
      support: 162_000_000,
      rnd: 480_000_000,
      other: null,
      notes: "Chưa tổng hợp khoản chi phí bản quyền bên thứ 3 cuối tháng.",
      createdAt: "2026-12-01T11:00:00Z",
      updatedAt: "2026-12-02T06:40:00Z",
      updatedBy: "Trần Quốc Bảo",
    },
  },
  plannedExpenses: [
    {
      id: 1,
      title: "Lương & thưởng hiệu suất tháng 11",
      ...categoryRef("PERSONNEL"),
      dueDate: "2026-11-28",
      amount: 1_730_000_000,
      approvalStatus: "APPROVED",
      notes: "Đã duyệt bởi CFO và chuyển lệnh chi ngân hàng.",
      createdAt: "2026-11-18T03:00:00Z",
      updatedAt: "2026-11-20T08:15:00Z",
      updatedBy: "Lê Thị Hồng Nhung",
    },
    {
      id: 2,
      title: "Gia hạn cụm máy chủ AWS & CDN tháng 11",
      ...categoryRef("INFRASTRUCTURE_CLOUD"),
      dueDate: "2026-11-25",
      amount: 248_000_000,
      approvalStatus: "APPROVED",
      notes: "Thanh toán tự động theo hoá đơn AWS.",
      createdAt: "2026-11-10T04:15:00Z",
      updatedAt: "2026-11-12T06:00:00Z",
      updatedBy: "Trần Quốc Bảo",
    },
    {
      id: 3,
      title: "Mua sắm cảm biến IoT đợt 2 cho dự án trang trại",
      ...categoryRef("EQUIPMENT_IOT"),
      dueDate: "2026-11-29",
      amount: 315_000_000,
      approvalStatus: "PENDING",
      notes: "Chờ đối chiếu báo giá nhà cung cấp thiết bị.",
      createdAt: "2026-11-22T02:30:00Z",
      updatedAt: "2026-11-22T02:30:00Z",
      updatedBy: "Nguyễn Minh Anh",
    },
    {
      id: 4,
      title: "Hội nghị khách hàng ngành Nông nghiệp Q4",
      ...categoryRef("OPERATIONS"),
      dueDate: "2026-11-30",
      amount: 145_000_000,
      approvalStatus: "PENDING",
      notes: "Đặt cọc địa điểm và tài liệu trình diễn sản phẩm.",
      createdAt: "2026-11-23T09:10:00Z",
      updatedAt: "2026-11-23T09:10:00Z",
      updatedBy: "Phạm Thảo Vy",
    },
    {
      id: 5,
      title: "Thanh toán chi phí văn phòng & điện nước tháng 10",
      ...categoryRef("OPERATIONS"),
      dueDate: "2026-10-25",
      amount: 168_000_000,
      approvalStatus: "APPROVED",
      notes: "Đã hoàn tất thanh toán.",
      createdAt: "2026-10-12T03:00:00Z",
      updatedAt: "2026-10-15T05:00:00Z",
      updatedBy: "Lê Thị Hồng Nhung",
    },
    {
      id: 6,
      title: "Chi lương & bảo hiểm tháng 09",
      ...categoryRef("PERSONNEL"),
      dueDate: "2026-09-28",
      amount: 1_520_000_000,
      approvalStatus: "APPROVED",
      notes: "Đã thanh toán đủ.",
      createdAt: "2026-09-18T03:00:00Z",
      updatedAt: "2026-09-20T04:00:00Z",
      updatedBy: "Lê Thị Hồng Nhung",
    },
  ],
  paymentMilestones: [
    {
      id: 1,
      projectId: null,
      projectName: "MebiFarm ERP — Tập đoàn Nông sản Việt",
      title: "Đợt 2 — Nghiệm thu phân hệ Kho & Sản xuất",
      dueDate: "2026-11-15",
      amount: 1_200_000_000,
      status: "PAID",
      paidDate: "2026-11-14",
      paidAmount: 1_200_000_000,
      notes: "Khách hàng chuyển khoản đủ qua VCB.",
      createdAt: "2026-10-20T04:00:00Z",
      updatedAt: "2026-11-14T08:00:00Z",
      updatedBy: "Nguyễn Minh Anh",
    },
    {
      id: 2,
      projectId: null,
      projectName: "Solar ERP — Năng lượng Xanh Miền Trung",
      title: "Đợt 3 — Bàn giao vận hành thử nghiệm (UAT)",
      dueDate: "2026-11-25",
      amount: 850_000_000,
      status: "INVOICED",
      paidDate: null,
      paidAmount: null,
      notes: "Đã xuất hoá đơn GTGT #000482, quá hạn 8 ngày, đang đôn đốc.",
      createdAt: "2026-10-28T06:00:00Z",
      updatedAt: "2026-11-20T09:00:00Z",
      updatedBy: "Nguyễn Minh Anh",
    },
    {
      id: 3,
      projectId: null,
      projectName: "Chuyển đổi số Chuỗi cung ứng Bình An",
      title: "Đợt 1 — Tạm ứng ký hợp đồng triển khai",
      dueDate: "2026-11-28",
      amount: 650_000_000,
      status: "PAID",
      paidDate: "2026-11-27",
      paidAmount: 650_000_000,
      notes: "Đã nhận đủ 30% giá trị hợp đồng.",
      createdAt: "2026-11-05T03:30:00Z",
      updatedAt: "2026-11-27T07:45:00Z",
      updatedBy: "Trần Quốc Bảo",
    },
    {
      id: 4,
      projectId: null,
      projectName: "MebiFarm ERP — Tập đoàn Nông sản Việt",
      title: "Đợt 3 — Go-live toàn hệ thống & đào tạo",
      dueDate: "2026-12-20",
      amount: 1_500_000_000,
      status: "PLANNED",
      paidDate: null,
      paidAmount: null,
      notes: "Dự kiến nghiệm thu giữa tháng 12.",
      createdAt: "2026-11-15T04:00:00Z",
      updatedAt: "2026-11-15T04:00:00Z",
      updatedBy: "Nguyễn Minh Anh",
    },
    {
      id: 5,
      projectId: null,
      projectName: "Hệ thống truy xuất nguồn gốc Mekong Food",
      title: "Đợt 2 — Nghiệm thu tích hợp QR dây chuyền",
      dueDate: "2026-10-20",
      amount: 920_000_000,
      status: "PAID",
      paidDate: "2026-10-19",
      paidAmount: 920_000_000,
      notes: "Đã tất toán đợt 2.",
      createdAt: "2026-09-25T03:00:00Z",
      updatedAt: "2026-10-19T09:20:00Z",
      updatedBy: "Nguyễn Minh Anh",
    },
    {
      id: 6,
      projectId: null,
      projectName: "Hệ thống truy xuất nguồn gốc Mekong Food",
      title: "Đợt 1 — Tạm ứng triển khai",
      dueDate: "2026-09-18",
      amount: 780_000_000,
      status: "PAID",
      paidDate: "2026-09-18",
      paidAmount: 780_000_000,
      notes: "Đúng hạn hợp đồng.",
      createdAt: "2026-09-01T03:00:00Z",
      updatedAt: "2026-09-18T08:00:00Z",
      updatedBy: "Nguyễn Minh Anh",
    },
  ],
  subscriptions: [
    {
      id: 1,
      productId: null,
      productName: "MebiFarm ERP",
      customerName: "Tập đoàn Thực phẩm Ánh Dương",
      planTier: "ENTERPRISE",
      mrr: 185_000_000,
      startDate: "2026-01-15",
      endDate: null,
      status: "ACTIVE",
      renewedAt: "2026-10-15",
      notes: "12 trang trại kết nối, hợp đồng gia hạn 12 tháng.",
      createdAt: "2026-01-15T04:00:00Z",
      updatedAt: "2026-10-15T06:00:00Z",
      updatedBy: "Trần Quốc Bảo",
    },
    {
      id: 2,
      productId: null,
      productName: "MebiFarm ERP",
      customerName: "Công ty CP Chăn nuôi Minh Phát",
      planTier: "ENTERPRISE",
      mrr: 140_000_000,
      startDate: "2026-06-01",
      endDate: null,
      status: "ACTIVE",
      renewedAt: "2026-11-01",
      notes: "Vừa nâng cấp thêm module IoT chuồng trại.",
      createdAt: "2026-06-01T03:00:00Z",
      updatedAt: "2026-11-01T09:00:00Z",
      updatedBy: "Trần Quốc Bảo",
    },
    {
      id: 3,
      productId: null,
      productName: "MebiVet Cloud",
      customerName: "Hệ thống Thú y Phương Nam",
      planTier: "PRO",
      mrr: 65_000_000,
      startDate: "2026-08-10",
      endDate: null,
      status: "ACTIVE",
      renewedAt: null,
      notes: "Triển khai 18 phòng khám.",
      createdAt: "2026-08-10T05:00:00Z",
      updatedAt: "2026-08-10T05:00:00Z",
      updatedBy: "Nguyễn Minh Anh",
    },
    {
      id: 4,
      productId: null,
      productName: "MebiTrace QR",
      customerName: "HTX Nông nghiệp Công nghệ cao Đà Lạt",
      planTier: "PRO",
      mrr: 48_000_000,
      startDate: "2026-11-05",
      endDate: null,
      status: "ACTIVE",
      renewedAt: null,
      notes: "Khách hàng mới tháng 11.",
      createdAt: "2026-11-05T07:00:00Z",
      updatedAt: "2026-11-05T07:00:00Z",
      updatedBy: "Nguyễn Minh Anh",
    },
    {
      id: 5,
      productId: null,
      productName: "MebiPOS",
      customerName: "Chuỗi cửa hàng Nông sản Xanh",
      planTier: "STARTER",
      mrr: 22_000_000,
      startDate: "2026-02-01",
      endDate: "2026-10-31",
      status: "CANCELED",
      renewedAt: null,
      notes: "Khách hàng tạm dừng mở rộng chi nhánh.",
      createdAt: "2026-02-01T03:00:00Z",
      updatedAt: "2026-10-31T08:00:00Z",
      updatedBy: "Trần Quốc Bảo",
    },
  ],
};
