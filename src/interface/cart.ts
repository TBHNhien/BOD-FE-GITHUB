export interface CartItem {
  id: number
  name: string
  imageSrc: string
  unitPrice: number
  originalPrice: number
  quantity: number
  isAvailable: boolean
}

export interface BonusItems {
  productId: number;
  triggerProductId: number;
  slug: string;
  quantity: number;
  selectAll: boolean;
  selected?: boolean;
  id?: number;
  name?: string;
  description?: string;
  image?: string;
  value?: number;
  isValid?: boolean;
}

export interface GiftProduct {
  id: number;
  giftId?: number;
  productId: number;
  triggerProductId?: number;
  sku?: string;
  name: string;
  description: string;
  image: string;
  value: number;
  quantity: number;
  selectAll?: boolean;
  isValid: boolean;
  selected?: boolean;
}

export interface CartProduct {
  id: number;
  options: any[];
  name: string;
  imageUrl: string;
  quantity: number;
  discount: number;
  price: number;
  stockQuantity: number;
  totalDiscount: number;
  totalPrice: number;
  productType: string;
  promotion: CartProductPromotion | null;
  addedFromPromotionPageId?: number | null;
  isAvailable?: boolean;
  isActive?: boolean;
  showPromotionGroup?: boolean;
  comboId: number;
  comboName: string;
  comboImage: string;
  gifts?: GiftProduct[];
  bonusItems?: BonusItems[];
}

export interface CartProductPromotion {
  promotionId: number;
  promotionName: string;
  discountedPrice: number;
  discountPercent: number;
  isEnabled: boolean;
  slug?: string;
  imageUrl?: string;
  image?: string;
}

export interface CartData {
  products: CartProduct[];
  bonusProducts: any[];
  voucher: Voucher | null;
  delivery: any | null;
  orderType: "Delivery" | "Pickup"; 
}

export interface Voucher {
  code: string
  name: string
  discount: number
  note: string
  gifts: any[]
  bonusItems: any[]
}


export interface BuyNowData {
  basketId: string;
  products: CartProduct[];
  bonusProducts: any[];
  voucher: any | null;
  delivery: any | null;
  totalPrice: number;
  totalDiscount: number;
  finalPrice: number;
  orderType: "Delivery" | "Pickup"; 
}

export interface CartState {
  basketId: string;
  totalDiscount: number;
  totalPrice: number;
  finalPrice: number;
  createdAt: string;
  loading: boolean;
  error: string | null;
  message: string | null;
  data: CartData;
  delivery: DeliveryInfo | null;
  cartBuyNow?: BuyNowData | null;
  checkoutSource: 'cart'|'buy_now'|null;
  qrCode: string | null;
  storeId: string | null;
  storeInfo: StoreInfo | null;
}

export interface DeliveryInfo {
  amount: number;
  discount: number;
  deliveryMethodId: number;
  deliveryMethodName: string;
  feeId?: string | null;
}

export interface StoreInfo {
  storeName: string;
  openTime: string | null;
  closeTime: string | null;
}

export interface CartStorage {
  basketId: string;
  createdAt: string;
}

export interface PaymentMethodItem {
  id: number;
  name?: string;
  code: string;
  icon?: string;
  isDefault?: boolean;
  isActive?: boolean;
}

export interface CustomerCheckout {
  orderNote: string;
  expectedDeliveredTime?: string | null;
  fullName?: string;
  phone?: string;
  email?: string;
  isRedInvoice?: boolean;
  companyName?: string;
  taxCode?: string;
  companyAddress?: string;
  invoiceEmail?: string;
}


export interface TransportItem {
  id: number;
  name: string;
  code: string;
  icon: string;
  isDefault: boolean;
  isActive: boolean;
  fee?: number;
  feeId?: string;
  expectedDeliveryDays?: number;
  description?: string;
}
