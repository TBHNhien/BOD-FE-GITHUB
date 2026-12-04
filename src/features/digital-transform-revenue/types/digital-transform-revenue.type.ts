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
}

export interface DxProvinceSummary {
  provinceId: number;
  provinceCode: string;
  provinceName: string;
  revenue: number;
  percentage: number;
  monthCount: number;
}

export interface DxRevenueSummary {
  from: string | null;
  to: string | null;
  totalRevenue: number;
  provinceCount: number;
  provinces: readonly DxProvinceSummary[];
}

export interface DxRevenueItem {
  id: number;
  provinceId: number;
  provinceCode: string;
  provinceName: string;
  periodStart: string;
  revenue: number;
  notes: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface DxRevenueListParams extends DxRevenuePeriodParams {
  provinceId?: number;
  q?: string;
}

export interface DxRevenueUpsertPayload {
  provinceId: number;
  periodStart: string;
  revenue: number;
  notes?: string | null;
}

export interface DxRevenueCreatedResult {
  id: number;
}

/** PUT /batch — mỗi ô dirty trên lưới Tỉnh × Tháng. */
export interface DxRevenueBatchItem {
  provinceId: number;
  periodStart: string;
  revenue: number | null;
  notes?: string | null;
}

export interface DxRevenueBatchPayload {
  items: DxRevenueBatchItem[];
}

export interface DxRevenueBatchResult {
  createdCount: number;
  updatedCount: number;
  deletedCount: number;
}
