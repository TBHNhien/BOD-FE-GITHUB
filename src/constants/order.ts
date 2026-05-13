import { Clock, Package, Truck, CheckCircle, ShoppingBag, FileText } from "lucide-react";
import { appImages } from "./appInfo";
import { TabKey } from "@/views/Account/components/Order/components/OrderTabs";
import { getOrderFromStorage } from "@/lib/helper";
import { TransportItem } from "@/interface/cart";

type StoredOrder = {
  code: number
  count: number
}

export const OrderType = "buy_now"
export const UNPAID = "unpaid"
export const isNumericOrderCode = (code: string) => /^\d+$/.test(code);

export enum OrderEnum {
  PENDING = 0,
  PROCESSING = 1,
  SHIPPING = 2,
  DELAYED = 3,
  COMPLETED = 4,
  CANCELLED = 5,
  UPDATINGDELIVERYSTATUS = 6,
  UPDATEDDELIVERYSTATUS = 7,
  RETURNED = 8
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

export enum RecurringOrderEnumStatus {
  ACTIVE = 0,
  PAUSED = 1,
  CANCELLED = 2,
}

export enum RecurringOrderEnum {
  PICK_UP = 0,
  INFORMATION = 1,
  CONFIRMATION = 2,
}

export const RECURRING_ORDER_STEPS = [
  RecurringOrderEnum.PICK_UP,
  RecurringOrderEnum.INFORMATION,
  RecurringOrderEnum.CONFIRMATION,
]

export const RECURRING_ORDER_META = {
  [RecurringOrderEnum.PICK_UP]: {
    label: 'Sản phẩm',
    icon: ShoppingBag,
  },
  [RecurringOrderEnum.INFORMATION]: {
    label: 'Thông tin',
    icon: FileText,
  },
  [RecurringOrderEnum.CONFIRMATION]: {
    label: 'Hoàn tất',
    icon: CheckCircle,
  },
}


export const mapOrderStatus = (status: string): OrderEnum => {
  switch (status) {
    case "Pending":
      return OrderEnum.PENDING;

    case "Processing":
      return OrderEnum.PROCESSING;

    case "PickedUp":
    case "Shipping":
      return OrderEnum.SHIPPING;

    case "Completed":
      return OrderEnum.COMPLETED;
    
    case "Cancelled":
      return OrderEnum.CANCELLED

    case "Delayed":
    case "Returned":
    case "UpdatingDeliveryStatus":
    case "UpdatedDeliveryStatus":
    case "ReadyForPickup":
      return OrderEnum.PROCESSING;

    default:
      return OrderEnum.PROCESSING;
  }
};

export const getBaseOrderCode = (rawOrderCode: string): string => {
  if (!rawOrderCode) 
    return ''

  if (!/^\d+$/.test(rawOrderCode)) {
    return rawOrderCode
  }

  return String(Math.floor(Number(rawOrderCode) / 1000))
}
export const getFinalOrderCode = (rawOrderCode: string): string => {
  if (!rawOrderCode) 
    return ''

  if (!/^\d+$/.test(rawOrderCode)) {
    return rawOrderCode
  }

  const baseCode = Math.floor(Number(rawOrderCode) / 1000)
  const storedOrder = getOrderFromStorage<StoredOrder>()

  const isValidStoredOrder = storedOrder && typeof storedOrder.code === 'number' && typeof storedOrder.count === 'number'

  if (!isValidStoredOrder || storedOrder.code !== baseCode) {
    return String(baseCode)
  }

  return String(storedOrder.code)
}

export const TAB_TO_API_STATUS: Record<
  TabKey,
  string | null
> = {
  all: null, // không filter

  pending: "Pending",

  preparing: "Processing",

  shipping: "Shipping",

  done: "Completed",

  cancelled: "Cancelled",

  return: "Returned",
};

export const ORDER_STATUS_UI = {
  [OrderEnum.PENDING]: {
    label: 'Chờ xác nhận',
    color: 'text-[#EAB308]',
    bg: 'bg-[#FEFCE8]',
    border: 'border-[#EAB308]',
    icon: appImages.clock,
  },
  [OrderEnum.PROCESSING]: {
    label: 'Đang soạn hàng',
    color: 'text-[#3B82F6]',
    bg: 'bg-[#EFF6FF]',
    border: 'border-[#60A5FA]',
    icon: appImages.badge,
  },
  [OrderEnum.SHIPPING]: {
    label: 'Đang giao',
    color: 'text-[#FE7B2A]',
    bg: 'bg-[#FFF8F5]',
    border: 'border-[#FE7B2A]',
    icon: appImages.truck,
  },
  [OrderEnum.COMPLETED]: {
    label: 'Hoàn thành',
    color: 'text-[#0CA74D]',
    bg: 'bg-[#EEFCF3]',
    border: 'border-[#0CA74D]',
    icon: appImages.checkedCart,
  },
  [OrderEnum.CANCELLED]: {
    label: 'Đã hủy',
    color: 'text-[#EF4444]',
    bg: 'bg-[#FEF2F2]',
    border: 'border-[#EF4444]',
    icon: appImages.cancelOrder,
  },
  [OrderEnum.RETURNED]: {
    label: 'Đã trả hàng',
    color: 'text-[#FE7B2A]',
    bg: 'bg-[#FFF8F5]',
    border: 'border-[#FE7B2A]',
    icon: appImages.rotateCw,
  },
};

export const getPurchaseEventName = (status: string) => {
  switch (status) {
    case 'PAID':
      return 'purchase';
    case 'UNPAID':
      return 'purchase_pending';
    case 'CANCELLED':
      return 'purchase_cancelled';
    default:
      return null;
    }
};

const DEFAULT_TRANSPORT_CODE = 'XanhSM';

export const getDefaultTransport = (methods: TransportItem[]) => {
  const activeMethods = methods.filter((item) => item.isActive);

  return (
    activeMethods.find((item) => item.code === DEFAULT_TRANSPORT_CODE) || activeMethods.find((item) => item.isDefault) || activeMethods[0] || null
  );
};