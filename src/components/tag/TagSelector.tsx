"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";

interface TagItem {
  name: string;
  value: string;
}

interface Props {
  tags: TagItem[];
  value?: string | null;
  onChange?: (value: string) => void;
  textDefault?: string;
}

export default function TagSelector(props: Props) {
  const { tags, value, onChange, textDefault = "text-[#737373]" } = props;

  return (
    <div className="w-full min-w-0 overflow-visible">
      <Swiper
        modules={[FreeMode]}
        slidesPerView="auto"
        spaceBetween={12}
        freeMode
        grabCursor
        allowTouchMove
        touchStartPreventDefault={false}
        className="w-full !overflow-visible"
      >
        {tags.map((tag) => {
          const isActive = value === tag.value;

          return (
            <SwiperSlide key={tag.value} className="!w-auto">
              <button
                type="button"
                onClick={() => onChange?.(tag.value)}
                className={`h-[32px] px-4 rounded-[8px] border text-sm font-medium whitespace-nowrap transition shadow-xs ${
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
    </div>
  );
}