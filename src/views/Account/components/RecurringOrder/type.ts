import { ProductInterface } from '@/interface/product'

export interface RecurringItemInterface extends ProductInterface {
  quantity: number
}