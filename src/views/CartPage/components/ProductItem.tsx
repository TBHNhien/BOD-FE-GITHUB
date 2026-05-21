'use client'

import QuantitySelector from '@/components/quantityComponent/QuantityComponent'
import { appImages } from '@/constants/appInfo'
import { CartProduct } from '@/interface/cart'
import { formatPrice } from '@/lib/helper'
import Image from 'next/image'

interface Props {
  item: CartProduct
  onQuantityChange: (id: number, quantity: number) => void
  onDelete?: (id: number) => void
  showQuantity?: boolean
  showDelete?: boolean
  isCheckoutPage?: boolean
}

const getItemPricing = (item: CartProduct) => {
  const basePrice = Number(item.price ?? 0)
  const promotionPrice = item.promotion?.discountedPrice
  const manualDiscount = Number(item.discount ?? 0)
  const quantity = Number(item.quantity ?? 1)
  const promotionStatus = item.promotion?.isEnabled

  const hasPromotionPrice = promotionPrice !== undefined && promotionPrice !== null && !Number.isNaN(Number(promotionPrice))
  const unitFinalPrice =
    hasPromotionPrice && promotionStatus
      ? Number(promotionPrice)
      : Math.max(basePrice - manualDiscount, 0)
  const hasDiscount = unitFinalPrice < basePrice
  const discountPercent = hasDiscount && basePrice > 0 ? Math.round(((basePrice - unitFinalPrice) / basePrice) * 100) : 0
  const lineTotal = unitFinalPrice * quantity
  const stockQuantity = Number(item.stockQuantity ?? 0)
      
  return {
    quantity,
    basePrice,
    unitFinalPrice,
    hasDiscount,
    discountPercent,
    lineTotal,
    stockQuantity,
  }
}

const ProductItem = (props: Props) => {
    const {
        item,
        showDelete = true,
        showQuantity = true,
        isCheckoutPage = false,
        onQuantityChange,
        onDelete,
    } = props;
    const { quantity, basePrice, unitFinalPrice, hasDiscount, discountPercent, lineTotal, stockQuantity } = getItemPricing(item)
    const isOutOfStock = stockQuantity <= 0;

    const handleChange = (value: number) => {
        onQuantityChange(item.id, value)
    }

    return (
        <div
            className={`grid ${
                showQuantity ? 'md:grid-cols-[1fr_284px]' : 'md:grid-cols-[1fr_284px]'
            } items-start gap-6`}
        >
            <div className="flex gap-4">
                <div className="w-[80px] h-[80px] rounded-[8px] border overflow-hidden flex-shrink-0 relative">
                    <img
                        src={`${process.env.NEXT_PUBLIC_FILE_URL}/${item.imageUrl}`}
                        alt={item.name || 'product'}
                        width={80}
                        height={80}
                        className="object-contain w-full h-full"
                    />
                    {isOutOfStock && (
                        <div className="absolute bottom-0 left-0 right-0 bg-[#0A0A0A]/70 py-[3px] flex items-center justify-center">
                            <span className="text-xs leading-4 text-white">Hết hàng</span>
                        </div>
                    )}
                </div>

                <div className="flex justify-between flex-1 min-w-0">
                    <div className="flex flex-col flex-1 min-w-0">
                        <h3 className={`text-sm line-clamp-2 ${isOutOfStock ? 'text-[#737373]' : 'text-black'}`}>{item.name}</h3>

                        <div className="w-full flex items-center justify-between mt-1">
                            <span className={`text-base font-bold  ${isOutOfStock ? 'text-[#737373]' : 'text-[#EB5E25]'}`}>
                                {formatPrice(unitFinalPrice)}
                            </span>

                            {isCheckoutPage && (
                                <span className="text-sm text-[#737373] md:hidden">x{quantity}</span>
                            )}
                        </div>

                        {hasDiscount && (
                            <div className="flex items-center gap-2 mb-2 md:mb-0">
                                <span className="text-[#737373] line-through text-xs font-semibold">
                                    {formatPrice(basePrice)}
                                </span>
                                <span className="w-[56px] h-[28px] text-sm font-medium text-[#DC2626] rounded-[8px] bg-[#FEE2E2] flex items-center justify-center">
                                    -{discountPercent}%
                                </span>
                            </div>
                        )}

                        {!isCheckoutPage && (
                        <div className="md:hidden flex mt-2 gap-4 justify-between">
                            <div className='w-[96px]'>
                                {showQuantity ? (
                                    <QuantitySelector
                                        min={1}
                                        max={99}
                                        value={quantity}
                                        onChange={handleChange}
                                        onDecreaseAtMin={() => onDelete?.(item.id)}
                                        disableDecreaseAtMin={false}
                                        disabled={isOutOfStock}
                                    />
                                ) : (
                                    <p>{quantity}</p>
                                )}
                            </div>

                            {showDelete && (
                                <button
                                    type="button"
                                    className="flex items-center justify-center w-8 h-8"
                                    onClick={() => onDelete?.(item.id)}
                                >
                                    <Image
                                        src={appImages.iconTrashCart}
                                        alt="delete"
                                        width={16}
                                        height={16}
                                        className="cursor-pointer"
                                    />
                                </button>
                            )}
                        </div>
                        )}
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-[120px_84px_32px] gap-4 md:gap-6'>
                <div className="hidden md:flex justify-center">
                    {showQuantity ? (
                        <QuantitySelector
                            min={1}
                            max={stockQuantity}
                            value={quantity}
                            onChange={handleChange}
                            onDecreaseAtMin={() => onDelete?.(item.id)}
                            disableDecreaseAtMin={false}
                            disabled={isOutOfStock}
                        />
                    ) : (
                        <p>{quantity}</p>
                    )}
                </div>

                <div className={`hidden md:flex items-center justify-end font-semibold ${isOutOfStock ? 'text-[#737373]' : 'text-[#EB5E25]'}`}>
                    {formatPrice(lineTotal)}
                </div>

                {showDelete && (
                    <button
                        type="button"
                        className="hidden md:flex items-center justify-center"
                        onClick={() => onDelete?.(item.id)}
                    >
                        <Image
                            src={appImages.iconTrashCart}
                            alt="delete"
                            width={16}
                            height={16}
                            className="cursor-pointer"
                        />
                    </button>
                )}
            </div>
        </div>
    )
}

export default ProductItem