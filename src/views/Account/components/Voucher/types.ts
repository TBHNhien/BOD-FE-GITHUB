export const VOUCHER_TABS = {
  DISCOUNT: 'Discount',
  POINTEXCHANGE: 'PointExchange',
} 

export type VoucherTab = (typeof VOUCHER_TABS)[keyof typeof VOUCHER_TABS]
