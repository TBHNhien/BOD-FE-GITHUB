import { ProductInterface } from '@/interface/product'
import { PromotionProduct } from '@/interface/promotion'

export interface ProductWithPromotion extends ProductInterface {
  giftProducts?: PromotionProduct[]
  selectAll?: boolean
}

