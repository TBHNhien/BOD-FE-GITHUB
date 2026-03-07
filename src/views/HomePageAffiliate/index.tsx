"use client";

import React, { useEffect, useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { affiliateFormSchema } from './schemas';
import { AffiliateFormValues } from './types/types';
import SocialLinksField from './components/SocialLinksField';
import PersonalInfoSection from './components/PersonalInfoSection';
import RegisterSuccess from './components/RegisterSuccess';
import Link from 'next/link';
import { showMinLinksToast } from '@/components/toast/CustomToast';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store/store';
import { useRouter } from 'next/navigation';

export default function AffiliateMain() {
    const [isRegistered, setIsRegistered] = useState(false);
    const [registeredEmail, setRegisteredEmail] = useState('');

    {/* vào trang success register*/ }
    // const [isRegistered, setIsRegistered] = useState(true);
    // const [registeredEmail, setRegisteredEmail] = useState('test@gmail.com')

    const auth: any = useSelector((state: RootState) => (state as any).auth?.user);
    const router = useRouter();
    useEffect(() => {
        if (!auth) router.replace('/affiliate-program');
    }, [auth, router]);
    
    const methods = useForm<AffiliateFormValues>({
        resolver: zodResolver(affiliateFormSchema),
        defaultValues: {
            links: [],
            fullName: '',
            email: '',
            otp: '',
            agreeTerms: false as any,
        },
        mode: 'onBlur',
    });


    const onSubmit = (data: AffiliateFormValues) => {
        console.log('Submit Affiliate Data: ', data);
        setRegisteredEmail(data.email);
        setIsRegistered(true);
    };

    const onError = () => {
        const links = methods.getValues('links');
        if (!links || links.length === 0) {
            showMinLinksToast();
        }
    };

    const watchedLinks = methods.watch('links');
    const watchedFullName = methods.watch('fullName');
    const watchedEmail = methods.watch('email');
    const watchedOtp = methods.watch('otp');
    const watchedAgree = methods.watch('agreeTerms');

    const isFormComplete =
        watchedLinks.length > 0 &&
        watchedFullName.trim().length > 0 &&
        watchedEmail.trim().length > 0 &&
        watchedOtp.trim().length > 0 &&
        watchedAgree === true;

    return (
        <div className='bg-[#FFF8F5] w-full !py-4 !px-4 sm:!px-6 md:!px-10 lg:!px-20'>

            <nav className="flex items-center gap-2 text-sm text-[#737373] !pb-4">
                <Link href="/" className="hover:text-[#EB5E25] transition-colors">Trang chủ</Link>
                <span>&gt;</span>
                <span className="text-[#0A0A0A]">Tiếp thị Liên kết</span>
            </nav>

            <div className='bg-[#FFFFFF] rounded-[8px] shadow-sm'>
                <h2 className="text-sm sm:text-[16px] font-bold border-b text-gray-800 !p-4 sm:!p-4">Đăng ký tiếp thị liên kết</h2>

                {isRegistered ? (
                    <RegisterSuccess email={registeredEmail} />
                ) : (
                    <div className='!p-4 sm:!p-4 !pt-0'>
                        <FormProvider {...methods}>
                            <form onSubmit={methods.handleSubmit(onSubmit, onError)} className="space-y-4">

                                <section className="gap-4">
                                    <h3 className="text-sm sm:text-base font-bold text-gray-800 !pb-2">
                                        Chọn nền tảng quảng bá của bạn<span className="text-red-500">*</span>
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-500 !mb-4">
                                        Vui lòng liên kết
                                        <span className="text-[#DC2626]"> ít nhất một nền tảng</span> mà bạn dự định sử dụng để quảng bá sản phẩm nhằm hoàn tất trước xét duyệt đăng ký Affiliate. Càng liên kết nhiều nền tảng phù hợp, cơ hội được phê duyệt của bạn càng cao.{' '}
                                        <Link href="#" className="text-[#EB5E25] underline hover:opacity-80">Tìm hiểu thêm.</Link>
                                    </p>

                                    <div className="border border-gray-200 shadow-sm rounded-[8px] !p-3 sm:!p-4 !py-0 sm:!py-0">
                                        <SocialLinksField />
                                    </div>
                                </section>

                                <PersonalInfoSection />

                                <div className="flex justify-center sm:!p-0">
                                    <button
                                        type="submit"
                                        disabled={!isFormComplete}
                                        className="bg-[#EB5E25] text-white font-bold py-3 w-full sm:w-auto px-4 rounded-lg hover:bg-[#d4521f] transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Đăng ký
                                    </button>
                                </div>
                            </form>
                        </FormProvider>
                    </div>
                )}
            </div>
        </div>
    );
}
