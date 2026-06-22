'use client';
import { appImages } from '@/constants/appInfo'
import { useIsMobile } from '@/hook/useIsMobile';
import { openLogin } from '@/redux/store/slices/auth/authModal.reducer';
import { AppDispatch, RootState } from '@/redux/store/store';
import Image from 'next/image'
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';

const Affiliate = () => {
    const dispatch = useDispatch<AppDispatch>();
    const isMobile = useIsMobile();
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const auth = useSelector((state: RootState) => state.auth.user);
    const handleShowLogin = () => {
        if(!auth){
            const params = new URLSearchParams(searchParams.toString());
            params.set("redirect", "/affiliate-program/register");
            router.replace(`${pathname}?${params.toString()}`);
            dispatch(openLogin());
        }
    }
    return (
       <div className='bg-[#FFF8F5] w-full'>
            <div className='container-page py-4 flex flex-col gap-2'>
                <div className='w-full h-full bg-white flex flex-col md:flex-row justify-between md:gap-4 rounded-2xl overflow-hidden shadow-sm'>
                    <div className={`relative ${isMobile && 'top-[30px]'} w-full md:w-[43%] flex items-center justify-center`}>
                        <div className='px-8 flex flex-col items-center justify-between gap-8'>
                            <div className='flex flex-col items-center gap-3'>
                                <Image 
                                    src={appImages.becomeAffiliate}
                                    alt='become-aff'
                                    className='h-[189px] w-[280px]'
                                />
                                <p className='text-base font-normal text-[#737373] text-center'>
                                    Chương trình Cộng tác viên MebiFarm mang đến mức hoa hồng hấp dẫn cho mỗi đơn hàng thành công. Chia sẻ sản phẩm trứng sạch, an toàn thực phẩm và tạo link giới thiệu của bạn một cách dễ dàng với quy trình đơn giản.
                                </p>
                                <p className='text-base font-normal text-[#737373] text-center'>Đăng ký và trở thành CTV MebiFarm ngay hôm nay!</p>
                            </div>
                            <button onClick={handleShowLogin} className='rounded-[8px] text-[#FFFFFF] gap-2 font-bold cursor-pointer btn-hover-glow h-[60px] shadow-xs bg-[#EB5E25] py-2 px-8 flex items-center justify-center'>
                                <p>ĐĂNG NHẬP NGAY</p>
                                <div className='w-4 h-4'>
                                    <Image 
                                        src={appImages.arrowRight}
                                        alt='icon-arrow'
                                    />
                                </div>
                            </button>
                        </div>
                    </div>
                    <div className='w-full md:w-[57%] h-full rounded-br-[8px]'>
                        <Image 
                            src={!isMobile ? appImages.bannerAffiliate : appImages.bannerAffiliateMobile}
                            alt='banner-aff'
                            className='w-full h-full rounded-br-[8px]' 
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Affiliate