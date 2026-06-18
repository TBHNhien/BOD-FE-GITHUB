'use client';

import Breadcrumb from '@/components/layout/breadcrumb';
import { appImages } from '@/constants/appInfo';
import { ROUTE_PATHS } from '@/constants/route-paths';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect } from 'react';

const CongratulationsAffiliate = () => {
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);

    useEffect(() => {
        setCrumb({
            name: 'Tiếp thị Liên kết',
            pathname: '#',
        });
    }, [setCrumb]);

    return (
        <div className="w-full bg-[#FFF8F5] py-3">
            <div className="container-page flex flex-col gap-2 py-3">
                <Breadcrumb />

                <div className="flex w-full flex-col rounded-[8px] bg-white shadow-sm md:h-[575px]">
                    <div className="border-b border-[#E5E5E5] p-4">
                        <h3 className="text-base font-bold text-[#0A0A0A] md:text-[18px]">
                            Đăng ký tiếp thị liên kết
                        </h3>
                    </div>

                    <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 md:px-6">
                        <div className="h-[100px] w-[100px] md:h-[120px] md:w-[120px]">
                            <Image
                                src={appImages.letterSuccess}
                                alt="img-letter"
                                className="h-full w-full object-contain"
                            />
                        </div>

                        <h3 className="mt-5 text-center text-[24px] font-bold text-[#0A0A0A] md:text-base">
                            Đăng ký thành công
                        </h3>

                        <p className="w-full max-w-[666px] text-center text-base font-normal text-[#737373] break-words md:text-sm">
                            Cảm ơn bạn đã đăng ký tham gia Chương trình Tiếp thị Liên kết của chúng tôi. Thông tin của bạn
                            đang được xem xét và kết quả sẽ được gửi đến Email theo địa chỉ{' '}
                            <a
                                href="mailto:starsbreaks@gmail.com"
                                className="break-all text-[#EB5E25]"
                            >
                                starsbreaks@gmail.com
                            </a>
                            .
                        </p>

                        <p className="w-full max-w-[408px] text-center text-base font-normal text-[#737373] break-words md:text-sm">
                            Nếu bạn không nhận được phản hồi trong vòng 10 ngày làm việc, vui lòng liên hệ với {' '}
                            <a href={ROUTE_PATHS.CONTACT} className="text-[#EB5E25] break-words">
                                Mebi farm
                            </a>
                            .
                        </p>
                        <Link
                            href={ROUTE_PATHS.ACCOUNT_TAB_COLLABORATOR_OVERVIEW}
                            className="mt-6 mb-4 flex h-[44px] min-w-[180px] items-center justify-center rounded-[8px] bg-[#EB5E25] px-5 text-base font-medium text-[#FAFAFA] shadow-xs md:h-[36px] md:min-w-[131px] md:px-4 md:text-sm"
                        >
                            Xem tổng quan
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CongratulationsAffiliate;