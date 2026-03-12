"use client"

import Image from "next/image"
import { useState } from "react"
import type { ProductGallery } from '@/views/ProductDetail/types/types';

interface Props {
    data: ProductGallery
}

export default function ProductGallery({data}: Props) {
    const images = data.image
        ?.sort((a, b) => (b.isDefault ? 1 : 0) - (a.isDefault ? 1 : 0))
        ?.map((item) => item.url) || [];

    const outOfStock = data.stockQuantity <= 0;
    const [activeIndex, setActiveIndex]= useState(0);

    return (
        <div className="w-full flex flex-col gap-2">
            <div className="relative w-full md:h-[441px] aspect-[4/3] rounded-[8px] overflow-hidden">
                <Image
                    src={images[activeIndex]}
                    alt="product"
                    fill
                    className="object-cover"
                />
                {outOfStock && (
                    <div className="absolute bottom-0 left-0 w-full h-[60px] bg-black-2a/70 flex items-center justify-center z-20">
                        <span className="text-white text-base font-semibold font-nunito">
                        Hết hàng
                        </span>
                    </div>
                )}

                <div className="absolute bottom-3 right-3 text-sm  px-[10px] h-7 rounded-[8px] bg-white/80 font-nunito z-10 flex items-center justify-center">
                    {activeIndex + 1}/{images.length}
                </div>
            </div>
            <div className="flex gap-2 overflow-auto">
                {images.map((img, index) => {
                    const active = index === activeIndex;

                    return(
                        <button
                            key={index}
                            onClick={() => {
                                setActiveIndex(index)
                            }}
                            className={`relative w-[48px] h-[48px] md:w-[80px] md:h-[80px] rounded-[8px] overflow-hidden border ${
                                active ? "border-[#EB5E25]" : "border-[#E5E5E5] hover:border-[#EB5E25]"
                            }`}
                        >
                            <Image 
                                src={img}
                                alt="thumb"
                                fill
                                className="object-cover"
                            />
                        </button>
                    )
                })}
            </div>  
        </div>
    )
}