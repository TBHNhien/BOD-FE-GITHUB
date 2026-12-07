import { getRandomItem, randomInt } from "@/shared/utils/autofill.utils";
import { SAAS_PLAN_TIERS } from "../constants/data-entry.constants";
import type {
  AccountingFormValues,
  FinanceFormValues,
  HrFormValues,
  PaymentMilestoneFormValues,
  PlannedExpenseFormValues,
  SaasCostsFormValues,
  SaasSubscriptionFormValues,
} from "../schemas/data-entry.schema";

const PLANNED_TITLES = [
  "Gia hạn hạ tầng AWS & Cloud",
  "Tạm ứng chi phí triển khai IoT",
  "Chi thưởng hoàn thành sprint quý",
  "Chi phí sự kiện khách hàng nông nghiệp",
  "Mua bản quyền phần mềm nội bộ",
] as const;

const MILESTONE_TITLES = [
  "Đợt 1 — Tạm ứng ký hợp đồng",
  "Đợt 2 — Nghiệm thu UAT",
  "Đợt 3 — Go-live bàn giao",
  "Đợt 4 — Thanh toán bảo hành",
] as const;

const SAMPLE_CUSTOMERS = [
  "Công ty CP Nông sản Phương Nam",
  "Tập đoàn Thực phẩm Ánh Dương",
  "Công ty TNHH Chăn nuôi Bình Minh",
  "HTX Nông nghiệp Công nghệ cao Đà Lạt",
] as const;

const SAMPLE_PRODUCTS = ["MebiFarm ERP", "MebiVet Cloud", "MebiTrace QR", "MebiPOS"] as const;

/** 12 tháng tổng doanh thu / tổng chi phí mẫu (đồng): doanh thu 3–8 tỷ, chi phí 60–85% doanh thu. */
export const buildRevenueCostTotalsAutofill = (): { revenue: number; cost: number }[] =>
  Array.from({ length: 12 }, () => {
    const revenue = randomInt(30, 80) * 100_000_000;
    return {
      revenue,
      cost: Math.round((revenue * randomInt(60, 85)) / 100 / 1_000_000) * 1_000_000,
    };
  });

export const buildFinanceAutofill = (): FinanceFormValues => ({
  revProject: String(randomInt(4, 15) * 100_000_000),
  revSaas: String(randomInt(9, 18) * 100_000_000),
  revService: String(randomInt(3, 9) * 100_000_000),
  revOther: String(randomInt(1, 3) * 50_000_000),
  cogsProject: String(randomInt(2, 6) * 100_000_000),
  cogsSaas: String(randomInt(2, 4) * 100_000_000),
  cogsService: String(randomInt(1, 3) * 100_000_000),
  cogsOther: "0",
  taxAmount: String(randomInt(1, 3) * 80_000_000),
  notes: "Điều chỉnh nghiệm thu giai đoạn 2 và thu phụ trợ đào tạo khách hàng.",
});

export const buildAccountingAutofill = (): AccountingFormValues => {
  const currentAssets = randomInt(14, 22) * 1_000_000_000;
  const nonCurrentAssets = randomInt(6, 11) * 1_000_000_000;
  const currentLiabilities = randomInt(5, 9) * 1_000_000_000;
  const longTermLiabilities = randomInt(2, 5) * 1_000_000_000;
  const equity = currentAssets + nonCurrentAssets - currentLiabilities - longTermLiabilities;

  return {
    currentAssets: String(currentAssets),
    nonCurrentAssets: String(nonCurrentAssets),
    currentLiabilities: String(currentLiabilities),
    longTermLiabilities: String(longTermLiabilities),
    equity: String(equity),
    closingStatus: "CLOSING",
    balanceNotes: "Đã đối chiếu sổ cái và công nợ phải thu cuối kỳ.",
    bankBalance: String(randomInt(6, 12) * 1_000_000_000),
    cashOnHand: String(randomInt(2, 8) * 100_000_000),
    operatingReserveMonths: String(randomInt(4, 7)),
    fundNotes: "Bao gồm tiền gửi kỳ hạn 3 tháng tại Vietcombank.",
  };
};

