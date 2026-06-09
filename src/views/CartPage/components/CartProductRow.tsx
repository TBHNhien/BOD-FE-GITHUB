'use client';
import QuantitySelector from '@/components/quantityComponent/QuantityComponent'
import { appImages } from '@/constants/appInfo'
import { CartProduct } from '@/interface/cart'
import { formatPrice, getImageUrl } from '@/lib/helper'
import Image from 'next/image'

interface Pricing {
    quantity: number
    basePrice: number
    unitFinalPrice: number
    hasDiscount: boolean
    discountPercent: number
    lineTotal: number
    stockQuantity: number
    isOutOfStock: boolean
}

interface Props {
    item: CartProduct
    pricing: Pricing
    imageSize?: number
    showQuantity: boolean
    showDelete: boolean
    isCheckoutPage: boolean
    onQuantityChange: (quantity: number) => void
    onDelete?: (id: number) => void
}

export default function CartProductRow(props: Props) {
    const {
        item,
        pricing,
        imageSize = 80,
        showQuantity,
        showDelete,
        isCheckoutPage,
        onQuantityChange,
        onDelete,
    } = props;
    const {
        quantity,
        basePrice,
        unitFinalPrice,
        hasDiscount,
        discountPercent,
        lineTotal,
        stockQuantity,
        isOutOfStock,
    } = pricing

    return (
        <div className="grid items-start gap-6 md:grid-cols-[1fr_284px]">
            <div className="flex gap-4">
                <div
                    className="relative shrink-0 overflow-hidden rounded-[8px] border"
                    style={{ width: imageSize, height: imageSize }}
                >
                    <Image
                        src={getImageUrl(item.imageUrl)}
                        alt={item.name || 'product'}
                        width={imageSize}
                        height={imageSize}
                        className="h-full w-full object-contain"
                    />

                    {isOutOfStock && (
                        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center bg-[#0A0A0A]/70 py-[3px]">
                            <span className="text-xs leading-4 text-white">Hết hàng</span>
                        </div>
                    )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                    <h3
                        className={`line-clamp-2 text-sm ${
                            isOutOfStock ? 'text-[#737373]' : 'text-black'
                        }`}
                    >
                        {item.name}
                    </h3>

                    <div className="mt-1 flex w-full items-center justify-between">
                        <span
                            className={`text-base font-bold ${
                                isOutOfStock ? 'text-[#737373]' : 'text-[#EB5E25]'
                            }`}
                        >
                            {formatPrice(unitFinalPrice)}
                        </span>

                        {isCheckoutPage && (
                            <span className="text-sm text-[#737373] md:hidden">
                                x{quantity}
                            </span>
                        )}
                    </div>

                    {hasDiscount && (
                        <div className="mb-2 flex items-center gap-2 md:mb-0">
                            <span className="text-xs font-semibold text-[#737373] line-through">
                                {formatPrice(basePrice)}
                            </span>

                            <span className="flex h-[28px] w-[56px] items-center justify-center rounded-[8px] bg-[#FEE2E2] text-sm font-medium text-[#DC2626]">
                                -{discountPercent}%
                            </span>
                        </div>
                    )}

                    {!isCheckoutPage && (
                        <div className="mt-2 flex justify-between gap-4 md:hidden">
                            <div className="w-[96px]">
                                {showQuantity ? (
                                    <QuantitySelector
                                        min={1}
                                        max={Math.max(stockQuantity, 1)}
                                        value={quantity}
                                        onChange={onQuantityChange}
                                        commitMode="blur"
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
                                className="flex h-8 w-8 items-center justify-center"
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

            <div className="hidden grid-cols-[120px_84px_32px] gap-4 md:grid md:gap-6">
                <div className="flex justify-center">
                    {showQuantity ? (
                        <QuantitySelector
                            min={1}
                            max={Math.max(stockQuantity, 1)}
                            value={quantity}
                            onChange={onQuantityChange}
                            commitMode="blur"
                            onDecreaseAtMin={() => onDelete?.(item.id)}
                            disableDecreaseAtMin={false}
                            disabled={isOutOfStock}
                        />
                    ) : (
                        <p>{quantity}</p>
                    )}
                </div>

                <div
                    className={`flex items-center justify-end font-semibold ${
                        isOutOfStock ? 'text-[#737373]' : 'text-[#EB5E25]'
                    }`}
                >
                    {formatPrice(lineTotal)}
                </div>

                {showDelete ? (
                    <button
                        type="button"
                        className="flex items-center justify-center"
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
                ) : null}
            </div>
        </div>
    )
}