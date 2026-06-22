import { BonusItems, CartProduct, GiftProduct } from '@/interface/cart'

export type CartGift = GiftProduct | BonusItems
export type GroupedCartItem =| 
    {
        type: 'single'
        key: string
        item: CartProduct
    } | 
    {
        type: 'promotion'
        key: string
        items: CartProduct[]
    }

export const getCartItemPricing = (item: CartProduct) => {
    const basePrice = Number(item.price ?? 0)
    const promotionPrice = item.promotion?.discountedPrice
    const manualDiscount = Number(item.discount ?? 0)
    const quantity = Number(item.quantity ?? 1)
    const stockQuantity = Number(item.stockQuantity ?? 0)

    const hasPromotionPrice = promotionPrice !== undefined && promotionPrice !== null && !Number.isNaN(Number(promotionPrice))

    const unitFinalPrice = hasPromotionPrice && item.promotion?.isEnabled ? Number(promotionPrice) : Math.max(basePrice - manualDiscount, 0)

    const hasDiscount = unitFinalPrice < basePrice
    const discountPercent = hasDiscount && basePrice > 0 ? Math.round(((basePrice - unitFinalPrice) / basePrice) * 100) : 0

    return {
        quantity,
        basePrice,
        unitFinalPrice,
        hasDiscount,
        discountPercent,
        lineTotal: unitFinalPrice * quantity,
        stockQuantity,
        isOutOfStock: stockQuantity <= 0,
    }
}

export const getPromotionImage = (item: CartProduct) => {
    return (
        item.comboImage ||
        item.promotion?.imageUrl ||
        item.promotion?.image ||
        item.imageUrl
    )
}

export const getPromotionName = (item: CartProduct) => {
    return item.promotion?.promotionName || item.comboName || 'CHƯƠNG TRÌNH KHUYẾN MÃI'
}

export const getPromotionSlug = (item: CartProduct) => {
    return item.promotion?.slug || ''
}

export const getPromotionGroupKey = (item: CartProduct) => {
    if (item.showPromotionGroup !== true) 
        return ''
    const promotionId = item.promotion?.promotionId
    const promotionSlug = item.promotion?.slug

    if (promotionId != null) {
        return `promotion-${promotionId}`
    }

    if (promotionSlug) {
        return `promotion-slug-${promotionSlug}`
    }

    return ''
}

export const getCombinedGifts = (item: CartProduct, isCheckoutPage?: boolean ): CartGift[] => {
    const gifts = [...(item.gifts || []), ...(item.bonusItems || [])]
    if (isCheckoutPage) {
        return gifts.filter((gift) => gift.selected === true)
    }
    return gifts
}

export const getCartGiftSelectionId = (gift: CartGift) => {
    const giftId = 'giftId' in gift ? gift.giftId : undefined
    return Number(giftId || gift.productId || gift.id || 0)
}

export const isPromotionCartItem = (item: CartProduct, gifts: CartGift[]) => {
    return !!(item.promotion || item.comboName || gifts.length > 0)
}

export const groupCartItemsByPromotion = (items: CartProduct[] = []): GroupedCartItem[] => {
    const orderedEntries: Array<{ key: string; items: CartProduct[] }> = []
    const groupMap = new Map<string, { key: string; items: CartProduct[] }>()

    items.forEach((item) => {
        const groupKey = getPromotionGroupKey(item)

        if (!groupKey) {
            orderedEntries.push({
                key: `single-${item.id}`,
                items: [item],
            })
            return
        }

        const existingGroup = groupMap.get(groupKey)

        if (existingGroup) {
            existingGroup.items.push(item)
            return
        }

        const nextGroup = {
            key: groupKey,
            items: [item],
        }

        groupMap.set(groupKey, nextGroup)
        orderedEntries.push(nextGroup)
    })

    return orderedEntries.map((entry) => {
        if (entry.items.length === 1 && !getPromotionGroupKey(entry.items[0])) {
            return {
                type: 'single' as const,
                key: `${entry.key}-${entry.items[0].id}`,
                item: entry.items[0],
            }
        }

        return {
            type: 'promotion' as const,
            key: entry.key,
            items: entry.items,
        }
    })
}
