import { Item } from '@/interface/order';
import { ProductInterface } from '@/interface/product'

export interface RecurringItemInterface extends ProductInterface {
  quantity: number
}

export enum FrequencyEnum {
  Daily = 'Daily',
  Weekly = 'Weekly',
  Monthly = 'Monthly',
}

export enum DayEnum {
  MONDAY = 'MONDAY',
  TUESDAY = 'TUESDAY',
  WEDNESDAY = 'WEDNESDAY',
  THURSDAY = 'THURSDAY',
  FRIDAY = 'FRIDAY',
  SATURDAY = 'SATURDAY',
  SUNDAY = 'SUNDAY',
}
export enum StatusEnum {
  ACTIVE = 'Active',
  INACTIVE = 'Inactive',
  CANCELLED = 'Cancelled',
}


export interface RecurringOrderItem {
  productId: number;
  imageUrl: string;
  name: string;
  price: number;
  discount: number;
  quantity: number;
  sku?: string;
}

export interface RecurringOrderListInterface {
  totalPage: number
  total: number
  pageSize: number
  page: number
  nextPage: null
  previousPage: null
  items: RecurringOrder[]
}
export interface RecurringOrder {
  id: number;
  code: string;
  buyerName: string;
  address: string;
  productCount: number;
  totalAmount: number;
  cycleDescription: string;
  totalOrdersCreated: number;
  paymentMethod: string;
  isActive: boolean | null;
  frequency: FrequencyEnum | null;
  status: string;
  scheduleConfig: ScheduleConfig | null
  lastExecutedTime: string | null;
  createdTime: string;
}
export const freqMap: Record<FrequencyEnum, string> = {
  [FrequencyEnum.Daily]: 'ngày',
  [FrequencyEnum.Weekly]: 'tuần',
  [FrequencyEnum.Monthly]: 'tháng',
}

export const dayMap: Record<DayEnum, string> = {
  [DayEnum.MONDAY]: 'Thứ 2',
  [DayEnum.TUESDAY]: 'Thứ 3',
  [DayEnum.WEDNESDAY]: 'Thứ 4',
  [DayEnum.THURSDAY]: 'Thứ 5',
  [DayEnum.FRIDAY]: 'Thứ 6',
  [DayEnum.SATURDAY]: 'Thứ 7',
  [DayEnum.SUNDAY]: 'Chủ nhật',
}

export const dayOrder: DayEnum[] = [
  DayEnum.MONDAY,
  DayEnum.TUESDAY,
  DayEnum.WEDNESDAY,
  DayEnum.THURSDAY,
  DayEnum.FRIDAY,
  DayEnum.SATURDAY,
  DayEnum.SUNDAY,
]

export interface RecurringPersonInfo {
  firstName?: string | null
  lastName?: string | null
  phone: string | null
  fullName: string | null
  address: string | null
  email: string | null
  latitude?: string | number | null
  longitude?: string | number | null
}

export interface CreateRecurringOrderFormValues {
  storeId: number
  userId: string | number | null
  paymentMethod: string | null
  frequency: FrequencyEnum | null
  scheduleConfig: {
    interval: number
    timeOfDay: string | null
    daysOfWeek: DayEnum[] | null
    daysOfMonth: number[] | null
    timezone?: string | null
    startDate?: string | null
    endDate?: string | null
  }
  note: string | null
  buyer: RecurringPersonInfo
  shipping: RecurringPersonInfo
  invoice: Invoice | null
  deliveryMethod: string | null
  items: {
    productId: number
    quantity: number
  }[]
}

export interface RecurringOrderDetails {
  id: number;
  code: string;
  userId: number;
  storeId: number;
  isActive: boolean;
  frequency: FrequencyEnum | null
  paymentMethod: string;
  scheduleConfig: ScheduleConfig;
  note: string;
  buyer: ContactInfo;
  shipping: ContactInfo;
  items: Item[];
  totalAmount: number;
  totalOrdersCreated: number;
  cycleDescription: string;
  lastExecutedTime: string | null;
  createdTime: string;
  invoice: Invoice | null;
  deliveryMethodId: number | null;
  estimatedDeliveryFee: number | null;
  exceedLimit: boolean;
}

export interface ScheduleConfig {
  interval: number;
  timeOfDay: string;
  daysOfWeek: DayEnum[] | null;
  daysOfMonth: number[] | null;
  timezone: string;
  startDate: string;
  endDate: string | null;
}

export interface ContactInfo {
  firstName: string;
  lastName: string;
  phone: string;
  fullName: string;
  address: string;
  email: string;
}

export interface Invoice {
  companyName: string | null;
  address: string | null;
  email: string | null;
  taxCode: string | null;
}

export interface TaxInfo {
  companyName: string,
  taxCode: string,
  address: string
}