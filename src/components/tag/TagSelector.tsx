"use client";

import Image from "next/image";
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
  showCornerActive?: boolean;
  iconCheck?: string;
}

export default function TagSelector(props: Props) {
  const {
    tags,
    value,
    onChange,
    textDefault = "text-[#737373]",
    showCornerActive = false,
    iconCheck,
  } = props;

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
                className={`relative h-[32px] px-4 rounded-[8px] border text-sm font-medium whitespace-nowrap transition shadow-xs ${
                  isActive
                    ? "border-[#EB5E25] text-[#EB5E25] bg-white"
                    : `border-[#E5E5E5] ${textDefault} bg-white hover:border-[#EB5E25]`
                }`}
              >
                {showCornerActive && isActive && (
                  <>
                    <span className="absolute top-0 left-0 w-0 h-0 border-t-[23px] border-t-[#EB5E25] border-r-[25px] border-r-transparent rounded-tl-[5px]" />
                    {iconCheck && (
                      <span className="absolute top-[4px] left-[4px]">
                        <Image src={iconCheck} alt="icon-check" width={9} height={6} />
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
    </div>
  );
}