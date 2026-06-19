"use client";

import { appImages } from '@/constants/appInfo';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { AffiliateFormValues } from '../types/types';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/redux/store/store';
import { getProfileCollaborators, registerMailCollaborators, verifyOtpCollaborator } from '@/redux/store/slices/auth/auth.action';
import { showCustomToast } from '@/components/toast/CustomToast';
import { ERROR_CODE } from '@/constants/error';
import { Check } from 'lucide-react';
import { ROUTE_PATHS } from '@/constants/route-paths';

interface PersonalInfoSectionProps {
    otpVerified: boolean;
    setOtpVerified: (verified: boolean) => void;
}

export default function PersonalInfoSection({ otpVerified, setOtpVerified }: PersonalInfoSectionProps) {
    const { register, watch, setValue, formState: { errors, isSubmitting }, trigger, clearErrors } = useFormContext<AffiliateFormValues>();
    const dispatch = useDispatch<AppDispatch>();
    const fullName = watch('fullName') || '';
    const agreeTermsValue = watch('agreeTerms') || false;
    const [countdown, setCountdown] = useState(0);
    const [isVerifying, setIsVerifying] = useState(false);
    const [otpExpired, setOtpExpired] = useState(false);

    const emailValue = watch('email');
    const phoneNumber = watch('phoneNumber') || '';
    const otpValue = watch('otp');

    const [prevEmail, setPrevEmail] = useState(emailValue);
    useEffect(() => {
        if (emailValue !== prevEmail) {
            setPrevEmail(emailValue);
            setOtpVerified(false);
            setOtpExpired(false);
            setValue('otp', '');
        }
    }, [emailValue, prevEmail, setValue, setOtpVerified]);

    useEffect(() => {
        const verifyOTPInput = async () => {
            if (otpValue && otpValue.length === 4 && !otpVerified && emailValue) {
                try {
                    const res = await dispatch(verifyOtpCollaborator({ email: emailValue, otpCode: otpValue }));
                    if (res) {
                        setOtpVerified(true);
                        setOtpExpired(false);
                        setCountdown(0);
                        clearErrors('otp');
                        showCustomToast({ message: "Xác thực email thành công", type: 'success' });
                    }
                } catch (error: any) {
                    setOtpVerified(false);
                    showCustomToast({ message: error || "Xác thực mã OTP thất bại", type: 'error' });
                }
            }
        };

        verifyOTPInput();
    }, [otpValue, emailValue, otpVerified, dispatch, setOtpVerified, clearErrors]);

    const handleSendOTP = async () => {
        try {
            const isEmailValid = await trigger('email');
            if (!isEmailValid)
                return;
            if (!emailValue)
                return;
            setIsVerifying(true);
            setOtpVerified(false);
            setOtpExpired(false);
            const res = await dispatch(registerMailCollaborators(emailValue));
            if (res) {
                setCountdown(90);
                showCustomToast({ message: "Gửi mã otp thành công", type: 'success' });
            }
        } catch (error: any) {
            showCustomToast({ message: error, type: 'error' });
        } finally {
            setIsVerifying(false);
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
            <section className='flex flex-col gap-4'>
                <div className='flex flex-col md:flex-row gap-4'>
                    <div className="w-full">
                        <h3 className="text-sm sm:text-base font-bold text-gray-800 mb-2">
                            Tên tài khoản <span className="text-red-500">*</span>
                        </h3>
                        <div className="flex items-center focus-within:border-[#EB5E25] transition-colors ">
                            <div className={`flex items-center flex-1 rounded-lg px-3 py-2.5 transition-colors border border-[#E5E5E5]`}>
                                <Image src={appImages.user.src} alt="mail" width={16} height={16} className="!w-4 !h-4 mr-2 flex-shrink-0 opacity-40" />
                                <input
                                    {...register('fullName')}
                                    value={fullName || ''}
                                    type="text"
                                    placeholder="Nhập tên tài khoản"
                                    disabled={isSubmitting}
                                    className="flex-1 text-[#0A0A0A] text-sm sm:text-sm outline-none bg-transparent disabled:cursor-not-allowed disabled:opacity-50"
                                />
                            </div>
                        </div>
                        {errors.fullName && (
                            <span className="text-[#EB5E25] text-xs mt-1 block">
                                {errors.fullName?.message as string}
                            </span>
                        )}
                    </div>
                    <div className="w-full">
                        <h3 className="text-sm sm:text-base font-bold text-[#0A0A0A] mb-2">
                            Số điện thoại<span className="text-red-500">*</span>
                        </h3>
                        <div className="flex items-center w-full focus-within:border-[#EB5E25] transition-colors">
                            <div className="flex items-center flex-1 rounded-lg px-2 sm:px-3 py-2 sm:py-2.5 transition-colors border border-[#E5E5E5] bg-[#FAFAFA] min-w-0 cursor-not-allowed">
                                <Image src={appImages.iconPhoneLogin.src} alt="phone" width={16} height={16} className="!w-4 !h-4 mr-2 flex-shrink-0 opacity-40" />
                                <input
                                    {...register('phoneNumber')}
                                    value={phoneNumber || ''}
                                    type="text"
                                    placeholder="Nhập số điện thoại"
                                    disabled
                                    className="flex-1 text-[#737373] text-xs sm:text-sm outline-none bg-transparent min-w-0 cursor-not-allowed"
                                />
                            </div>
                            <div className='pl-2 sm:pl-4 pr-0 py-2 flex flex-row items-center gap-1 sm:gap-2 flex-shrink-0'>
                                <Check width={14} height={14} className='text-[#65A30D] sm:w-4 sm:h-4 flex-shrink-0' />
                                <span className='text-xs sm:text-sm text-[#65A30D] font-medium whitespace-nowrap'>Đã xác thực</span>
                            </div>
                        </div>
                        {errors.phoneNumber && (
                            <span className="text-[#EB5E25] text-xs mt-1 block">
                                {errors.phoneNumber?.message as string}
                            </span>
                        )}
                    </div>
                </div>
                <div className="w-full">
                    <h3 className="text-sm sm:text-base font-bold text-gray-800 mb-2">
                        Email cộng tác viên<span className="text-red-500">*</span>
                    </h3>
                    <div className="flex items-center w-full focus-within:border-[#EB5E25] transition-colors gap-1.5 sm:gap-2">
                        <div className="flex items-center flex-1 border rounded-lg px-2 sm:px-3 py-2 sm:py-2.5 transition-colors min-w-0">
                            <Image src={appImages.Mailicon.src} alt="mail" width={16} height={16} className="!w-4 !h-4 mr-2 flex-shrink-0 opacity-40" />
                            <input
                                {...register('email')}
                                value={emailValue || ''}
                                type="email"
                                placeholder="Nhập Email liên hệ"
                                disabled={isSubmitting}
                                className="flex-1 text-[#0A0A0A] text-xs sm:text-sm outline-none bg-transparent min-w-0 disabled:cursor-not-allowed disabled:opacity-50"
                            />
                        </div>
                        <button
                            type="button"
                            onClick={handleSendOTP}
                            disabled={!emailValue || isVerifying || countdown > 0 || isSubmitting}
                            className="text-[#EB5E25] text-xs sm:text-sm font-medium disabled:cursor-not-allowed disabled:text-[#FFB294] whitespace-nowrap flex-shrink-0"
                        >
                            {countdown > 0 ? `Gửi mã (${countdown})` : isVerifying ? 'Đang gửi...' : 'Gửi mã'}
                        </button>
                    </div>
                    {emailError && (
                        <span className="text-[#EB5E25] text-xs mt-1 block">
                            {emailError}
                        </span>
                    )}
                </div>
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
                        type="number"
                        placeholder="Nhập mã xác minh Email"
                        disabled={isSubmitting}
                        className="flex-1 text-[#737373] text-sm sm:text-sm outline-none bg-transparent disabled:cursor-not-allowed"
                    />
                    {otpVerified && (
                        <Check width={16} height={16} className='text-[#65A30D]' />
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
                    checked={agreeTermsValue}
                    id="agreeTerms"
                    disabled={isSubmitting}
                    className="appearance-none w-5 h-5 min-w-[20px] border-2 border-gray-300 rounded cursor-pointer checked:bg-[#EB5E25] checked:border-[#EB5E25] transition-colors mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                        backgroundImage: `url(${appImages.iconCheck.src})`,
                        backgroundSize: '14px',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                    }}
                />
                <label htmlFor="agreeTerms" className="text-sm sm:text-sm text-[#0A0A0A] !py-0.5 cursor-pointer">
                    Tôi cam kết mọi thông tin đã cung cấp là chính xác và trung thực, đồng ý tuân thủ{' '}
                    <Link href={ROUTE_PATHS.PRIVACY} className="text-[#EB5E25] no-underline hover:opacity-80">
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
