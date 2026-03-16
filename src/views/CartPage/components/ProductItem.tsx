'use client'

import QuantitySelector from '@/components/quantityComponent/QuantityComponent'
import { appImages } from '@/constants/appInfo'
import { calculateDiscountPercent, formatPrice } from '@/lib/helper'
import Image from 'next/image'
import React, { useState } from 'react'

interface Props{
    item: any,
    onQuantityChange: (id: number, quantity: number) => void
    onDelete: (id: number) => void;
}

const ProductItem = (props: Props) => {
    const { item, onQuantityChange, onDelete } = props;

    const handleChange = (value: number) => {
        onQuantityChange(item.id, value)
    }
    return (
        <div className="grid grid-cols-[1fr_130px_80px_65px] items-start gap-4 py-4 ">
            <div className="flex gap-4">
                <div className="w-[80px] h-[80px] rounded-[8px] border overflow-hidden flex-shrink-0">
                    <Image
                        src={appImages.egg1}
                        alt="product"
                        width={80}
                        height={80}
                        className="object-cover w-full h-full"
                    />
                </div>
                <div className="flex flex-col">
                    <p className="text-sm text-black line-clamp-2">
                        Trứng Gà Pinky Egg - Hộp 6 Quả dài ơi là dài dài  ơi là dài dài thiệt là dài i là dài dài thiệt là dài dài dài thiệt là dài dài dài dài thiệt là dài dài 
                    </p>
                    <span className="text-[#EB5E25] text-base font-semibold">
                        {formatPrice(item.unitPrice)}
                    </span>
                    {item.originalPrice !== 0 && (
                        <div className='flex items-center gap-2'>
                            <span className="text-[#737373] line-through text-xs font-semibold">
                                {formatPrice(100000)}
                            </span>
                            <span className='w-[56px] h-[28px] text-sm font-medium text-[#DC2626] rounded-[8px] bg-[#FEE2E2] flex items-center justify-center'>
                                -{calculateDiscountPercent(item.originalPrice, item.unitPrice)}%
                            </span>
                        </div>
                    )}
                </div>
            </div>
            <div className="flex justify-center">
                <QuantitySelector
                    min={1}
                    max={99}
                    value={item.quantity}
                    onChange={handleChange}
                />
            </div>

            <div className="text-right text-[#EB5E25] font-semibold">
                {formatPrice(item.unitPrice * item.quantity)}
            </div>

            <button className="flex items-center justify-center" onClick={() => onDelete(item.id)}>
                <Image
                    src={appImages.iconTrashCart}
                    alt="delete"
                    width={16}
                    height={16}
                    className="cursor-pointer"
                />
            </button>
        </div>
    )
}

export default ProductItem