export const buildHrAutofill = (): HrFormValues => {
  const levelExecutive = randomInt(4, 6);
  const levelManager = randomInt(12, 18);
  const levelStaff = randomInt(70, 80);
  return {
    hires: String(randomInt(1, 4)),
    leavers: String(randomInt(0, 3)),
    tenureUnder3Months: String(randomInt(3, 6)),
    tenure3To6Months: String(randomInt(4, 8)),
    tenure6To12Months: String(randomInt(8, 14)),
    tenureOver1Year: String(randomInt(60, 75)),
    levelExecutive: String(levelExecutive),
    levelManager: String(levelManager),
    levelStaff: String(levelStaff),
    trainingHours: String(randomInt(180, 420)),
    mandatoryTrainingPercent: String(randomInt(88, 99)),
    enps: String(randomInt(35, 68)),
    // Khớp tổng cấp bậc để không bật cảnh báo lệch quân số.
    headcount: String(levelExecutive + levelManager + levelStaff),
    plannedHires: String(randomInt(3, 8)),
    hiringNotes: "Ưu tiên tuyển 2 kỹ sư Backend .NET và 2 triển khai dự án.",
    baseSalary: String(randomInt(12, 16) * 100_000_000),
    bonusAllowance: String(randomInt(2, 4) * 100_000_000),
    insuranceWelfare: String(randomInt(2, 3) * 100_000_000),
    trainingRecruiting: String(randomInt(4, 9) * 10_000_000),
    costNotes: "Bao gồm phụ cấp ăn trưa và thưởng KPI quý.",
  };
};

export const buildPlannedExpenseAutofill = (
  dueDate: string,
  categoryIds: number[],
): PlannedExpenseFormValues => ({
  title: getRandomItem(PLANNED_TITLES),
  categoryId: categoryIds.length > 0 ? String(getRandomItem(categoryIds)) : "",
  dueDate,
  amount: String(randomInt(3, 25) * 25_000_000),
  notes: "Dự trù thanh toán theo lịch vận hành tháng.",
});

export const buildPaymentMilestoneAutofill = (
  dueDate: string,
  firstProject?: { id: number; name: string },
): PaymentMilestoneFormValues => ({
  projectId: firstProject ? String(firstProject.id) : "",
  projectName: firstProject ? firstProject.name : "Hệ thống ERP Nông nghiệp Công nghệ cao",
  title: getRandomItem(MILESTONE_TITLES),
  dueDate,
  amount: String(randomInt(4, 18) * 100_000_000),
  status: "INVOICED",
  paidDate: "",
  paidAmount: "",
  notes: "Đã gửi đề nghị thanh toán kèm biên bản nghiệm thu.",
});

export const buildSaasSubscriptionAutofill = (
  startDate: string,
  firstProduct?: { id: number; name: string },
): SaasSubscriptionFormValues => ({
  productId: firstProduct ? String(firstProduct.id) : "",
  productName: firstProduct ? firstProduct.name : getRandomItem(SAMPLE_PRODUCTS),
  customerName: getRandomItem(SAMPLE_CUSTOMERS),
  planTier: getRandomItem(SAAS_PLAN_TIERS),
  mrr: String(randomInt(15, 85) * 1_000_000),
  startDate,
  endDate: "",
  status: "ACTIVE",
  renewedAt: "",
  notes: "Gói thuê bao năm thanh toán theo quý.",
});

export const buildSaasCostsAutofill = (): SaasCostsFormValues => ({
  infrastructure: String(randomInt(18, 35) * 10_000_000),
  support: String(randomInt(12, 22) * 10_000_000),
  rnd: String(randomInt(35, 65) * 10_000_000),
  other: String(randomInt(2, 6) * 10_000_000),
  notes: "Chi phí máy chủ sản phẩm SaaS và bản quyền giám sát hệ thống.",
});
