'use client';

import React from 'react';
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';

const whyChooseItems = [
  {
    icon: appImages.iconShield,
    alt: 'icon-shield',
    title: '100% Tự nhiên',
    desc: 'Không hormone, kháng sinh',
  },
  {
    icon: appImages.iconClock,
    alt: 'icon-clock',
    title: 'Giao nhanh',
    desc: 'Trong nội thành HCM',
  },
  {
    icon: appImages.iconGift,
    alt: 'icon-gift',
    title: 'Ưu đãi thường xuyên',
    desc: 'Voucher giảm giá',
  },
  {
    icon: appImages.iconTruck,
    alt: 'icon-truck',
    title: 'Freeship',
    desc: 'Đơn từ 200.000đ',
  },
];

const WhyChoosePinky = () => {
    return (
        <div className="mx-auto mb-6 p-3 md:p-4 flex max-w-[852px] flex-col justify-center rounded-[8px] bg-gradient-to-r from-[#EB5E25] to-[#FDB78C] md:min-h-[200px]">
            <h3 className="text-center font-nunito text-sm font-bold leading-5 text-white md:text-base md:leading-6">
                Tại sao chọn Pinky Egg?
            </h3>

            <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-4">
                {whyChooseItems.map((item) => (
                    <div
                        key={item.alt}
                        className="flex min-w-0 flex-col gap-1 rounded-[8px] bg-white p-3"
                    >
                        <Image
                            src={item.icon}
                            alt={item.alt}
                            width={24}
                            height={24}
                            className="h-6 w-6 shrink-0"
                        />
                        <h4 className="text-base font-bold text-[#0A0A0A] font-nunito leading-6">
                            {item.title}
                        </h4>
                        <p className="text-xs leading-5 text-[#737373] md:text-sm">
                            {item.desc}
                        </p>
                    </div>
                ))}
            </div>        
        </div>
    );
};

export default WhyChoosePinky;