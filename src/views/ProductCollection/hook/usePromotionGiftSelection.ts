import { CartProduct } from '@/interface/cart'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { ProductWithPromotion } from '../type'

const getGiftId = (gift: any) => gift.giftId || gift.productId || gift.id

const getCartSelectedGiftIds = (cartItem?: CartProduct) => {
    if (!cartItem) {
        return []
    }
    const selectedGiftIds = (cartItem.gifts || []).filter((gift) => gift.selected === true).map((gift) => getGiftId(gift))
    const selectedBonusIds = (cartItem.bonusItems || []).filter((gift) => gift.selected === true).map((gift) => getGiftId(gift))
    return [...selectedGiftIds, ...selectedBonusIds].filter(Boolean)
}

export function usePromotionGiftSelection(product?: ProductWithPromotion, cartItem?: CartProduct) {
    const [selectedGiftIds, setSelectedGiftIds] = useState<number[]>([])

    const gifts = product?.giftProducts || []
    const isRadio = product?.selectAll === false

    useEffect(() => {
        if (!gifts.length) {
            setSelectedGiftIds([])
            return
        }

        const currentGiftIds = gifts.map((gift) => Number(getGiftId(gift))).filter(Boolean)
        const cartSelectedGiftIds = getCartSelectedGiftIds(cartItem).map(Number).filter((giftId) => currentGiftIds.includes(giftId))

        setSelectedGiftIds((prev) => {
            if(cartSelectedGiftIds.length) {
                return isRadio ? [cartSelectedGiftIds[0]] : cartSelectedGiftIds
            }
            const preservedSelection = prev.map(Number).filter((id) => currentGiftIds.includes(id))
            if(preservedSelection.length){
                return isRadio ? [preservedSelection[0]] : preservedSelection
            }

            return isRadio ? [Number(getGiftId(gifts[0]))] : currentGiftIds
        })
    }, [cartItem, gifts, isRadio, product?.id])

    const selectedGiftNames = useMemo(() => {
        return gifts.filter((gift) => selectedGiftIds.includes(Number(getGiftId(gift)))).map((gift) => gift.name)
    }, [gifts, selectedGiftIds])

    const toggleGift = useCallback((giftId: number) => {
        setSelectedGiftIds((prev) => {
            if (isRadio) 
                return [giftId]

            const isSelected = prev.includes(giftId)
            if (isSelected && prev.length === 1) 
                return prev
            return isSelected ? prev.filter((id) => id !== giftId) : [...prev, giftId]
        })
    },[isRadio])

    return {
        gifts,
        isRadio,
        selectedGiftNames,
        selectedGiftIds,
        toggleGift
    }
}
