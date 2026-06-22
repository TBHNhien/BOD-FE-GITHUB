'use client';
import React, { useEffect, useState } from 'react'
import OrderDetail from '../Account/components/Order/components/OrderDetail';
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import Breadcrumb from '@/components/layout/breadcrumb';

const TrackingOrder = () => {
    const router = useRouter();
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);    
    const searchParams = useSearchParams();
    const [orderCode, setOrderCode] = useState(searchParams.get('orderCode') || '');
    const [showDetail, setShowDetail] = useState(!!searchParams.get('orderCode'));

    const handleSearch = () => {
        if(!orderCode.trim())
            return;
        setShowDetail(true);
        router.push(`/tracking-order?orderCode=${orderCode.trim()}`);
    }

    useEffect(() => {
        setCrumb({
            name: "Tra cứu đơn hàng",
            pathname: "",
        })
    }, [setCrumb])

    return (
        <div className='bg-[#FFF8F5] w-full py-3'>
            <div className='container-page py-3 flex flex-col gap-4'>
                <Breadcrumb />
                <div className="w-full py-6 px-4 rounded-[8px] bg-white shadow-sm flex items-center justify-center">
                    <div className="flex flex-col items-center text-center">
                        <div className="relative w-[120px] h-[120px]">
                            <Image
                                src={appImages.iconTrackingOrder}
                                alt="icon-tracking-order"
                                fill
                                className="object-contain"
                            />
                        </div>

                        <h3 className="text-[20px] mt-3 md:text-[24px] font-semibold leading-[30px] text-[#1A1A1A]">
                            Tra cứu đơn hàng
                        </h3>

                        <p className="px-4 text-[14px] md:text-[16px] my-2 text-[#737373]">
                            Bạn có thể kiểm tra tình trạng đơn hàng của mình bằng cách nhập thông tin vào ô bên dưới.
                        </p>

                        <div className="w-full max-w-[354px]">
                            <input
                                type="text"
                                value={orderCode}
                                onChange={(e) => setOrderCode(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') 
                                        handleSearch();
                                }}
                                placeholder="Bạn có thể tìm kiếm theo mã đơn hàng"
                                className="h-[42px] w-full rounded-[8px] border border-[#D4D4D4] bg-white px-4 text-[16px] text-[#262626] outline-none placeholder:text-[#737373]"
                            />
                        </div>

                        <Button 
                            className="mt-4 h-[40px] rounded-[8px] btn-hover-glow bg-[#F26522] px-5 text-[16px] font-medium text-white hover:bg-[#E55A1C]"
                            onClick={handleSearch}
                        >
                            Kiểm tra ngay
                        </Button>
                    </div>
                </div>
                {showDetail && orderCode.trim() === searchParams.get('orderCode') && (
                    <div className='w-full bg-white shadow-sm'>
                        <OrderDetail 
                            showBackIcon={false}
                            onNotFound={() => setShowDetail(false)}
                        />
                    </div>
                )}
            </div>
        </div>
    )
}

export default TrackingOrder