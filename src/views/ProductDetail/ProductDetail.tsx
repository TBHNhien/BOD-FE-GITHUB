"use client";
import Breadcrumb from '@/components/layout/breadcrumb';
import ProductGallery from '@/components/productGallery/ProductGallery';
import ProductCard from '@/components/products/ProductCard';
import { appImages } from '@/constants/appInfo';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import React, { useEffect } from 'react'
import ProductInfo from './Components/ProductInfo';
import { ProductsCate } from '@/constants/data';

const ProductDetail = () => {
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    useEffect(() => {
        setCrumb({
            name: "Egg Gallery",
            pathname: "/egg-gallery",
            childName: "Trứng gà thuần chay Pinky cao cấp"
        })
    }, [setCrumb])
    const images = [
        appImages.thumbEgg.src,
        appImages.packageEgg.src,
        appImages.packageEgg.src,
        appImages.eggs.src,
        appImages.thumbEgg.src,
    ]
    return (
        <div className='bg-[#FFF8F5] w-full py-3'>
            <div className='container-page py-3 flex flex-col gap-5'>
                <Breadcrumb />
                <div className="min-h-auto flex w-full flex-col md:gap-6 gap-4 rounded-md bg-white p-4 shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)] md:min-h-[925px] md:flex-row md:gap-10 md:p-6">
                    <div className='w-full md:w-[50%]'>
                        <ProductGallery 
                            images={images} 
                        />
                    </div>
                    <div className='w-full md:w-[50%]'>
                        <ProductInfo />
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