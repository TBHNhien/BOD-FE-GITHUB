"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

interface Props{
    tags: any[]
    textDefault?: string
}

export default function TagSelector(props: Props) {
    const { tags, textDefault =  "text-[#737373]"} = props;
    const [active, setActive] = useState<string | null>(null);

    return (
        <Swiper
            slidesPerView="auto"
            spaceBetween={12}
            grabCursor
            className="w-full"
        >
            {tags.map((tag) => {
                const isActive = active === tag.value;

                return (
                    <SwiperSlide
                        key={tag.value}
                        className="!w-auto last:!mr-0"
                    >
                        <button
                            onClick={() => setActive(tag.value)}
                            className={`px-4 h-[32px] rounded-[8px] border text-sm font-medium whitespace-nowrap transition
                                ${
                                    isActive
                                    ? "border-[#EB5E25] text-[#EB5E25] bg-white"
                                    : `border-[#E5E5E5] ${textDefault} bg-white hover:border-[#EB5E25]`
                                }`}
                        >
                            {tag.name}
                        </button>
                    </SwiperSlide>
                );
            })}
        </Swiper>
    );
}