import { formatPrice } from '@/lib/helper'
import { RecurringItemInterface } from '../type'
import Image from 'next/image'

interface Props {
  item: RecurringItemInterface
}

const RecurringProductItem = ({ item }: Props) => {
  const basePrice = Number(item.sellingPrice ?? 0)
  const manualDiscount = Number(item.discount ?? 0)
  const quantity = Number(item.quantity ?? 1)
  const promotionPrice = item.promotion?.discountedPrice
  const promotionStatus = item.promotion?.isEnabled
  
  const hasPromotionPrice = promotionPrice !== undefined && promotionPrice !== null && !Number.isNaN(Number(promotionPrice))
  // const unitFinalPrice = hasPromotionPrice && promotionStatus ? Number(promotionPrice) : Math.max(basePrice - manualDiscount, 0)
  // const hasDiscount = unitFinalPrice < basePrice
  // const discountPercent = hasDiscount && basePrice > 0 ? Math.round(((basePrice - unitFinalPrice) / basePrice) * 100) : 0
  const unitFinalPrice = basePrice
  const hasDiscount = false
  const discountPercent = 0
  
  const lineTotal = unitFinalPrice * quantity
  const imageUrl = item.image?.desktopUrl || item.image?.mobileUrl || ''
  
  return (
    <div className="grid md:grid-cols-[1fr_130px_105px] items-center gap-4 py-4 border-b border-[#E5E5E5] last:border-0">
      <div className="flex gap-4">
        <div className="w-[80px] h-[80px] rounded-[8px] border overflow-hidden flex-shrink-0">
          <Image
            src={imageUrl}
            alt={item.name || 'product'}
            width={80}
            height={80}
            className="object-contain w-full h-full"
          />
        </div>

        <div className="flex justify-between flex-1 min-w-0">
          <div className="flex flex-col flex-1 min-w-0 justify-center">
            <h3 className="text-sm text-black line-clamp-2">{item.name}</h3>

            <div className="w-full flex items-center justify-between mt-1">
              <span className="text-[#EB5E25] text-base font-semibold">
                {formatPrice(unitFinalPrice)}
              </span>

              <span className="text-sm text-[#737373] md:hidden">x{quantity}</span>
            </div>

            {hasDiscount && (
              <div className="flex items-center gap-2 mt-1 md:mb-0">
                <span className="text-[#737373] line-through text-xs font-semibold">
                  {formatPrice(basePrice)}
                </span>
                <span className="px-2 h-[24px] text-xs font-medium text-[#DC2626] rounded-[6px] bg-[#FEE2E2] flex items-center justify-center">
                  -{discountPercent}%
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="hidden md:flex justify-center text-sm text-[#0A0A0A]">
        {quantity}
      </div>

      <div className="hidden md:flex items-center justify-end text-[#EB5E25] font-semibold">
        {formatPrice(lineTotal)}
      </div>
    </div>
  )
}

export default RecurringProductItem
