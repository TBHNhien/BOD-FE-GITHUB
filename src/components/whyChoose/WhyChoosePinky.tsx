'use client';
import React from 'react'
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';


const WhyChoosePinky = () => {
    return (
        <div className="max-w-[852px] flex-col gap-3 rounded-[8px] mb-6 md:p-4 p-3 min-h-[168px] bg-gradient-to-r from-[#EB5E25] to-[#FDB78C] flex justify-center mx-auto">

            <h3 className="text-center text-white md:text-base text-sm md:leading-6 leading-5 font-bold font-nunito">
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

export default WhyChoosePinky