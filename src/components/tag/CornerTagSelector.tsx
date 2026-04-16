"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
interface Tag {
  id?: number;
  value?: string | number;
  name: string;
}

interface Props {
  tags: Tag[];
  value?: string | number | null;
  onChange?: (value: any) => void;
  iconCheck?: string;
}

export default function CornerTagSelector({
    tags,
    value,
    onChange,
    iconCheck,
}: Props) {
    return (
        <Swiper
            slidesPerView="auto"
            spaceBetween={12}
            grabCursor
            className="w-full"
        >
            {tags.map((tag) => {
                const tagValue = tag.id ?? tag.value;
                const isActive = value === tagValue;
                return (
                    <SwiperSlide key={tagValue} className="!w-auto">
                        <button
                            type="button"
                            onClick={() => onChange?.(tagValue)}
                            className={`text-sm relative flex items-center justify-center gap-2 px-5 h-[32px] rounded-[8px] border font-medium whitespace-nowrap transition
                            ${
                                isActive
                                ? "border-[#EB5E25] text-[#EB5E25] bg-white"
                                : "border-[#E5E5E5] bg-white text-[#737373] hover:border-[#EB5E25]"
                            }`}
                        >
                        {isActive && (
                            <>
                                <span className="absolute top-0 left-0 w-0 h-0 border-t-[23px] border-t-[#EB5E25] border-r-[25px] border-r-transparent rounded-tl-[5px]" />

                                {iconCheck && (
                                    <span className="absolute top-[4px] left-[4px]">
                                    <Image
                                        src={iconCheck}
                                        alt="icon-check"
                                        width={9}
                                        height={6}
                                    />
                                    </span>
                                )}
                            </>
                        )}
                            {tag.name}
                        </button>
                    </SwiperSlide>
                );
            })}
        </Swiper>
    );
}