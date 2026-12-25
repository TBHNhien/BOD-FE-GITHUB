export interface ProvinceOption {
  id: number;
  code: string;
  name: string;
  type?: string | null;
}

/** Query kỳ — không truyền đồng thời from/to với year/quarter. */
export interface DxRevenuePeriodParams {
  from?: string;
  to?: string;
  year?: number;
  quarter?: number;
  provinceId?: number;
  asOfDate?: string;
  currency?: string;
}

export interface DxProjectItem {
  id: number;
  code: string;
  name: string;
  provinceId: number;
  provinceCode: string;
  provinceName: string;
  partnerId: number;
  partnerCode: string;
  partnerName: string;
  status: string;
  scheduleStatus: string;
  progressPercent: number | null;
  currency: string;
  contractValue: number;
  revenue: number;
  collectedAmount: number;
  actualCost: number;
  startDate: string | null;
  plannedEndDate: string | null;
  actualEndDate: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface DxProvinceSummary {
  provinceId: number;
  provinceCode: string;
  provinceName: string;
  partnerId: number;
  partnerCode: string;
  partnerName: string;
  revenue: number;
  contractValue: number;
  collectedAmount: number;
  actualCost: number;
  percentage: number;
  projectCount: number;
  projects: readonly DxProjectItem[];
}

export interface DxRevenueSummary {
  from: string | null;
  to: string | null;
  cutoffDate: string;
  totalRevenue: number;
  totalContractValue: number;
  totalCollectedAmount: number;
  totalActualCost: number;
  provinceCount: number;
  projectCount: number;
  provinces: readonly DxProvinceSummary[];
}

export interface DxRevenueListParams extends DxRevenuePeriodParams {
  q?: string;
}

export interface DigitalTransformationProvinceConfigItem {
  provinceId: number;
  provinceCode: string;
  provinceName: string;
  provinceType: string;
  isSelected: boolean;
}

export interface UpdateDigitalTransformationProvincesRequest {
  provinceIds: number[];
}
