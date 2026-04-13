import type { ProductDetailInterface } from '@/interface/product'

export const buildProductTrackingPayload = (data?: ProductDetailInterface | null) => {
    if (!data?.id || !data?.slug || !data?.basicInfo?.name) {
        return null
    }

    const basic = data.basicInfo
    const sales = data.salesInfo
    return {
        id: data.id,
        slug: data.slug,
        name: basic.name,
        sku: basic.sku,
        categoryId: basic.category?.id,
        categoryName: basic.category?.name,
        price: sales?.discountPrice || sales?.sellingPrice || 0,
        originalPrice: sales?.originalPrice || 0,
        stockQuantity: sales?.stockQuantity || 0,
        soldQuantity: sales?.soldQuantity || 0,
        promotionId: sales?.promotion?.promotionId,
        promotionName: sales?.promotion?.promotionName,
        discountPercent: sales?.promotion?.discountPercent,
        currency: 'VND',
    }
}