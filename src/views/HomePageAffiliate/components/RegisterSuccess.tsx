"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';
import { RegisterSuccessProps } from '../types/types';

export default function RegisterSuccess({ email }: RegisterSuccessProps) {
    return (
        <div className="flex flex-col items-center justify-center py-12 sm:py-20 px-4">

            <div className="relative mb-6">
                <Image src={appImages.iconSuccess} alt="iconSuccess" width={120} height={120} />
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-3">
                Đăng ký thành công
            </h2>

            <div className="text-center text-sm sm:text-sm text-gray-600 max-w-md mb-6 space-y-1">
                <p>
                    Cảm ơn bạn đã đăng ký tham gia Chương trình Tiếp thị Liên kết của chúng tôi. Thông tin của bạn đang
                    được xem xét và kết quả sẽ được gửi đến Email theo địa chỉ{' '}
                    <span className="text-[#EB5E25] font-medium">{email || 'email@gmail.com'}</span>.
                </p>
            </div>

            <Link
                href="/"
                className="!w-[140px] !h-[36px] inline-flex items-center justify-center bg-[#EB5E25] text-white font-semibold text-sm px-4 py-2 rounded-lg hover:bg-[#d4521f] transition-colors"
            >
                Về lại trang chủ
            </Link>

            <div className="text-center text-xs sm:text-sm text-gray-500 mt-6 space-y-1">
                <p>Nếu bạn không nhận được phản hồi trong vòng 10 ngày làm việc,</p>
                <p>
                    vui lòng liên hệ với{' '}
                    <Link href="#" className="text-[#EB5E25] font-medium hover:opacity-80">
                        Pinky Market Team
                    </Link>.
                </p>
            </div>
        </div>
    );
}
