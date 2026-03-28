'use client';
import Breadcrumb from '@/components/layout/breadcrumb';
import { appImages } from '@/constants/appInfo';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect } from 'react'

const CongratulationsAffiliate = () => {
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    useEffect(() => {
        setCrumb({
            name: "Tiếp thị Liên kết",
            pathname: '#',
        })
    }, [setCrumb])
  return (
    <div className='bg-[#FFF8F5] w-full py-3'>
        <div className='container-page py-3 flex flex-col gap-2'>
            <Breadcrumb />
            <div className='w-full h-[575px] flex flex-col bg-white rounded-[8px] shadow-sm'>
                <div className='p-4 border-b border-[#E5E5E5]'>
                    <h3 className='text-base font-bold text-[#0A0A0A]'>Đăng ký tiếp thị liên kết</h3>
                </div>
                <div className='flex-1 flex flex-col justify-center items-center'>
                    <div className='w-[120px] h-[120px]'>
                        <Image 
                            src={appImages.letterSuccess}
                            alt='img-letter'
                        />
                    </div>
                    <h3 className='text-base font-bold text-[#0A0A0A] mt-5'>Đăng ký thành công</h3>
                    <p className='text-sm font-normal text-[#737373] w-[666px] text-center'>
                        Cảm ơn bạn đã đăng ký tham gia Chương trình Tiếp thị Liên kết của chúng tôi. Thông tin của bạn đang được xem xét và kết quả sẽ được gửi đến Email theo địa chỉ <a href="mailto:starsbreaks@gmail.com" className='text-[#EB5E25]'>starsbreaks@gmail.com</a>.
                    </p>
                    <Link
                        href={"/"}
                        className='w-[131px] mt-5 mb-3 h-[36px] py-2 px-4 text-sm font-medium text-[#FAFAFA] rounded-[8px] bg-[#EB5E25] shadow-xs'
                    >
                        Về lại trang chủ
                    </Link>
                    <p className='text-sm font-normal text-[#737373] w-[408px] text-center'>
                       Nếu bạn không nhận được phản hồi trong vòng 10 ngày làm việc, vui lòng liên hệ với Pinky Market Team.
                       <a href="#" className='text-[#EB5E25]'>Pinky Market Team</a>.
                    </p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default CongratulationsAffiliate