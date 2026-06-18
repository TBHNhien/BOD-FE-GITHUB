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
        <div className="mx-auto md:py-[80px] py-[32px]  flex flex-col gap-3 justify-center md:min-h-[200px]" style={{
            backgroundImage: `url(${appImages.backGround5.src})`
        }}>
            <div className='container-page'>
                <h3 className="text-center md:text-4xl text-[30px] font-bold leading-9 md:leading-10 text-[#15803D] ">
                    Tại sao chọn <span className='text-[#EB5E25]'>Pinky Egg</span>
                </h3>
                <p className='text-base text-center font-normal text-[#737373] md:mt-4 mt-2'>Không chỉ là sản phẩm, Pinky Egg mang đến trải nghiệm tiện lợi, an toàn và tiết kiệm cho bạn.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 gap-4 w-full md:mt-8 mt-6">
                    <div className="w-full max-w-[410px] md:max-w-full mx-auto border border-[#0CA74D] rounded-[16px] bg-[#F0FDF4] flex flex-row justify-between p-6 gap-2">
                        <Image src={appImages.iconShield} alt="icon-shield" className='md:w-[100px] md:h-[100px] w-[80px] h-[80px]'/>
                        <div className='flex flex-col gap-1 items-start justify-center min-w-0'>
                            <h4 className="text-[#15803D] font-bold md:text-xl text-lg leading-7 ">
                                100% Tự nhiên
                            </h4>
                            <p className=" text-[#15803D] text-start font-normal text-sm leading-5 ">
                                Không hormone, không kháng sinh <br />Nguồn gốc minh bạch
                            </p>
                        </div>
                    </div>

                    <div className="w-full max-w-[410px] md:max-w-full mx-auto border border-[#3B82F6] rounded-[16px] bg-[#EFF6FF] flex flex-row justify-between p-6 gap-2">
                        <Image src={appImages.iconGift} alt="icon-gift" className='md:w-[100px] md:h-[100px] w-[80px] h-[80px]' />
                        <div className='flex flex-col gap-1 items-start justify-center min-w-0'>
                            <h4 className="text-[#2563EB] font-bold md:text-xl text-lg leading-7 ">
                                Ưu Đãi Mỗi Ngày
                            </h4>
                            <p className=" text-[#1D4ED8] text-start text-sm leading-5">
                                Voucher liên tục <br />Mua càng nhiều, tiết kiệm càng lớn
                            </p>
                        </div>
                    </div>

                    <div className="w-full max-w-[410px] mx-auto md:col-span-2 md:justify-self-center md:max-w-[calc(50%-8px)] lg:col-span-1 lg:justify-self-auto lg:max-w-full 
                                    border border-[#DB2777] rounded-[16px] bg-[#FDF2F8] flex flex-row-reverse justify-between p-6 gap-2">
                        <div className='flex flex-col gap-1 items-start justify-center min-w-0'>
                            <h4 className="text-[#EC4899] font-bold md:text-xl text-lg leading-7 ">
                                Giao Nhanh Trong Ngày
                            </h4>
                            <p className="text-[#DB2777] text-start text-sm leading-5 ">
                            Nhận hàng chỉ sau vài giờ<br />Luôn tươi mới khi đến tay bạn
                            </p>
                        </div>
                        <Image src={appImages.iconClock} alt="icon-truck" className='md:w-[100px] md:h-[100px] w-[80px] h-[80px]' />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WhyChoosePinky;