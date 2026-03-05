"use client";
import { appImages, TAGS } from "@/constants/appInfo";
import Image from "next/image";
import { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function ProductTags() {
    const [active, setActive] = useState("Tất cả");

    const renderTag = (tag: string) => {
        const isActive = active === tag;

        return (
            <button
                key={tag}
                onClick={() => setActive(tag)}
                className={`relative flex items-center justify-center gap-2 px-6 h-[32px] rounded-[8px] border font-medium whitespace-nowrap transition
                    ${
                        isActive
                            ? "border-[#EB5E25] text-[#EB5E25] bg-white"
                            : "border-[#E5E5E5] bg-white text-[#737373] hover:border-[#EB5E25]"
                    }`}
            >
                {isActive && (
                    <>
                        <span className="absolute top-0 left-0 w-0 h-0 border-t-[23px] border-t-[#EB5E25] border-r-[25px] border-r-transparent rounded-tl-[5px]" />

                            <span className="absolute top-[4px] left-[4px]">
                            <Image
                                src={appImages.iconCheck}
                                alt="icon-check"
                                width={9}
                                height={6}
                            />
                        </span>
                    </>
                )}

                {tag}
            </button>
        );
    };

    return (
        <>
            <div className="md:hidden">
                <Swiper
                    spaceBetween={10}
                    slidesPerView="auto"
                >
                    {TAGS.map((tag) => (
                        <SwiperSlide key={tag} style={{ width: "auto" }}>
                            {renderTag(tag)}
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
            <div className="hidden md:flex flex-wrap gap-4">
                {TAGS.map((tag) => renderTag(tag))}
            </div>
        </>
    );
}