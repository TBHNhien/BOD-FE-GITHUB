import { ProductInterface } from '@/interface/product'

export interface RecurringItemInterface extends ProductInterface {
  quantity: number
}

export const freqMap: Record<string, string> = {
  Day: 'ngày',
  Week: 'tuần',
  Month: 'tháng',
}

export const dayMap: Record<string, string> = {
  Monday: 'Thứ 2',
  Tuesday: 'Thứ 3',
  Wednesday: 'Thứ 4',
  Thursday: 'Thứ 5',
  Friday: 'Thứ 6',
  Saturday: 'Thứ 7',
  Sunday: 'Chủ nhật',
}

export interface RecurringOrderItem {
  productId: number;
  imageUrl: string;
  name: string;
  price: number;
  discount: number;
  quantity: number;
}

export interface RecurringOrder {
  id: number;
  code: string;
  status: 'active' | 'paused' | 'cancelled';
  frequency: string;
  nextDelivery: string;
  total: number;
  items: RecurringOrderItem[];
}
