'use client';

import { RecurringOrderItem } from '@/views/Account/components/RecurringOrder/type';
import { calculateDiscountPercent, formatPrice } from '@/lib/helper';
import React from 'react';
import { Item } from '@/interface/order';

interface Props {
  items: Item[];
}

const ProductOrder = ({ items }: Props) => {
    return (
        <div className="w-full flex flex-col gap-5 p-4">
            {items.map((item: Item, index: number) => {
                const originalPrice = Number(item.price || 0);
                const discountAmount = Number(item.discount || 0);
                const quantity = Number(item.quantity || 0);

                const finalUnitPrice = Math.max(originalPrice - discountAmount, 0);
                const originalLineTotal = originalPrice * quantity;
                const lineTotal = finalUnitPrice * quantity;

                const discountPercent = discountAmount > 0 ? calculateDiscountPercent(originalPrice, discountAmount) : 0;

                return (
                    <div
                        key={`${item.productId}-${index}`}
                        className="w-full flex gap-4 min-h-[80px]"
                    >
                        <div className="w-[60px] h-[60px] md:w-20 md:h-20 shrink-0">
                            <img
                                src={`${process.env.NEXT_PUBLIC_FILE_URL}/${item.imageUrl}`}
                                alt={item.name}
                                className="object-contain w-full h-full rounded-[8px]"
                            />
                        </div>

                        <div className="flex flex-1 flex-col gap-1">
                            <h3 className="text-base text-black">
                                {item.name}
                            </h3>
                            <div className='flex-1 flex gap-2 justify-between'>
                                <span className="text-sm font-normal text-[#737373]">
                                    x{quantity}
                                </span>
                                <div className="flex gap-1 items-center h-fit">
                                    {discountAmount > 0 && (
                                        <span className="text-[#737373] line-through text-xs md:text-sm">
                                            {formatPrice(originalPrice)}
                                        </span>
                                    )}

                                    <span className="text-sm md:text-base font-bold text-[#EB5E25] whitespace-nowrap">
                                        {formatPrice(finalUnitPrice)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
            {/* <div className="w-full h-[1px] bg-[#E5E5E5]" /> */}
        </div>
    );
};

export default ProductOrder;