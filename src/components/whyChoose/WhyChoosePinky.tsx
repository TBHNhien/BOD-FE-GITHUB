'use client';
import React from 'react'
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';


const WhyChoosePinky = () => {
    return (
        <div className="max-w-[900px] flex-col gap-4 rounded-[8px] mb-6 p-4 min-h-[168px] bg-gradient-to-r from-[#EB5E25] to-[#FDB78C] flex justify-center mx-auto">

            <h3 className="text-center text-white text-base font-bold font-nunito">
                Tại sao chọn Pinky Egg?
            </h3>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className=" rounded-[8px] bg-white flex flex-col p-3">
                    <Image src={appImages.iconShield} alt="icon-shield" width={24} height={24} />
                    <h4 className="text-[#0A0A0A] font-nunito font-bold text-base mt-1">
                        100% Tự nhiên
                    </h4>
                    <p className="mt-1 text-[#737373] text-xs">
                        Không hormone, kháng sinh
                    </p>
                </div>

                <div className=" rounded-[8px] bg-white flex flex-col p-3">
                    <Image src={appImages.iconClock} alt="icon-clock" width={24} height={24} />
                    <h4 className="text-[#0A0A0A] font-nunito font-bold text-base mt-1">
                        Giao nhanh
                    </h4>
                    <p className="mt-1 text-[#737373] text-xs">
                        Trong nội thành HCM
                    </p>
                </div>

                <div className=" rounded-[8px] bg-white flex flex-col p-3">
                    <Image src={appImages.iconGift} alt="icon-gift" width={24} height={24} />
                    <h4 className="text-[#0A0A0A] font-nunito font-bold text-base mt-1">
                        Ưu đãi thường xuyên
                    </h4>
                    <p className="mt-1 text-[#737373] text-xs">
                        Voucher giảm giá
                    </p>
                </div>

                <div className=" rounded-[8px] bg-white flex flex-col p-3">
                    <Image src={appImages.iconTruck} alt="icon-truck" width={24} height={24} />
                    <h4 className="text-[#0A0A0A] font-nunito font-bold text-base mt-1">
                        Freeship
                    </h4>
                    <p className="mt-1 text-[#737373] text-xs">
                        Đơn từ 200.000đ
                    </p>
                </div>
            </div>
        </div>
    );
};

export default WhyChoosePinky