'use client';

import { Item } from '@/interface/order';
import { calculateDiscountPercent, formatPrice } from '@/lib/helper';
import React from 'react';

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

                const finalPrice =
                    discountAmount > 0
                        ? originalPrice - discountAmount
                        : originalPrice;

                const lineTotal =
                    Number(item.total || 0) > 0
                        ? Number(item.total)
                        : finalPrice * quantity;

                const discountPercent = calculateDiscountPercent(
                    originalPrice,
                    discountAmount
                );

                return (
                    <div
                        key={`${item.productId}-${index}`}
                        className="w-full flex gap-4 min-h-[80px]"
                    >
                        <div className="w-20 h-20 shrink-0">
                            <img
                                src={`${process.env.NEXT_PUBLIC_FILE_URL}/${item.imageUrl}`}
                                alt={item.name}
                                className="object-contain w-full h-full rounded-[8px]"
                            />
                        </div>

                        <div className="flex-1 flex gap-3 justify-between">
                            <div className="flex flex-col gap-1 items-start">
                                <h3 className="text-sm text-black">
                                    {item.name}
                                </h3>

                                <span className="text-base font-normal text-[#737373]">
                                    {formatPrice(finalPrice)} x {quantity}
                                </span>

                                {discountAmount > 0 && (
                                    <div className="flex items-center gap-2">
                                        <span className="text-[#737373] line-through text-xs font-semibold">
                                            {formatPrice(originalPrice)}
                                        </span>

                                        <span className="w-[56px] h-[28px] text-sm font-medium text-[#DC2626] rounded-[8px] bg-[#FEE2E2] flex items-center justify-center">
                                            -{discountPercent}%
                                        </span>
                                    </div>
                                )}
                            </div>

                            <span className="text-base font-bold text-[#EB5E25] whitespace-nowrap self-start">
                                {formatPrice(lineTotal)}
                            </span>
                        </div>
                    </div>
                );
            })}
            <div className="w-full h-[1px] bg-[#E5E5E5]" />
        </div>
    );
};

export default ProductOrder;