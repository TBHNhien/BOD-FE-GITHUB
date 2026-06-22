export interface Data {
  total: number
  totalPage: number
  pageSize: number
  page: number
  previousPage: any
  nextPage: any
  items: Coupon[]
}

export interface Coupon {
  promotionId: any
  type: string
  name: string
  description: string
  promotion: any
  couponId: number
  from: string
  to: string
  availableQuantity: number
  usedCount: number
  totalUsageLimit: number
  currentStatus: string
  maxUsagePerCustomer: number
  discountAmount: number
  minimumOrderAmount: number
  pointRequired?: number
  userId: any
  code: string
  customer: any
  isPrivate: boolean
}
