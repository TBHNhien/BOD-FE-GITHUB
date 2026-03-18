export interface CartItem {
  id: number
  name: string
  imageSrc: string
  unitPrice: number
  originalPrice: number
  quantity: number
  isAvailable: boolean
}

export interface CartProduct {
  id: number;
  options: any[];
  name: string;
  imageUrl: string;
  quantity: number;
  discount: number;
  price: number;
  totalDiscount: number;
  totalPrice: number;
  productType: string;
  promotion: any | null;
  comboId: number;
  comboName: string;
  comboImage: string;
}

export interface CartData {
  products: CartProduct[];
  bonusProducts: any[];
  voucher: any | null;
  delivery: any | null;
  orderType: "Delivery" | "Pickup"; 
}

export interface CartState {
  basketId: string;
  totalDiscount: number;
  totalPrice: number;
  createdAt: string;
  loading: boolean;
  error: string | null;
  message: string | null;
  data: CartData;
}

export interface CartStorage {
  basketId: string;
  createdAt: string;
}