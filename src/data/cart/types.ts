export interface CartItem {
  id: string;
  name: string;
  imageSrc: string;
  unitPrice: number;
  originalPrice?: number;
  discountPercentage?: number;
  quantity: number;
  isAvailable: boolean;
}

export interface CartSummary {
  subtotal: number;
  discount: number;
  total: number;
}
