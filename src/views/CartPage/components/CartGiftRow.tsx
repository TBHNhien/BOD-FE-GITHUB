'use client'
import { BonusItems, GiftProduct } from '@/interface/cart'
import { formatPrice, getImageUrl } from '@/lib/helper'
import Image from 'next/image'
import { getCartGiftSelectionId } from '../cartItem.helper'

type CartGift = GiftProduct | BonusItems

interface Props {
    gift: CartGift
    itemImageUrl?: string
    selectedGiftIds: number[]
    isOutOfStock: boolean
    isCheckoutPage: boolean
    onToggleGift: (gift: CartGift) => void
}

export default function CartGiftRow(props: Props) {
    const {
        gift,
        itemImageUrl,
        selectedGiftIds,
        isOutOfStock,
        isCheckoutPage,
        onToggleGift,
    } = props;
    const isSelected = selectedGiftIds.includes(getCartGiftSelectionId(gift))
    const isRadio = gift.selectAll === false
    const isDisabled = gift.isValid === false || isOutOfStock

    return (
        <div
            className={`grid items-start gap-6 md:grid-cols-[1fr_284px] md:items-center ${
                isDisabled ? 'select-none opacity-40' : ''
            }`}
        >
            <div className="flex items-start gap-4 md:items-center">
                {!isCheckoutPage && (
                    <div
                        onClick={() => !isDisabled && onToggleGift(gift)}
                        className={`mt-0.5 flex shrink-0 items-center justify-center md:mt-0 ${isDisabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                        <input
                            type={isRadio ? 'radio' : 'checkbox'}
                            checked={isSelected}
                            readOnly
                            disabled={isDisabled}
                            className="pointer-events-none h-4 w-4 shrink-0 accent-[#EB5E25] disabled:accent-[#D4D4D4]"
                        />
                    </div>
                )}
                <div
                    className={`h-[48px] w-[48px] shrink-0 overflow-hidden rounded-[8px] border border-[#E5E5E5] bg-white ${
                        isCheckoutPage ? 'ml-[30px]' : ''
                    }`}
                >
                    <Image
                        src={gift.image || getImageUrl(itemImageUrl)}
                        alt={gift.name || 'gift'}
                        width={48}
                        height={48}
                        className="h-full w-full object-contain"
                    />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-1 md:pr-0">
                    <span className="w-fit rounded bg-[#FFF0E9] px-2 py-0.5 text-xs font-medium text-[#EB5E25]">
                        Quà tặng
                    </span>

                    <h3 className="text-sm font-medium leading-2 line-clamp-2 text-[#0A0A0A]">
                        {gift.name || '--'}
                    </h3>

                    <div className="mt-1 flex items-center justify-between md:hidden">
                        <span className="text-base font-bold text-[#EB5E25]">0đ</span>
                        <span className="text-sm text-[#737373]">x{gift.quantity || 1}</span>
                    </div>
                </div>
            </div>

            <div className="hidden grid-cols-[120px_84px_32px] items-center gap-4 md:grid md:gap-6">
                <div className="flex justify-center text-sm leading-5 text-[#404040]">
                    {gift.quantity || 1}
                </div>
                <div className="flex items-center justify-end text-base font-bold text-[#EB5E25]">
                    {formatPrice(0)}
                </div>
            </div>
        </div>
    )
}
