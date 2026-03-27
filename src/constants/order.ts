import { Clock, Package, Truck, CheckCircle } from "lucide-react";
export enum OrderEnum {
  PENDING = 0,
  PROCESSING = 1,
  SHIPPING = 2,
  DELAYED = 3,
  SHIPPED = 4,
  COMPLETED = 5,
  CANCELLED = 6,
  UPDATINGDELIVERYSTATUS = 7,
  UPDATEDDELIVERYSTATUS = 8,
  RETURNED = 9
}

export const ORDER_CODE_LENGTH = 15;

export const ORDER_STEPS = [
  OrderEnum.PENDING,
  OrderEnum.PROCESSING,
  OrderEnum.SHIPPING,
  OrderEnum.COMPLETED,
];


export const ORDER_META = {
  [OrderEnum.PENDING]: {
    label: "Chờ xác nhận",
    icon: Clock,
  },
  [OrderEnum.PROCESSING]: {
    label: "Đang soạn",
    icon: Package,
  },
  [OrderEnum.SHIPPING]: {
    label: "Đang giao",
    icon: Truck,
  },
  [OrderEnum.COMPLETED]: {
    label: "Hoàn thành",
    icon: CheckCircle,
  },
};