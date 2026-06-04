import { PointHistoryItemData } from "./types";

export const genDescription = (item: PointHistoryItemData, isOrderCompleted: boolean) => {
  if (isOrderCompleted) {
    return `Cộng điểm từ đơn hàng ${item.orderCode}`;
  }
  return `Mã voucher: ${item.couponCode}`
 
};