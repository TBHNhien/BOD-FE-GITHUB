"use client"

import { ImageProductDetail } from "@/interface/product"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper/types";

import "swiper/css";
import "swiper/css/navigation";

interface Props {
    images: ImageProductDetail[]
    outOfStock?: boolean
}

export default function ProductGallery(props: Props) {
    const { images, outOfStock } = props;
    const [activeIndex, setActiveIndex]= useState(0);
    const swiperRef = useRef<SwiperClass | null>(null);
    const imgRef = useRef<HTMLImageElement | null>(null);
    useEffect(() => {
        (window as any).__productImgRef = imgRef;
    }, []);

    if (!images?.length) return null;

    return (
        <div className="w-full flex flex-col md:gap-4 gap-2">
            <div className="group relative w-full aspect-square max-w-[588px] rounded-[8px] overflow-hidden border">
                <Swiper
                    className="h-full"
                    modules={[Navigation]}
                    slidesPerView={1}
                    loop={images.length > 1}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                    }}
                    onSlideChange={(swiper) => {
                        setActiveIndex(swiper.realIndex);
                    }}
                    navigation={{
                        prevEl: ".product-gallery-prev",
                        nextEl: ".product-gallery-next",
                    }}
                    >
                    {images.map((img, index) => (
                        <SwiperSlide key={index} className="flex h-full items-center justify-center">
                            <img
                                ref={index === activeIndex ? imgRef : null}
                                src={img.url}
                                alt="product"
                                loading="lazy"
                                className="w-full object-cover"
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
                {outOfStock && (
                    <div className="absolute bottom-0 left-0 w-full h-[60px] bg-black-2a/70 flex items-center justify-center z-20">
                        <span className="text-white text-base font-semibold font-nunito">
                        Hết hàng
                        </span>
                    </div>
                )}

                <div className="absolute top-3 right-3 text-sm px-[10px] leading-7 rounded-[8px] bg-[#F5F5F5] font-nunito z-10">
                    {activeIndex + 1}/{images.length}
                </div>
                <button className="product-gallery-prev hidden md:flex w-10 h-10 absolute left-3 top-1/2 -translate-y-1/2 bg-[#F5F5F5] rounded-md items-center justify-center z-10
                                    opacity-0 pointer-events-none transition-opacity duration-200
                                    group-hover:opacity-100 group-hover:pointer-events-auto">
                    <ChevronLeft size={24} color="#737373" />
                </button>

                <button className="product-gallery-next hidden md:flex w-10 h-10 absolute right-3 top-1/2 -translate-y-1/2 bg-[#F5F5F5] rounded-md items-center justify-center z-10
                                    opacity-0 pointer-events-none transition-opacity duration-200
                                    group-hover:opacity-100 group-hover:pointer-events-auto">
                    <ChevronRight size={24} color="#737373" />
                </button>
            </div>

            <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {images.map((img, index) => {
                    const active = index === activeIndex;

                    return(
                        <button
                            key={index}
                            onClick={() => swiperRef.current?.slideToLoop(index)}
                            className={`relative w-12 h-12 md:w-20 md:h-20 shrink-0 rounded-[8px] overflow-hidden border ${
                                active ? "border-[#EB5E25]" : "border-[#E5E5E5] hover:border-[#EB5E25]"
                            }`}
                        >
                            <img 
                                src={img.url}
                                alt="thumb"
                                loading="lazy"
                                className="object-cover"
                            />
                        </button>
                    )
                })}
            </div>  
        </div>
    )
}