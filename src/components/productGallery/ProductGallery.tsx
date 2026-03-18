"use client"

import { ImageProductDetail } from "@/interface/product"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

interface Props {
    images: ImageProductDetail[]
    outOfStock?: boolean
}

export default function ProductGallery(props: Props) {
    const { images, outOfStock } = props;
    const [activeIndex, setActiveIndex]= useState(0);
    const imgRef = useRef<HTMLImageElement | null>(null);
    useEffect(() => {
        (window as any).__productImgRef = imgRef;
    }, []);

    return (
        <div className="w-full flex flex-col gap-4">
            <div className="relative w-full max-h-[588px] rounded-[8px] overflow-hidden">
                <img
                    src={images[activeIndex].url}
                    alt="product"
                    loading="lazy"
                    className="object-contain"
                    ref={imgRef}
                />
                {outOfStock && (
                    <div className="absolute bottom-0 left-0 w-full h-[60px] bg-black-2a/70 flex items-center justify-center z-20">
                        <span className="text-white text-base font-semibold font-nunito">
                        Hết hàng
                        </span>
                    </div>
                )}

                <div className="absolute bottom-3 right-3 text-xs px-2 py-1 rounded-[8px] bg-white/80 font-nunito z-10">
                    {activeIndex + 1}/{images.length}
                </div>
            </div>
            <div className="flex gap-3 overflow-auto">
                {images.map((img, index) => {
                    const active = index === activeIndex;

                    return(
                        <button
                            key={index}
                            onClick={() => {
                                setActiveIndex(index)
                            }}
                            className={`relative w-[80px] h-[80px] rounded-[8px] overflow-hidden border ${
                                active ? "border-[#EB5E25]" : "border-[#E5E5E5] hover:border-[#EB5E25]"
                            }`}
                        >
                            <img 
                                src={img.url}
                                alt="thumb"
                                loading="lazy"
                                className="object-contain"
                            />
                        </button>
                    )
                })}
            </div>  
        </div>
    )
}