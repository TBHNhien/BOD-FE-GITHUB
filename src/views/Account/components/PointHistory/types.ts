export type PointHistoryTab = "earned" | "used";

export interface PointSummary {
  totalPoint: number;
  expiringPoint: number;
  expiredAt: string;
}

export interface PointHistoryItemData {
  id: string;
  type: PointHistoryTab;
  title: string;
  createdAt: string;
  point: number;
}

export interface PointHistoryListResponse {
  total: number
  totalPage: number
  pageSize: number
  page: number
  previousPage: any
  nextPage: any
  items: PointHistoryItemData[]
}