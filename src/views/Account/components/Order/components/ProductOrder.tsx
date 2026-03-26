'use client';
import { Item } from '@/interface/order';
import { calculateDiscountPercent, formatPrice } from '@/lib/helper';
import React from 'react'

interface Props {
    items: Item[]
}

const ProductOrder = (props: Props) => {
    const { items } = props;
    return (
        <div className='w-full flex flex-col gap-5 p-4'>
            {items.map((item: Item) => (
                <div className='w-full flex gap-4 h-[80px]'>
                    <div className='w-20 h-20'>
                        <img
                            src={`${process.env.NEXT_PUBLIC_FILE_URL}/${item.imageUrl}`}
                            alt="product"
                            className="object-contain w-full h-full rounded-[8px]"
                        />
                    </div>
                    <div className='flex-1 flex gap-1 justify-between'>
                        <div className='flex flex-col gap-1 items-start'>
                            <h3 className="text-sm text-black">
                                {item.name}
                            </h3>
                            <span className='text-base font-normal text-[#737373]'>{item.price} x {item.quantity}</span>
                            {item.discount > 0 && (
                                <div className='flex items-center gap-2 mb-2 md:mb-0'>
                                    <span className="text-[#737373] line-through text-xs font-semibold">
                                        {formatPrice(item.price + item.discount)}
                                    </span>
                                    <span className='w-[56px] h-[28px] text-sm font-medium text-[#DC2626] rounded-[8px] bg-[#FEE2E2] flex items-center justify-center'>
                                        -{calculateDiscountPercent(item.price + item.discount, item.price)}%
                                    </span>
                                </div>
                            )}
                        </div>
                        <span className={`text-base font-bold text-[#EB5E25] ${item.discount > 0 ? 'flex items-center' : 'mt-3'}`}>{formatPrice(item.price)}</span>
                    </div>
                </div>
            ))}
            <div className='w-full h-[1px] bg-[#E5E5E5]'/>
        </div>
    )
}

export default ProductOrder