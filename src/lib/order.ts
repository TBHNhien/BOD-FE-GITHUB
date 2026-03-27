import { OrderEnum } from "@/constants/order";

export const mapOrderStatusToEnum = (status?: string): OrderEnum => {
  switch ((status || "").toUpperCase()) {
    case "PENDING":
      return OrderEnum.PENDING;
    case "PROCESSING":
      return OrderEnum.PROCESSING;
    case "SHIPPING":
      return OrderEnum.SHIPPING;
    case "COMPLETED":
      return OrderEnum.COMPLETED;
    default:
      return OrderEnum.PENDING;
  }
};