'use client';

import { RecurringOrderItem } from '@/views/Account/components/RecurringOrder/type';
import { calculateDiscountPercent, formatPrice } from '@/lib/helper';
import React from 'react';
import { Item } from '@/interface/order';
import Image from 'next/image';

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
                        className="flex flex-col gap-3"
                    >
                        <div className="w-full flex gap-4 min-h-[80px]">
                            <div className="w-[60px] h-[60px] md:w-20 md:h-20 shrink-0 border border-[#E5E5E5] rounded-[8px] overflow-hidden">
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


                        {item.gifts && item.gifts.length > 0 && item.gifts.map((gift) => (
                            <div key={gift.giftId} className="w-full flex gap-4 mt-1">
                                <div className="w-[48px] h-[48px] ml-[30px] rounded-[8px] border border-[#E5E5E5] overflow-hidden flex-shrink-0 bg-white">
                                    <Image
                                        src={gift.image}
                                        alt="gift"
                                        width={48}
                                        height={48}
                                        className="object-contain w-full h-full rounded-[8px]"
                                    />
                                </div>
                                <div className="flex flex-1 flex-col gap-1">
                                    <span className="w-fit px-2 py-1 text-sm leading-4 font-medium text-[#EB5E25] bg-[#FFF8F5] rounded-lg">
                                        Quà tặng
                                    </span>
                                    <div className='w-full flex gap-2 justify-between items-start'>
                                        <h3 className="text-sm leading-5">
                                            {gift.name}
                                        </h3>
                                    </div>
                                    <div className="flex-1 flex gap-2 justify-between items-end">
                                        <span className="text-sm font-normal text-[#737373]">x{gift.quantity}</span>
                                        <div className="flex gap-1 items-center h-fit">
                                            <span className="text-sm md:text-base font-bold text-[#EB5E25] whitespace-nowrap">
                                                {formatPrice(0)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {item.bonusItems && item.bonusItems.length > 0 && item.bonusItems.map((bonus) => (
                            <div key={bonus.productId} className="w-full flex gap-4 mt-1">
                                <div className="w-[48px] h-[48px] ml-[30px] rounded-[8px] border border-[#E5E5E5] overflow-hidden flex-shrink-0 bg-white">
                                    <Image
                                        src={bonus.image}
                                        alt="bonus"
                                        width={48}
                                        height={48}
                                        className="object-contain w-full h-full rounded-[8px]"
                                    />
                                </div>
                                <div className="flex flex-1 flex-col gap-1">
                                    <span className="w-fit px-2 py-1 text-sm leading-4 font-medium text-[#EB5E25] bg-[#FFF8F5] rounded-lg">
                                        Quà tặng
                                    </span>
                                    <div className='w-full flex gap-2 justify-between items-start'>
                                        <h3 className="text-sm leading-5">
                                            {bonus.name}
                                        </h3>
                                    </div>
                                    <div className="flex-1 flex gap-2 justify-between items-end">
                                        <span className="text-sm font-normal text-[#737373]">x{bonus.quantity}</span>
                                        <div className="flex gap-1 items-center h-fit">
                                            <span className="text-sm md:text-base font-bold text-[#EB5E25] whitespace-nowrap">
                                                {formatPrice(0)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                );
            })}
            {/* <div className="w-full h-[1px] bg-[#E5E5E5]" /> */}
        </div>
    );
};

export default ProductOrder;