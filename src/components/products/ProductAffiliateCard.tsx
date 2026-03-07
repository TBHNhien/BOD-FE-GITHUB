"use client";

import { appImages } from '@/constants/appInfo';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import ProductTags from './ProductTags';

interface Props{
    showTag?: boolean
    showSeeMore?: boolean
    title: string
    isDirectList?: boolean
}

const ProductAffiliateCard = (props: Props) => {
    const [loading, setLoading] = useState(true);
    const [products, setProducts] = useState<any[]>([]);
    const { 
        showTag = false,
        showSeeMore = false,
        isDirectList = false,
        title,
    } = props;
    useEffect(() => {
        const timer = setTimeout(() => {
            const mockData = Array.from({ length: 8 }).map((_, i) => ({
                id: i,
                title: "Trứng gà thuần chay Pinky cao cấp",
                sold: "341.7K đã bán",
                price: "50.000đ",
                oldPrice: "100.000đ",
                image: appImages.eggs
            }));
            setProducts(mockData);
            setLoading(false);
        }, 300); 

        return () => clearTimeout(timer);
    }, []);
    return (
        <div className='w-full min-h-[50vh] flex flex-col gap-4'>
            <div className='flex justify-between'>
                <h3 className='text-xl font-bold font-nunito text-[#030712]'>{title}</h3>
                {isDirectList ? (
                    <Link
                        href="#"
                        className='font-nunito font-medium text-sm text-[#EB5E25] hover:opacity-85'
                    >
                        Xem tất cả
                    </Link>
                ): <p className='text-[#737373] text-sm font-nunito font-medium'>23 sản phẩm</p>}
            </div>

            {showTag && <ProductTags />}

            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {loading ? Array.from({ length: 6 }).map((_, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-[8px] min-h-[251px] lg:min-h-[406px] border animate-pulse"
                    >
                        <div className="lg:min-h-[302px] bg-gray-200 rounded-t-[8px]" />
                        <div className="p-4 flex flex-col gap-2">
                            <div className="h-4 bg-gray-200 rounded w-3/4" />
                            <div className="h-3 bg-gray-200 rounded w-1/2" />
                            <div className="h-4 bg-gray-200 rounded w-1/3" />
                        </div>
                    </div>
                )): products.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-[8px] cursor-pointer min-w-[167px] lg:min-w-[302px] transition-transform duration-200 hover:scale-[1.02] min-h-[251px] lg:min-h-[406px] flex flex-col border shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)]"
                    >
                        <div className='lg:min-h-[302px] border-b flex items-center justify-center relative'>
                            <div
                                className="absolute top-0 right-0 w-[40px] lg:w-[54px] rounded-[5px] h-[60px] lg:h-[80px] flex flex-col pt-1 lg:pt-3 text-center text-black font-bold"
                                style={{
                                    backgroundImage: `url(${appImages.discount.src})`,
                                    backgroundSize: "contain",
                                    backgroundRepeat: "no-repeat",
                                    backgroundPosition: "center",
                                }}
                            >
                                <span className="text-[#EF4444] text-xs lg:text-sm font-bold font-nunito">-50%</span>
                                <span className="text-xs lg:text-sm font-bold text-[#0A0A0A] font-nunito">GIẢM</span>
                            </div>
                            <Image 
                                src={appImages.eggs}
                                alt='img-product'
                                className='rounded-[12px]'
                            />
                        </div>  
                        <div className='p-[10px] flex flex-col gap-1'>
                            <p className='truncate text-[#0A0A0A] font-nunito font-bold text-base'>{item.title}</p>
                            <p className='text-xs font-nunito text-[#737373] font-normal'>341.7K đã bán</p>
                            <div className='flex justify-between'>
                                <p className='font-nunito font-bold text-base text-[#EB5E25]'>
                                    50.000đ 
                                </p>
                                <button 
                                    className='w-8 h-8 rounded-[8px] bg-[#EB5E25] flex items-center justify-center hover:opacity-85'
                                >
                                    <Image 
                                        src={appImages.iconShare}
                                        alt='icon-share'
                                        width={16}
                                        height={16}
                                    />
                                </button>
                            </div>
                            <div className='h-[28px] rounded-[8px] bg-[#FEE2E2] mb-1 flex items-center justify-center'>
                                <p className='font-nunito text-[#DC2626] font-medium text-sm'>Tỷ lệ hoa hồng: <span>10%</span></p>
                            </div>
                        </div>
                    </div>

                ))}
            </div>

            {showSeeMore && (
                <div className='flex items-center justify-center'>
                    <button className='w-[97px] h-[36px] rounded-[8px] border border-[#EB5E25] text-sm flex items-center justify-center cursor-pointer my-3 font-medium text-[#EB5E25] hover:opacity-85'>
                        Xem thêm
                    </button>
                </div>
            )}
        </div>
    )
}

export default ProductAffiliateCard