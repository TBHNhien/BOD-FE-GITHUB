"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

type SortTag = {
    name: string;
    value: string;
};

const SORT_TAGS: SortTag[] = [
    { name: "Bán chạy", value: "best_seller" },
    { name: "Mới nhất", value: "newest" },
    { name: "Giá giảm dần", value: "price_desc" },
    { name: "Giá tăng dần", value: "price_asc" },
];

export default function SortTags() {
    const [active, setActive] = useState<string | null>(null);

    return (
        <Swiper
            slidesPerView="auto"
            spaceBetween={12}
            grabCursor
            className="w-full"
        >
            {SORT_TAGS.map((tag) => {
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
                                    : "border-[#E5E5E5] text-[#737373] bg-white hover:border-[#EB5E25]"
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