import { randomInt } from "@/shared/utils/autofill.utils";
import {
  SAAS_CATEGORY_NONE,
  SAAS_PARTNER_NONE,
  SAAS_PRODUCT_NONE,
  toHrDepartmentField,
  type AccountingFormValues,
  type FinanceFormValues,
  type HrFormValues,
  type SaasSubscriptionFormValues,
} from "../schemas/data-entry.schema";

/** 12 tháng tổng doanh thu mẫu (đồng): 3–8 tỷ. */
export const buildRevenueTotalsAutofill = (): number[] =>
  Array.from({ length: 12 }, () => randomInt(30, 80) * 100_000_000);

/** 12 tháng tổng cơ hội mẫu (đồng): 8–20 tỷ. */
export const buildOpportunityTotalsAutofill = (): number[] =>
  Array.from({ length: 12 }, () => randomInt(80, 200) * 100_000_000);

export const buildFinanceAutofill = (): FinanceFormValues => ({
  revProject: String(randomInt(4, 15) * 100_000_000),
  revSaas: String(randomInt(9, 18) * 100_000_000),
  revService: String(randomInt(3, 9) * 100_000_000),
  revTraining: String(randomInt(1, 5) * 100_000_000),
  revOther: String(randomInt(1, 3) * 50_000_000),
  cogsProject: String(randomInt(2, 6) * 100_000_000),
  cogsSaas: String(randomInt(2, 4) * 100_000_000),
  cogsService: String(randomInt(1, 3) * 100_000_000),
  cogsOther: "0",
  taxAmount: String(randomInt(1, 3) * 80_000_000),
  notes: "Doanh thu khác: thanh lý thiết bị cũ và phí tư vấn ngắn hạn.",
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
    bankBalance: String(randomInt(6, 12) * 1_000_000_000),
    cashOnHand: String(randomInt(2, 8) * 100_000_000),
    fundLoan: String(randomInt(0, 5) * 100_000_000),
  };
};

export const buildHrAutofill = (orgUnitIds: readonly number[] = []): HrFormValues => {
  const levelExecutive = randomInt(4, 6);
  const levelManager = randomInt(10, 15);
  const levelStaff = randomInt(55, 68);
  const levelContractor = randomInt(4, 8);
  const levelIntern = randomInt(3, 6);
  const headcount = levelExecutive + levelManager + levelStaff + levelContractor + levelIntern;
  const hires = randomInt(1, 4);
  // Tổng thâm niên = tổng quân số; Intern nằm trong mốc Dưới 3T.
  const tenure3To6Months = randomInt(4, 9);
  const tenure6To12Months = randomInt(8, 14);
  const perUnit = Math.floor(headcount / Math.max(1, orgUnitIds.length));
  return {
    hires: String(hires),
    existingHeadcount: String(headcount - hires),
    departments: Object.fromEntries(
      // Tổng phòng ban = tổng quân số, phần dư dồn vào phòng đầu.
      orgUnitIds.map((id, index) => [
        toHrDepartmentField(id),
        String(index === 0 ? headcount - perUnit * (orgUnitIds.length - 1) : perUnit),
      ]),
    ),
    leavers: String(randomInt(0, 3)),
    tenureUnder3Months: String(levelIntern),
    tenure3To6Months: String(tenure3To6Months),
    tenure6To12Months: String(tenure6To12Months),
    tenureOver1Year: String(headcount - levelIntern - tenure3To6Months - tenure6To12Months),
    levelExecutive: String(levelExecutive),
    levelManager: String(levelManager),
    levelStaff: String(levelStaff),
    levelContractor: String(levelContractor),
    levelIntern: String(levelIntern),
    baseSalary: String(randomInt(12, 16) * 100_000_000),
    bonusAllowance: String(randomInt(2, 4) * 100_000_000),
    insuranceWelfare: String(randomInt(2, 3) * 100_000_000),
    trainingRecruiting: String(randomInt(4, 9) * 10_000_000),
  };
};

export const buildSaasSubscriptionAutofill = (
  startDate: string,
  options?: {
    partner?: { id: number };
    product?: { id: number };
    category?: { id: number };
  },
): SaasSubscriptionFormValues => ({
  partnerId: options?.partner ? String(options.partner.id) : SAAS_PARTNER_NONE,
  saasCategoryId: options?.category ? String(options.category.id) : SAAS_CATEGORY_NONE,
  productId: options?.product ? String(options.product.id) : SAAS_PRODUCT_NONE,
  mrr: String(randomInt(15, 85) * 1_000_000),
  commissionAmount: "",
  startDate,
  endDate: "",
  status: "ACTIVE",
  renewedAt: "",
  notes: "Gói thuê bao năm thanh toán theo quý.",
});
