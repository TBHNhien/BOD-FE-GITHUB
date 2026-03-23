"use client"

import { ImageProductDetail } from "@/interface/product"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

interface Props {
    images: ImageProductDetail[]
    outOfStock?: boolean
}

export default function ProductGallery(props: Props) {
    const { images, outOfStock } = props;
    const [activeIndex, setActiveIndex]= useState(0);
    const [isHover, setIsHover] = useState(false);
    const [touchStart, setTouchStart] = useState(0);
    const [touchEnd, setTouchEnd] = useState(0);
    const imgRef = useRef<HTMLImageElement | null>(null);
    useEffect(() => {
        (window as any).__productImgRef = imgRef;
    }, []);

    const handlePrev = () => {
        setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    }

    const handleNext = () => {
        setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }

    const handleSwipe = () => {
        const swipeThreshold = 50; 
        if (touchStart - touchEnd > swipeThreshold) {
            handleNext();
        } else if (touchEnd - touchStart > swipeThreshold) {
            handlePrev();
        }
    }

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchStart(e.targetTouches[0].clientX);
    }   

    const handleTouchEnd = (e: React.TouchEvent) => {
        setTouchEnd(e.changedTouches[0].clientX);
        handleSwipe();
    }

    return (
        <div className="w-full flex flex-col md:gap-4 gap-2">
            <div className="relative w-full max-h-[588px] rounded-[8px] overflow-hidden"
                onMouseEnter={() => setIsHover(true)}
                onMouseLeave={() => setIsHover(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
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

                <div className="absolute top-3 right-3 text-sm px-[10px] leading-7 rounded-[8px] bg-[#F5F5F5] font-nunito z-10">
                    {activeIndex + 1}/{images.length}
                </div>
                {
                    isHover && (
                        <>
                            <button
                                onClick={handlePrev}
                                className="hidden md:flex w-10 h-10 absolute left-3 top-1/2 transform -translate-y-1/2 bg-[#F5F5F5] rounded-md  items-center justify-center text-2xl z-10 transition"
                            >
                                <ChevronLeft size={24} color="#737373" />
                            </button>

                            <button
                                onClick={handleNext}
                                className="hidden md:flex w-10 h-10 absolute right-3 top-1/2 transform -translate-y-1/2 bg-[#F5F5F5] rounded-md  items-center justify-center text-2xl z-10 transition"
                            >
                                <ChevronRight size={24} color="#737373" />
                            </button>
                        </>
                    )
                }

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
                            className={`relative md:w-[80px] md:h-[80px] w-[40px] h-[40px] rounded-[8px] overflow-hidden border ${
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