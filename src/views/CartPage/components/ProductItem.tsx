'use client'

import QuantitySelector from '@/components/quantityComponent/QuantityComponent'
import { appImages } from '@/constants/appInfo'
import { CartProduct } from '@/interface/cart'
import { formatPrice } from '@/lib/helper'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface Props{
    item: CartProduct,
    onQuantityChange: (id: number, quantity: number) => void
    onDelete?: (id: number) => void;
    showQuantity?: boolean;
    showDelete?: boolean
    isCheckoutPage?: boolean;
}

const ProductItem = (props: Props) => {
    const { 
        item, 
        showDelete = true, 
        showQuantity = true, 
        isCheckoutPage = false,
        onQuantityChange, 
        onDelete 
    } = props;
    const [localQuantity, setLocalQuantity] = useState(item.quantity)
    useEffect(() => {
        setLocalQuantity(item.quantity)
    }, [item.quantity])
    const handleChange = (value: number) => {
        setLocalQuantity(value)
        onQuantityChange(item.id, value)
    }
    const originalPrice = Number(item.price || 0);
    const discountAmount = Number(item.discount || 0);
    const finalPrice = Number(item.promotion?.discountedPrice || originalPrice - discountAmount || 0);
    return (
        <div className={`grid ${showQuantity ? 'md:grid-cols-[1fr_130px_80px_65px]' : 'md:grid-cols-[1fr_130px_105px_65px]'} items-start gap-4 py-4 `}>
            <div className="flex gap-4">
                <div className="w-[80px] h-[80px] rounded-[8px] border overflow-hidden flex-shrink-0">
                    <img
                        src={`${process.env.NEXT_PUBLIC_FILE_URL}/${item.imageUrl}`}
                        alt="product"
                        width={80}
                        height={80}
                        className="object-contain w-full h-full"
                    />
                </div>
                {isCheckoutPage ? (
                    <div className="flex justify-between flex-1">
                        <div className="flex justify-between flex-1 min-w-0">
                            <div className="flex flex-col flex-1 min-w-0">
                                <h3 className="text-sm text-black line-clamp-2">
                                    {item.name}
                                </h3>

                                <div className="w-full flex items-center justify-between">
                                    <span className="text-[#EB5E25] text-base font-semibold">
                                        {formatPrice(finalPrice)}
                                    </span>

                                    <span className="text-sm text-[#737373] md:hidden">
                                        x{localQuantity}
                                    </span>
                                </div>

                                {discountAmount > 0 && (
                                    <div className="flex items-center gap-2 mb-2 md:mb-0">
                                        <span className="text-[#737373] line-through text-xs font-semibold">
                                            {formatPrice(originalPrice)}
                                        </span>
                                        <span className="w-[56px] h-[28px] text-sm font-medium text-[#DC2626] rounded-[8px] bg-[#FEE2E2] flex items-center justify-center">
                                            -{Math.round(((originalPrice - finalPrice) / originalPrice) * 100)}%
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col">
                        <h3 className="text-sm text-black line-clamp-2">
                            {item.name}
                        </h3>
                        <span className="text-[#EB5E25] text-base font-semibold">
                            {formatPrice(finalPrice)}
                        </span>
                        {discountAmount > 0 && (
                            <div className='flex items-center gap-2 mb-2 md:mb-0'>
                                <span className="text-[#737373] line-through text-xs font-semibold">
                                    {formatPrice(originalPrice)}
                                </span>
                                <span className='w-[56px] h-[28px] text-sm font-medium text-[#DC2626] rounded-[8px] bg-[#FEE2E2] flex items-center justify-center'>
                                    -{Math.round(((originalPrice - finalPrice) / originalPrice) * 100)}%
                                </span>
                            </div>
                        )}
                        <div className='md:hidden flex gap-8'>
                            {showQuantity ? (
                                <QuantitySelector
                                    min={1}
                                    max={99}
                                    value={localQuantity}
                                    onChange={handleChange}
                                />
                            ) : <p>{localQuantity}</p>}
                            {showDelete && (
                                <button className="flex items-center justify-center" onClick={() => onDelete(item.id)}>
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
                )}
            </div>
            <div className="hidden md:flex justify-center">
                {showQuantity ? (
                    <QuantitySelector
                        min={1}
                        max={99}
                        value={localQuantity}
                        onChange={handleChange}
                        onDecreaseAtMin={() => onDelete(item.id)}
                    />
                ) : <p>{localQuantity}</p>}
            </div>

            <div className="hidden md:block text-right text-[#EB5E25] font-semibold">
                {formatPrice(finalPrice)}
            </div>

            {showDelete && (
                <button className="hidden md:flex items-center justify-center" onClick={() => onDelete(item.id)}>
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
    )
}

export default ProductItem