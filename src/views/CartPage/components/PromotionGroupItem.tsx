'use client'

import { CartProduct } from '@/interface/cart'
import { getImageUrl } from '@/lib/helper'
import Image from 'next/image'
import Link from 'next/link'
import ProductItem from './ProductItem'
import {
  getPromotionImage,
  getPromotionName,
  getPromotionSlug,
} from '../cartItem.helper'

interface Props {
  items: CartProduct[]
  onQuantityChange?: (id: number, quantity: number) => void
  onChangeGiftSelection?: (productId: number, selectedGiftIds: number[]) => void
  onDelete?: (id: number) => void
  onRemovePromotion?: (items: CartProduct[]) => void
  showQuantity?: boolean
  showDelete?: boolean
  isCheckoutPage?: boolean
}

export default function PromotionGroupItem(props: Props) {
  const {
    items,
    onQuantityChange,
    onChangeGiftSelection,
    onDelete,
    onRemovePromotion,
    showQuantity = true,
    showDelete = true,
    isCheckoutPage = false,
  } = props

  const promotionItem = items[0]

  if (!promotionItem) {
    return null
  }

  const promotionSlug = getPromotionSlug(promotionItem)
  const promotionName = getPromotionName(promotionItem)

  return (
    <div className="mt-4 flex flex-col border-b border-[#E5E5E5] pb-4 first:mt-0 last:border-b-0 last:pb-0">
      <div className="flex w-full items-start gap-4">
        <Image
          src={getImageUrl(getPromotionImage(promotionItem))}
          alt={promotionName}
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
              {promotionName}
            </Link>
          ) : (
            <span className="line-clamp-2 text-base font-semibold text-[#0A0A0A]">
              {promotionName}
            </span>
          )}

          {!isCheckoutPage && onRemovePromotion ? (
            <button
              type="button"
              onClick={() => onRemovePromotion(items)}
              className="mt-1 w-fit text-xs hover:opacity-85 underline-offset-2 transition-colors duration-200 text-[#EB5E25]"
            >
              Xoá toàn bộ combo
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-4 pl-[96px]">
        {items.map((item, index) => (
          <div
            key={item.id}
            className={index === 0 ? '' : 'border-t border-[#E5E5E5] pt-4'}
          >
            <ProductItem
              item={item}
              showDelete={showDelete}
              showQuantity={showQuantity}
              isCheckoutPage={isCheckoutPage}
              onDelete={onDelete}
              onQuantityChange={onQuantityChange}
              onChangeGiftSelection={onChangeGiftSelection}
              hidePromotionHeader
            />
          </div>
        ))}
      </div>
    </div>
  )
}
