'use client'
import { BonusItems, CartProduct, GiftProduct } from '@/interface/cart'
import { getImageUrl } from '@/lib/helper'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import CartGiftList from './CartGiftList'
import CartProductRow from './CartProductRow'
import {
  getCartItemPricing,
  getCartGiftSelectionId,
  getCombinedGifts,
  getPromotionImage,
  getPromotionName,
  getPromotionSlug,
  isPromotionCartItem,
} from '../cartItem.helper'

type CartGift = GiftProduct | BonusItems

interface Props {
  item: CartProduct
  onQuantityChange?: (id: number, quantity: number) => void
  onChangeGiftSelection?: (productId: number, selectedGiftIds: number[]) => void
  onDelete?: (id: number) => void
  showQuantity?: boolean
  showDelete?: boolean
  isCheckoutPage?: boolean
  hidePromotionHeader?: boolean
}

export default function ProductItem(props: Props) {
  const {
    item,
    showDelete = true,
    showQuantity = true,
    isCheckoutPage = false,
    onQuantityChange,
    onDelete,
    onChangeGiftSelection,
    hidePromotionHeader = false,
  } = props;
  const [selectedGiftIds, setSelectedGiftIds] = useState<number[]>([])
  const initializedItemIdRef = useRef<number | null>(null)

  const pricing = useMemo(() => getCartItemPricing(item), [item])

  const gifts = useMemo(() => {
    return getCombinedGifts(item, isCheckoutPage)
  }, [item, isCheckoutPage])

  const isPromo = isPromotionCartItem(item, gifts)
  const shouldShowPromotionHeader = item.showPromotionGroup === true && isPromo
  const promotionSlug = getPromotionSlug(item)

  useEffect(() => {
    if (initializedItemIdRef.current === item.id) {
      return
    }

    const explicitSelectedIds = gifts
      .filter((gift) => gift.selected === true)
      .map(getCartGiftSelectionId)
      .filter(Boolean)

    if (explicitSelectedIds.length) {
      setSelectedGiftIds(explicitSelectedIds)
      initializedItemIdRef.current = item.id
      return
    }

    const validGifts = gifts.filter(
      (gift) => gift.isValid !== false && getCartGiftSelectionId(gift)
    )

    if (!validGifts.length) {
      setSelectedGiftIds([])
      initializedItemIdRef.current = item.id
      return
    }

    const isRadio = validGifts.some((gift) => gift.selectAll === false)

    setSelectedGiftIds(
      isRadio
        ? [getCartGiftSelectionId(validGifts[0])]
        : validGifts.map(getCartGiftSelectionId)
    )
    initializedItemIdRef.current = item.id
  }, [gifts, item.id])

  const handleQuantityChange = (quantity: number) => {
    onQuantityChange?.(item.id, quantity)
  }

  const handleToggleGift = (gift: CartGift) => {
    const giftId = getCartGiftSelectionId(gift)

    if (!giftId || gift.isValid === false || pricing.isOutOfStock) return

    const isRadio = gift.selectAll === false
    const isSelected = selectedGiftIds.includes(giftId)

    let nextSelected: number[]

    if (isRadio) {
      if (isSelected) return

      nextSelected = [giftId]
    } else {
      nextSelected = isSelected
        ? selectedGiftIds.filter((id) => id !== giftId)
        : [...selectedGiftIds, giftId]

      if (!nextSelected.length) return
    }

    setSelectedGiftIds(nextSelected)
    onChangeGiftSelection?.(gift.triggerProductId || item.id, nextSelected)
  }

  if (!isPromo) {
    return (
      <div className="flex flex-col gap-4 border-b border-[#E5E5E5] py-4 first:pt-0 last:border-b-0 last:pb-0">
        <CartProductRow
          item={item}
          pricing={pricing}
          showDelete={showDelete}
          showQuantity={showQuantity}
          isCheckoutPage={isCheckoutPage}
          onDelete={onDelete}
          onQuantityChange={handleQuantityChange}
        />
      </div>
    )
  }

  const productContent = (
    <>
      <CartProductRow
        item={item}
        pricing={pricing}
        imageSize={72}
        showDelete={showDelete}
        showQuantity={showQuantity}
        isCheckoutPage={isCheckoutPage}
        onDelete={onDelete}
        onQuantityChange={handleQuantityChange}
      />

      <CartGiftList
        gifts={gifts}
        itemImageUrl={item.imageUrl}
        selectedGiftIds={selectedGiftIds}
        isOutOfStock={pricing.isOutOfStock}
        isCheckoutPage={isCheckoutPage}
        onToggleGift={handleToggleGift}
      />
    </>
  )

  if (hidePromotionHeader) {
    return (
      <div className="flex flex-col gap-4">
        {productContent}
      </div>
    )
  }

  if (!shouldShowPromotionHeader) {
    return (
      <div className="flex flex-col gap-4 border-b border-[#E5E5E5] py-4 first:pt-0 last:border-b-0 last:pb-0">
        {productContent}
      </div>
    )
  }

  return (
    <div className="mt-4 flex flex-col border-b border-[#E5E5E5] pb-4 first:mt-0 last:border-b-0 last:pb-0">
      <div className="flex w-full items-start gap-4">
        <Image
          src={getImageUrl(getPromotionImage(item))}
          alt={getPromotionName(item)}
          width={80}
          height={80}
          className="shrink-0 rounded-lg object-contain"
        />

        <div className="flex min-w-0 flex-col pt-1">
          {promotionSlug ? (
            <Link
              href={`/product-collection/${promotionSlug}`}
              className="line-clamp-2 text-base font-semibold text-[#0A0A0A] transition-colors duration-200 hover:text-[#EB5E25]"
            >
              {getPromotionName(item)}
            </Link>
          ) : (
            <span className="line-clamp-2 text-base font-semibold text-[#0A0A0A]">
              {getPromotionName(item)}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4 pl-[96px]">
        {productContent}
      </div>
    </div>
  )
}
