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
        <div className="mx-auto py-8 px-4 md:p-20 flex flex-col gap-3 justify-center md:min-h-[200px]" style={{
            backgroundImage: `url(${appImages.backGround5.src})`
        }}>
            <h3 className="text-center font-nunito text-3xl font-bold leading-8 text-[#15803D] md:text-4xl md:leading-10">
                Tại sao chọn <span className='text-[#EB5E25]'>Pinky Egg</span>
            </h3>
            <p className='text-base text-center font-normal text-[#737373]'>Không chỉ là sản phẩm, Pinky Egg mang đến trải nghiệm tiện lợi, an toàn và tiết kiệm cho bạn.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:gap-6 gap-4 self-center">
                <div className="max-w-[388px] border border-[#0CA74D] rounded-[16px] bg-[#F0FDF4] flex flex-row justify-between p-6 gap-2">
                    <Image src={appImages.iconShield} alt="icon-shield" className='w-[100px] h-[100px]'/>
                    <div className='flex flex-col gap-2 items-end justify-center min-w-0'>
                        <h4 className="text-[#15803D] font-nunito font-bold text-xl truncate">
                            100% Tự nhiên
                        </h4>
                        <p className=" text-[#15803D] text-end font-normal text-sm leading-5 truncate">
                            Không hormone, không kháng sinh <br />Nguồn gốc minh bạch
                        </p>
                    </div>
                </div>

                <div className="max-w-[388px] border border-[#EB5E25] rounded-[16px] bg-[#FFF8F5] flex flex-row-reverse justify-between p-6 gap-2">
                    <Image src={appImages.iconTruck} alt="icon-clock" className='w-[100px] h-[100px]' />
                    <div className='flex flex-col gap-1 items-start justify-center min-w-0'>
                        <h4 className="text-[#EB5E25] font-nunito font-bold text-xl truncate">
                            Miễn Phí Giao Hàng
                        </h4>
                        <p className=" text-[#EB5E25] text-sm leading-5 truncate">
                            Không lo phí ship <br />Đơn nhỏ vẫn freeship
                        </p>
                    </div>
                </div>

                <div className="max-w-[388px] border border-[#3B82F6] rounded-[16px] bg-[#EFF6FF] flex flex-row justify-between p-6 gap-2">
                    <Image src={appImages.iconGift} alt="icon-gift" className='w-[100px] h-[100px]' />
                    <div className='flex flex-col gap-1 items-end justify-center min-w-0'>
                        <h4 className="text-[#2563EB] font-nunito font-bold text-xl truncate">
                            Ưu Đãi Mỗi Ngày
                        </h4>
                        <p className=" text-[#1D4ED8] text-end text-sm leading-5">
                            Voucher liên tục <br />Mua càng nhiều, tiết kiệm càng lớn
                        </p>
                    </div>
                </div>

                <div className="max-w-[388px] border border-[#DB2777] rounded-[16px] bg-[#FDF2F8] flex flex-row-reverse justify-between p-6 gap-2">
                    <Image src={appImages.iconClock} alt="icon-truck" className='w-[100px] h-[100px]' />
                    <div className='flex flex-col gap-1 items-start justify-center min-w-0'>
                        <h4 className="text-[#EC4899] font-nunito font-bold text-xl truncate">
                            Giao Nhanh Trong Ngày
                        </h4>
                        <p className="text-[#DB2777] text-sm leading-5 truncate">
                        Nhận hàng chỉ sau vài giờ<br />Luôn tươi mới khi đến tay bạn
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WhyChoosePinky;