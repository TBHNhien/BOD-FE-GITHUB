'use client';
import { BonusItems, GiftProduct } from '@/interface/cart';
import { getCartGiftSelectionId } from '../cartItem.helper';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import CartGiftRow from './CartGiftRow';

type CartGift = GiftProduct | BonusItems

const getGiftKey = (gift: CartGift) => String(gift.id || gift.productId || '')

interface Props {
    gifts: CartGift[]
    itemImageUrl?: string
    selectedGiftIds: number[]
    isOutOfStock: boolean
    isCheckoutPage: boolean
    onToggleGift: (gift: CartGift) => void
}

export default function CartGiftList(props: Props) {
    const {
    gifts,
        itemImageUrl,
        selectedGiftIds,
        isOutOfStock,
        isCheckoutPage,
        onToggleGift,
    } = props;
    const [showMore, setShowMore] = useState(false)
    const [giftOrder, setGiftOrder] = useState<string[]>([])

    useEffect(() => {
        const nextGiftKeys = gifts.map(getGiftKey)

        setGiftOrder((prev) => {
            if (!prev.length) {
                return [...gifts]
                    .sort((a, b) => {
                        const aSelected = selectedGiftIds.includes(getCartGiftSelectionId(a))
                        const bSelected = selectedGiftIds.includes(getCartGiftSelectionId(b))

                        if (aSelected === bSelected) {
                            return 0
                        }

                        return aSelected ? -1 : 1
                    })
                    .map(getGiftKey)
            }

            const filteredPrev = prev.filter((key) => nextGiftKeys.includes(key))
            const newKeys = nextGiftKeys.filter((key) => !filteredPrev.includes(key))

            return [...filteredPrev, ...newKeys]
        })
    }, [gifts, selectedGiftIds])

    const sortedGifts = useMemo(() => {
        const giftMap = new Map(gifts.map((gift) => [getGiftKey(gift), gift]))
        const orderedGifts = giftOrder
            .map((key) => giftMap.get(key))
            .filter(Boolean) as CartGift[]

        if (orderedGifts.length === gifts.length) {
            return orderedGifts
        }

        return gifts
    }, [giftOrder, gifts])

    const primaryGift = sortedGifts[0]
    const extraGifts = sortedGifts.slice(1)
    const hasMultipleGifts = sortedGifts.length > 1

    if (!primaryGift) return null

    return (
        <div className="rounded-xl border border-[#EB5E25]/10 bg-[#FFFDFC]/40 p-3 shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
            <div className="flex flex-col gap-3">
                <CartGiftRow
                    gift={primaryGift}
                    itemImageUrl={itemImageUrl}
                    selectedGiftIds={selectedGiftIds}
                    isOutOfStock={isOutOfStock}
                    isCheckoutPage={isCheckoutPage}
                    onToggleGift={onToggleGift}
                />

                <AnimatePresence initial={false}>
                    {hasMultipleGifts && showMore && (
                        <motion.div
                            initial={{ height: 0, opacity: 0, y: -6 }}
                            animate={{ height: 'auto', opacity: 1, y: 0 }}
                            exit={{ height: 0, opacity: 0, y: -6 }}
                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                            className="overflow-hidden"
                        >
                            <div className="flex flex-col gap-3">
                                {extraGifts.map((gift) => (
                                    <CartGiftRow
                                        key={gift.id || gift.productId}
                                        gift={gift}
                                        itemImageUrl={itemImageUrl}
                                        selectedGiftIds={selectedGiftIds}
                                        isOutOfStock={isOutOfStock}
                                        isCheckoutPage={isCheckoutPage}
                                        onToggleGift={onToggleGift}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {hasMultipleGifts && (
                    <button
                        type="button"
                        onClick={() => setShowMore((prev) => !prev)}
                        className="flex items-center justify-center gap-1.5 pt-1 text-xs font-semibold text-[#EB5E25]"
                    >
                        <span>
                            {showMore ? 'Thu gọn quà tặng' : `Xem thêm quà tặng (${extraGifts.length})`}
                        </span>

                        {showMore ? (
                            <ChevronUp className="h-3.5 w-3.5 stroke-[2.5px]" />
                        ) : (
                            <ChevronDown className="h-3.5 w-3.5 stroke-[2.5px]" />
                        )}
                    </button>
                )}
            </div>
        </div>
    )
}
