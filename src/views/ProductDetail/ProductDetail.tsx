"use client";
import Breadcrumb from '@/components/layout/breadcrumb';
import ProductGallery from '@/components/productGallery/ProductGallery';
import ProductCard from '@/components/products/ProductCard';
import { appImages } from '@/constants/appInfo';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import React, { useEffect } from 'react'
import ProductInfo from './Components/ProductInfo';
import { ProductsCate } from '@/constants/data';
import type { ProductDetail } from './types/types';

interface Props {
    data: ProductDetail
}

const ProductDetail = (props: Props) => {
    const { data } = props;
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    useEffect(() => {
        setCrumb({
            name: "Egg Gallery",
            pathname: "/egg-gallery",
        })
    }, [setCrumb])
    return (
        <div className='bg-[#FFF8F5] w-full py-3'>
            <div className='container-page py-3 flex flex-col gap-5'>
                <Breadcrumb />
                <div className="flex w-full flex-col gap-4 rounded-md bg-white p-4 shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)] lg:flex-row lg:gap-10 lg:p-8 lg:pb-4">
                    <div className='w-full lg:w-auto lg:shrink-0'>
                        <ProductGallery
                            data={{ image: data.basicInfo.images, stockQuantity: data.salesInfo.stockQuantity }}
                        />
                    </div>
                    <div className='w-full min-w-0'>
                        <ProductInfo
                            data={data}
                        />
                    </div>
                </div>
                <div className='mt-5'>
                    <ProductCard
                        title='Egg Gallery'
                        showSeeMore
                        showTag
                        data={ProductsCate}
                    />
                </div>
            </div>
        </div>
    )
}

export default ProductDetail