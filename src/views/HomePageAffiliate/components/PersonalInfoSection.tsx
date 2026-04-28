"use client";

import { appImages } from '@/constants/appInfo';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { AffiliateFormValues } from '../types/types';
import authenticationapi from '@/actions/auth';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/redux/store/store';
import { registerMailCollaborators } from '@/redux/store/slices/auth/auth.action';
import { showCustomToast } from '@/components/toast/CustomToast';

export default function PersonalInfoSection() {
    const { register, watch, formState: { errors }, trigger, clearErrors } = useFormContext<AffiliateFormValues>();
    const dispatch = useDispatch<AppDispatch>();
    const fullName = watch('fullName') || '';
    const agreeTermsValue = watch('agreeTerms') || false;
    const [countdown, setCountdown] = useState(0);
    const [isVerifying, setIsVerifying] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);
    const [otpExpired, setOtpExpired] = useState(false);

    const emailValue = watch('email');
    const otpValue = watch('otp');

    const handleSendOTP = async () => {
        try {
            const isEmailValid = await trigger('email');
            if (!isEmailValid) 
                return;
            if(!emailValue)
                return;
            setIsVerifying(true);
            setOtpVerified(false);
            setOtpExpired(false);
            setCountdown(60);
            const res = await dispatch(registerMailCollaborators(emailValue));
            if(res) {
                showCustomToast({ message: "Gửi mã otp thành công", type: 'success'})
            }
        } catch (error) {
            showCustomToast({ message: error, type: 'error'})
        }
    };

    useEffect(() => {
        if (countdown <= 0) 
            return;

        const timer = setInterval(() => {
            setCountdown((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [countdown]);

    const formatCountdown = (s: number) => {
        const min = Math.floor(s / 60);
        const sec = s % 60;
        return `${min}:${sec.toString().padStart(2, '0')}`;
    };

    const emailError = errors.email?.message as string | undefined;
    const otpError = otpExpired
        ? 'Mã xác minh không còn hiệu lực. Vui lòng bấm Gửi lại mã xác minh'
        : (errors.otp?.message as string | undefined);

    const agreeTermsRegister = register('agreeTerms', {
        onChange: (event) => {
            if (event?.target?.checked) {
                clearErrors('agreeTerms');
                return;
            }
            trigger('agreeTerms');
        },
    });

    return (
        <>
            {/* <section>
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
            </section> */}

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
                    <Image src={appImages.iconInfo.src} alt="shield" width={16} height={16} className="!w-4 !h-4 mr-2 flex-shrink-0 opacity-40" />
                    <p className="text-sm text-gray-500 leading-none">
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
                        <Image src={appImages.iconCheck.src} alt="check" width={20} height={20} className="w-5 h-5 flex-shrink-0" style={{ filter: 'brightness(0) saturate(100%) invert(48%) sepia(79%) saturate(2476%) hue-rotate(86deg) brightness(118%) contrast(119%)' }} />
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
                    {...agreeTermsRegister}
                    id="agreeTerms"
                    className="appearance-none w-5 h-5 min-w-[20px] border-2 border-gray-300 rounded cursor-pointer checked:bg-[#EB5E25] checked:border-[#EB5E25] transition-colors mt-0.5"
                    style={{
                        backgroundImage: `url(${appImages.iconCheck.src})`,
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
            {errors.agreeTerms && !agreeTermsValue && (
                <span className="text-[#EB5E25] text-sm">
                    {(errors.agreeTerms.message as string)}
                </span>
            )}
        </>
    );
}
