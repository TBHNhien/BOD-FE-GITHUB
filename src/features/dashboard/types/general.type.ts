/** Màn 1.5 — dữ liệu BỔ SUNG mà BE chưa trả (ảnh 5-TQ-ref); mock BFF `/api/mock/overview/general`. */
export type GeneralRevenueCode = "project" | "saas" | "other";
export type GeneralFieldCode = "agri" | "manufacturing" | "commerce" | "government" | "otherField";

export interface GeneralAmount<TCode extends string> {
  code: TCode;
  amountBillion: number;
}

export interface GeneralMonthlyRevenue {
  labels: string[];
  projectBillion: number[];
  saasBillion: number[];
  otherBillion: number[];
  cumulativeBillion: number[];
}

export interface GeneralMockData {
  customers: { value: number; deltaPercent: number };
  /** Tỷ lệ doanh thu lặp lại (SaaS, dịch vụ) và chênh lệch điểm %. */
  recurringRevenue: { percent: number; deltaPoints: number };
  monthly: GeneralMonthlyRevenue;
  revenueMix: GeneralAmount<GeneralRevenueCode>[];
  contractMix: GeneralAmount<GeneralRevenueCode>[];
  fieldGrowth: GeneralAmount<GeneralFieldCode>[];
  efficiency: {
    customerGrowthPercent: number;
    renewalRatePercent: number;
    leadConversionPercent: number;
    avgRevenuePerCustomerMillion: number;
  };
}
