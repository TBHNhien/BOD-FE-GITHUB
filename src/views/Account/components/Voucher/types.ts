export const VOUCHER_TABS = {
  DISCOUNT: 'Discount',
  POINTEXCHANGE: 'PointExchange',
} 

export const VOUCHER_STATUS = {
  ACTIVE: 'Active',
  EXPIRED: 'Expired',
  UPCOMING: 'Upcoming',
} as const

export type VoucherTab = (typeof VOUCHER_TABS)[keyof typeof VOUCHER_TABS]
export type VoucherStatus = (typeof VOUCHER_STATUS)[keyof typeof VOUCHER_STATUS]
