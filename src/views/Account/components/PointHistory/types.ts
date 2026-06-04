export type PointStatus = 'ExchangeCoupon' | 'OrderCompleted';
export interface PointSummary {
  totalPoint: number;
  expiringPoint: number;
  expiredAt: string;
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
export interface PointHistoryItemData {
  id: number,
  userId: number,
  phone: string,
  createdTime: string,
  point: number,
  orderCode: string,
  storeId: number,
  total: number,
  store: {
    id: number,
    name: string,
    address: string,
    code: string
  },
  posId: string,
  type: string,
  couponName: string | null,
  couponCode: string | null,
  templateCouponId: string | null,
  balance: number

}