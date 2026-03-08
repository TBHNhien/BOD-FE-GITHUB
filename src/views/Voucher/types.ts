export const VOUCHER_TABS = {
  DISCOUNT: 'discount',
  POINTS: 'points',
} 

export const VOUCHER_TYPES = {
  DISCOUNT: 'discount',
  FREESHIP: 'freeship',
} 

export type VoucherTab = (typeof VOUCHER_TABS)[keyof typeof VOUCHER_TABS]
export type VoucherType = (typeof VOUCHER_TYPES)[keyof typeof VOUCHER_TYPES]
