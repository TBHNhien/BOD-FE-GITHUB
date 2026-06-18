'use client';

import React from 'react'
import Image from 'next/image'
import { ERROR_CONFIG } from '../constants'
import { appImages } from '@/constants/appInfo'

interface ErrorModalProps {
    errorCode?: string | null;
    message?: string;
    onClose: () => void;
}

const DEFAULT_ERROR_CONFIG = {
    icon: appImages.NotAccess,
    title: "Thông báo",
    description: "Đã xảy ra lỗi, vui lòng thử lại sau.",
    buttonText: "Quay về trang chủ"
};

const ErrorModal = ({ errorCode, message, onClose }: ErrorModalProps) => {
    const baseConfig = (errorCode && ERROR_CONFIG[errorCode as keyof typeof ERROR_CONFIG]) || DEFAULT_ERROR_CONFIG;
    const config = {
        ...baseConfig,
        description: message || baseConfig.description
    };

    return (
        <div className="w-full bg-[#FFFFFF] flex flex-col rounded-md overflow-hidden ">
            <div className="px-6 py-4 items-center flex-shrink-0 w-full border-b border-[#E5E5E5]">
                <h1 className="text-base font-bold text-[#0A0A0A]">Thông tin hợp đồng</h1>
            </div>
            <div className="flex flex-col items-center justify-center p-4 text-center">
                <div className="w-[58px] h-[58px] bg-[#FFF8F5] rounded-full flex items-center justify-center mb-[18px]">
                    <Image
                        src={config.icon}
                        alt={config.title}
                        width={38}
                        height={38}
                    />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-[#0A0A0A] mb-3">
                    {config.title}
                </h2>
                <p className="text-[#525252] text-sm md:text-base leading-relaxed mb-8 max-w-[480px]">
                    {config.description}
                </p>
                <button
                    type="button"
                    onClick={onClose}
                    className="px-10 py-3 bg-[#EB5E25] hover:bg-[#d4521f] text-white font-semibold rounded-xl transition-all duration-200 text-sm md:text-base"
                >
                    {config.buttonText}
                </button>
            </div>
        </div>
    )
}

export default ErrorModal
