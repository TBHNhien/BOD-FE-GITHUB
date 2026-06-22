
export interface OrderListInterface {
  totalPage: number
  total: number
  pageSize: number
  page: number
  nextPage: null
  previousPage: null
  items: OrderDetailInterface[]
}
export interface Histories { 
  createdTime: string;
  status: string;
}

export interface OrderDetailInterface {
  items: Item[];
  events: any[];
  histories: Histories[]
  orderCount: number
  id: number
  userId: number
  storeId: any
  code: string
  createdTime: string
  note: string
  deliveryStatus: string
  voucher: any
  status: string
  type: string
  total: number
  customer: Customer
  invoice: any
  shipping: Shipping
  store: any
  payment: Payment
  getAccessories: boolean
  createdSource: string
  cancellationReason: any
  posOrder: PosOrder
  rewardPoints: number
}
export interface RecurringOrderDetailInterface {
  items: Item[]
  events: any[]
  orderCount: number
  id: number
  userId: number
  storeId: any
  code: string
  createdTime: string
  note: string
  deliveryStatus: string
  voucher: any
  status: string
  type: string
  total: number
  customer: Customer
  invoice: any
  shipping: Shipping
  store: any
  payment: Payment
  getAccessories: boolean
  createdSource: string
  cancellationReason: any
  posOrder: PosOrder
}

export interface Gift {
  giftId: number;
  name: string;
  quantity: number;
  value: number;
  image: string;
  description: string;
}

export interface BonusItem {
  productId: number;
  quantity: number;
  name: string;
  price: number;
  sku: string;
  image: string;
}

export interface Item {
  productId: number
  imageUrl: string
  name: string
  price: number
  discount: number
  quantity: number
  total: number
  type: string
  source: string
  options: any[]
  sku: string
  promotionCode: any
  gifts?: Gift[]
  bonusItems?: BonusItem[]
  showPromotionGroup?: boolean
  comboId?: number
  comboName?: string
  comboImage?: string
  promotion?: any
}

export interface Customer {
  phone: string
  fullName: string
  address: string
  email: string
}

export interface Shipping {
  phone: string
  fullName: string
  address: string
  email: string
  createdTime: string
  expectedDeliveredTime: string
  amount: number
  deliveryMethodId: number
  deliveryMethodName?: string
  deliveryMethodCode?: string
  deliveryMethodIcon?: string
  exceedLimit?: boolean
}

export interface Payment {
  id: number
  amount: number
  paymentMethod: string
  paymentProvider: string
  status: string
  transCount: number
}

export interface PosOrder {
  lastSynced: string
  status: string
  posId: string
  posGuidId: string
  callCenterId: number
  printCheck: any
  seqNumber: any
  errorMessage: string
}
