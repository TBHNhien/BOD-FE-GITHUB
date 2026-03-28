import { ProductInterface } from "@/interface/product";

export const formatPrice = (price: number) => {
    return price?.toLocaleString("vi-VN") + "đ";
};

export const getProductPrice = (product: ProductInterface) => {
    const { sellingPrice, discount, promotion } = product;

    const hasPromotion = promotion?.isEnabled;

    if (hasPromotion) {
        return {
        finalPrice: promotion.discountedPrice,
        originalPrice: sellingPrice,
        discountPercent: Math.round(promotion.discountPercent),
        };
    }

    const finalPrice = sellingPrice - (discount || 0);
    const discountPercent = sellingPrice
        ? Math.round(((discount || 0) / sellingPrice) * 100)
        : 0;

    return {
        finalPrice,
        originalPrice: sellingPrice,
        discountPercent,
    };
};