import { DeepLinkType } from "../type";

export const getNotificationPath = (type?: string): string => {
  if (type === undefined || type === null) return "/";

  switch (type) {
    case "Home":
      return "/";
    case "NewsDetail":
      return "/news/";
    case "OrderDetail":
      return "/account?tab=orders&orderCode=";
    case "RecurringOrderDetail":
      return "/account?tab=recurring-order&orderId=";
    case "ProductDetail":
      return "/product/";
    case "VoucherDetail":
      return "/account?tab=voucher";
    case "PromotionDetail":
      return "/product-collection/";
    case "PointsHistory":
      return "/account?tab=points";
    // case DeepLinkType.Other:
    // case "/":
    default:
      return "/";
  }
};

export const getNotificationLink = (type?: string, code?: string): string => {
  const basePath = getNotificationPath(type);
  if (!code) {
    return basePath;
  }

  if (basePath === "/") {
    return basePath;
  }

  if (basePath.endsWith("=") || basePath.endsWith("/")) {
    return `${basePath}${code}`;
  }
  return basePath.includes("?") ? `${basePath}&code=${code}` : `${basePath}/${code}`;
};
