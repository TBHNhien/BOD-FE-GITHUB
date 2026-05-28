'use client'

import { useState, useEffect } from 'react'
import QuantitySelector from '@/components/quantityComponent/QuantityComponent'
import { appImages } from '@/constants/appInfo'
import { BonusItems, CartProduct, GiftProduct } from '@/interface/cart'
import { formatPrice } from '@/lib/helper'
import Image from 'next/image'
import { Check, ChevronDown, ChevronUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  item: CartProduct
  onQuantityChange: (id: number, quantity: number) => void
  onChangeGiftSelection?: (productId: number, selectedGiftIds: number[]) => void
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
        onChangeGiftSelection,
    } = props;
    const { quantity, basePrice, unitFinalPrice, hasDiscount, discountPercent, lineTotal, stockQuantity } = getItemPricing(item)
    const isOutOfStock = stockQuantity <= 0;

    const [selectedGiftIds, setSelectedGiftIds] = useState<number[]>([]);
    const [isGiftsExpanded, setIsGiftsExpanded] = useState(false);

    useEffect(() => {
        const giftSelectedIds = item.gifts
            ?.filter((g: GiftProduct) => g.selected === true)
            ?.map((g: GiftProduct) => g.id) || [];
            
        const bonusSelectedIds = item.bonusItems
            ?.filter((b: BonusItems) => b.selected === true)
            ?.map((b: BonusItems) => b.id) || [];
            
        setSelectedGiftIds([...giftSelectedIds, ...bonusSelectedIds]);
    }, [item.gifts, item.bonusItems]);

    const handleChange = (value: number) => {
        onQuantityChange(item.id, value)
    }

    let combinedGifts = [
        ...(item.gifts || []),
        ...(item.bonusItems || [])
    ];

    if (isCheckoutPage) {
      combinedGifts = combinedGifts.filter((gift: any) => 
        gift.selected === true
      );
    }

    return (
        <div className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 border-b border-[#E5E5E5] last:border-b-0">
        <div
            className={`grid ${
                showQuantity ? 'md:grid-cols-[1fr_284px]' : 'md:grid-cols-[1fr_284px]'
            } items-start gap-6`}
        >
            <div className="flex gap-4">
                <div className="w-[80px] h-[80px] rounded-[8px] border overflow-hidden flex-shrink-0">
                    <Image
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
            <div className='hidden md:grid grid-cols-[120px_84px_32px] gap-4 md:gap-6'>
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
        {combinedGifts.length > 0 && (
            <div className="relative flex flex-col gap-4 border border-[#EB5E25]/10 bg-[#FFFDFC]/40 p-4 rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.01)] mt-2">
                <div className="flex flex-col gap-4">
                  {(() => {
                    const giftElements = combinedGifts.map((gift: any) => {
                      const isSelected = selectedGiftIds.includes(gift.id);
                      const isRadio = gift.selectAll === false;

                      return (
                        <div key={gift.id} className={`grid ${showQuantity ? 'md:grid-cols-[1fr_284px]' : 'md:grid-cols-[1fr_284px]'} items-start md:items-center gap-6 ${gift.isValid === false ? 'opacity-40 select-none' : ''}`}>
                            <div className="flex gap-4 md:items-center items-start">
                                {!isCheckoutPage && (
                                  <div
                                    className={`flex h-5 w-5 mt-0.5 md:mt-0 shrink-0 items-center justify-center border ${gift.isValid === false ? 'border-[#E5E5E5] bg-[#F5F5F5] cursor-not-allowed' : 'cursor-pointer'} ${isRadio ? 'rounded-full' : 'rounded-[4px]'} ${
                                      isSelected
                                        ? (gift.isValid === false ? 'border-[#D4D4D4] bg-[#D4D4D4] text-[#A3A3A3]' : 'border-[#EB5E25] bg-[#EB5E25] text-white shadow-sm')
                                        : (gift.isValid === false ? 'border-[#E5E5E5] bg-[#F5F5F5]' : 'border-[#D4D4D4] bg-white hover:border-[#EB5E25]/50')
                                    }`}
                                    onClick={() => {
                                      if (gift.isValid === false) return;
                                      let newSelected: number[];
                                      if (isRadio) {
                                        if (!isSelected) {
                                          newSelected = [gift.id];
                                        } else return;
                                      } else {
                                        if (isSelected) {
                                          newSelected = selectedGiftIds.filter(id => id !== gift.id);
                                        } else {
                                          newSelected = [...selectedGiftIds, gift.id];
                                        }
                                      }
                                      setSelectedGiftIds(newSelected);
                                      onChangeGiftSelection?.(gift.triggerProductId || item.id, newSelected);
                                    }}
                                  >
                                    {isSelected && (
                                      isRadio ? (
                                        <div className="w-2 h-2 rounded-full bg-white" />
                                      ) : (
                                        <Check className="h-3.5 w-3.5 stroke-[3px]" />
                                      )
                                    )}
                                  </div>
                                )}
                                
                                <div className={`w-[48px] h-[48px] rounded-[8px] border border-[#E5E5E5] overflow-hidden flex-shrink-0 bg-white ${isCheckoutPage ? 'ml-[30px]' : ''}`}>
                                    <Image
                                        src={gift.image}  
                                        alt={gift.name || "gift"}
                                        width={48}
                                        height={48}
                                    />
                                </div>
                                <div className="flex flex-col gap-1 flex-1 min-w-0 pr-16 md:pr-0">
                                    <span className="w-fit px-2 py-0.5 text-xs font-medium text-[#EB5E25] bg-[#FFF0E9] rounded">
                                        Quà tặng
                                    </span>
                                    <h3 className="text-sm leading-5 font-medium text-[#0A0A0A]">{gift?.name || "--"}</h3>
                                    <div className="md:hidden flex items-center justify-between mt-1">
                                        <span className="text-[#EB5E25] text-base font-bold">0đ</span>
                                        <span className="text-sm text-[#737373]">x{gift.quantity}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className='hidden md:grid grid-cols-[120px_84px_32px] gap-4 md:gap-6 items-center'>
                                <div className="flex justify-center text-sm leading-5 text-[#404040]">
                                    {gift.quantity}
                                </div>
                                <div className="flex items-center justify-end text-[#EB5E25] text-base font-bold">
                                    {formatPrice(0)}
                                </div>
                                <div></div>
                            </div>
                        </div>
                      );
                    });

                    return (
                      <>
                        {giftElements.length > 0 && giftElements[0]}
                        <AnimatePresence initial={false}>
                          {isGiftsExpanded && giftElements.length > 1 && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="flex flex-col gap-4 overflow-hidden"
                            >
                              {giftElements.slice(1)}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    );
                  })()}
                </div>

                {combinedGifts.length > 1 && (
                  <div className="flex justify-center pt-2">
                    <button
                      type="button"
                      onClick={() => setIsGiftsExpanded(!isGiftsExpanded)}
                      className="flex items-center gap-1 text-sm font-medium text-[#EB5E25] hover:underline cursor-pointer"
                    >
                      {isGiftsExpanded ? (
                        <>Thu gọn <ChevronUp className="w-4 h-4" /></>
                      ) : (
                        <>Xem thêm ({combinedGifts.length - 1} quà tặng) <ChevronDown className="w-4 h-4" /></>
                      )}
                    </button>
                  </div>
                )}
            </div>
        )}
        </div>
    )
}

export default ProductItem