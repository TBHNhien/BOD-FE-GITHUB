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
        <div className="mx-auto mb-6 p-3 md:p-4 flex max-w-[852px] flex-col gap-3 justify-center rounded-[8px] bg-gradient-to-r from-[#EB5E25] to-[#FDB78C] md:min-h-[200px]">
            <h3 className="text-center font-nunito text-sm font-bold leading-5 text-white md:text-base md:leading-6">
                Tại sao chọn Pinky Egg?
            </h3>

            <div className="grid grid-cols-2 lg:grid-cols-4 lg:gap-4 gap-2">
                <div className="min-w-0 lg:w-[199px] rounded-[8px] bg-white flex flex-col p-3 gap-1">
                    <Image src={appImages.iconShield} alt="icon-shield" className='w-[24px] h-[24px]'/>
                    <h4 className="text-[#0A0A0A] font-nunito font-bold md:text-base text-sm">
                        100% Tự nhiên
                    </h4>
                    <p className=" text-[#737373] text-xs md:text-sm leading-5">
                        Không hormone, kháng sinh
                    </p>
                </div>

                <div className="min-w-0 lg:w-[199px] rounded-[8px] bg-white flex flex-col p-3 gap-1">
                    <Image src={appImages.iconClock} alt="icon-clock" className='w-[24px] h-[24px]' />
                    <h4 className="text-[#0A0A0A] font-nunito font-bold md:text-base text-sm">
                        Giao nhanh
                    </h4>
                    <p className=" text-[#737373] text-xs md:text-sm leading-5">
                        Trong nội thành HCM
                    </p>
                </div>

                <div className="min-w-0 lg:w-[199px] rounded-[8px] bg-white flex flex-col p-3 gap-1">
                    <Image src={appImages.iconGift} alt="icon-gift" className='w-[24px] h-[24px]' />
                    <h4 className="text-[#0A0A0A] font-nunito font-bold md:text-base text-sm">
                        Ưu đãi thường xuyên
                    </h4>
                    <p className=" text-[#737373] text-xs md:text-sm leading-5">
                        Voucher giảm giá
                    </p>
                </div>

                <div className="min-w-0 lg:w-[199px] rounded-[8px] bg-white flex flex-col p-3 gap-1">
                    <Image src={appImages.iconTruck} alt="icon-truck" className='w-[24px] h-[24px]' />
                    <h4 className="text-[#0A0A0A] font-nunito font-bold md:text-base text-sm">
                        Freeship
                    </h4>
                    <p className="text-[#737373] text-xs md:text-sm leading-5">
                        Đơn từ 200.000đ
                    </p>
                </div>
            </div>
        </div>
    );
};

export default WhyChoosePinky;