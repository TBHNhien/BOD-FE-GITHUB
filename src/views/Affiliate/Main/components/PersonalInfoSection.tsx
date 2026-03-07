"use client";

import { appImages } from '@/constants/appInfo';
import Image from 'next/image';
import React, { useState, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import Link from 'next/link';
import { AffiliateFormValues } from '../../types';

export default function PersonalInfoSection() {
    const { register, watch, formState: { errors }, trigger } = useFormContext<AffiliateFormValues>();
    const fullName = watch('fullName') || '';
    const [countdown, setCountdown] = useState(0);
    const [isVerifying, setIsVerifying] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);
    const [otpExpired, setOtpExpired] = useState(false);

    const emailValue = watch('email');
    const otpValue = watch('otp');

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (countdown > 0) {
            timer = setInterval(() => setCountdown(c => c - 1), 1000);
        }
        return () => clearInterval(timer);
    }, [countdown]);

    const handleSendOTP = async () => {
        const isEmailValid = await trigger('email');
        if (!isEmailValid) return;
        setIsVerifying(true);
        setOtpVerified(false);
        setOtpExpired(false);
        setCountdown(60);
    };

    const formatCountdown = (s: number) => {
        const min = Math.floor(s / 60);
        const sec = s % 60;
        return `${min}:${sec.toString().padStart(2, '0')}`;
    };

    const emailError = errors.email?.message as string | undefined;
    const otpError = otpExpired
        ? 'Mã xác minh không còn hiệu lực. Vui lòng bấm Gửi lại mã xác minh'
        : (errors.otp?.message as string | undefined);

    return (
        <>
            <section>
                <h3 className="text-sm sm:text-base font-bold text-gray-800 mb-2">
                    Nhập họ và tên<span className="text-red-500">*</span>
                </h3>
                <div className="relative">
                    <div className={`flex items-center border rounded-lg px-3 py-2.5 transition-colors ${errors.fullName ? 'border-red-500 bg-red-50' : 'border-gray-300 focus-within:border-[#EB5E25]'}`}>
                        <Image src={appImages.Usericon.src} alt="user" width={16} height={16} className="!w-4 !h-4 mr-2 flex-shrink-0 opacity-40" />
                        <input
                            {...register('fullName')}
                            type="text"
                            placeholder="Nhập họ và tên"
                            maxLength={50}
                            className="flex-1 text-sm sm:text-sm outline-none bg-transparent"
                        />
                        <span className="text-sm text-gray-400 ml-2 flex-shrink-0">{fullName.length}/50</span>
                    </div>
                    {errors.fullName && (
                        <span className="text-[#EB5E25] text-xs mt-1 block">
                            {(errors.fullName as any).message}
                        </span>
                    )}
                </div>
            </section>

            <section>
                <h3 className="text-sm sm:text-base font-bold text-gray-800 mb-2">
                    Email liên hệ<span className="text-red-500">*</span>
                </h3>
                <div className="flex items-center focus-within:border-[#EB5E25] transition-colors">
                    <div className={`flex items-center flex-1 border rounded-lg px-3 py-2.5 transition-colors ${emailError ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}>
                        <Image src={appImages.Mailicon.src} alt="mail" width={16} height={16} className="!w-4 !h-4 mr-2 flex-shrink-0 opacity-40" />
                        <input
                            {...register('email')}
                            type="email"
                            placeholder="Nhập Email liên hệ"
                            className="flex-1 text-[#737373] text-sm sm:text-sm outline-none bg-transparent"
                        />
                    </div>
                    <div className="border border-transparent self-stretch" />
                    <button
                        type="button"
                        onClick={handleSendOTP}
                        disabled={!emailValue || countdown > 0}
                        className="text-[#EB5E25] text-sm sm:text-sm font-semibold disabled:text-gray-400 disabled:cursor-not-allowed hover:opacity-80 whitespace-nowrap px-3 sm:px-4 py-2.5"
                    >
                        {countdown > 0 ? `Gửi mã (${formatCountdown(countdown)})` : 'Gửi mã'}
                    </button>
                </div>
                {emailError && (
                    <span className="text-[#EB5E25] text-sm mt-1 block">
                        {emailError}
                    </span>
                )}
                <div className="flex items-start gap-1.5 mt-2">
                    <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                    </svg>
                    <p className="text-sm text-gray-500">
                        Khuyến nghị sử dụng email Google (Gmail) để đảm bảo nhận thu đầy đủ và ổn định. Nếu sử dụng các dịch vụ email khác, hãy vui lòng liên hệ tới bộ phận chăm sóc khách hàng trong trường hợp không nhận được thư hoặc thư bị chặn.
                    </p>
                </div>
            </section>

            <section>
                <h3 className="text-sm sm:text-base font-bold text-gray-800 mb-2">
                    Mã xác minh Email<span className="text-red-500">*</span>
                </h3>
                <div className={`flex items-center border rounded-lg px-3 py-2.5 transition-colors ${otpError ? 'border-red-500 bg-red-50' : otpVerified ? 'border-green-500' : 'border-gray-300 focus-within:border-[#EB5E25]'}`}>
                    <Image src={appImages.Shieldicon.src} alt="shield" width={16} height={16} className="!w-4 !h-4 mr-2 flex-shrink-0 opacity-40" />
                    <input
                        {...register('otp')}
                        type="text"
                        placeholder="Nhập mã xác minh Email"
                        className="flex-1 text-[#737373] text-sm sm:text-sm outline-none bg-transparent"
                        maxLength={6}
                    />
                    {otpVerified && (
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                    )}
                </div>
                {otpError && (
                    <span className="text-[#EB5E25] text-sm mt-1 block">
                        {otpError}
                    </span>
                )}
            </section>

            <div className="flex items-start !gap-3">
                <input
                    type="checkbox"
                    {...register('agreeTerms')}
                    id="agreeTerms"
                    className="appearance-none w-5 h-5 min-w-[20px] border-2 border-gray-300 rounded cursor-pointer checked:bg-[#EB5E25] checked:border-[#EB5E25] transition-colors mt-0.5"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M5 13l4 4L19 7' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                        backgroundSize: '14px',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                    }}
                />
                <label htmlFor="agreeTerms" className="text-sm sm:text-sm text-[#0A0A0A] !py-0.5 cursor-pointer">
                    Tôi cam kết mọi thông tin đã cung cấp là chính xác và trung thực, đồng thời đồng ý tuân thủ{' '}
                    <Link href="#" className="text-[#EB5E25] no-underline hover:opacity-80">
                        Các điều khoản chương trình tiếp thị liên kết
                    </Link>{' '}
                    của Mebifarm.
                </label>
            </div>
            {errors.agreeTerms && (
                <span className="text-[#EB5E25] text-sm">Vui lòng đồng ý điều khoản để tiếp tục.</span>
            )}
        </>
    );
}
