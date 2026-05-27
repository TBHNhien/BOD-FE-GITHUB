"use client";
import { appImages } from "@/constants/appInfo";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel } from "swiper/modules";
import "swiper/css";

export const TAB_FAQ = [
  {
    key: "all",
    value: "Tất cả",
  },
  {
    key: "shipping",
    value: "Giao hàng",
  },
  {
    key: "returns",
    value: "Đổi trả",
  },
  {
    key: "product",
    value: "Sản phẩm",
  },
  {
    key: "payment",
    value: "Thanh toán",
  },
  {
    key: "other",
    value: "Khác",
  },
] as const;

export type TabKey = (typeof TAB_FAQ)[number]["key"];

interface Props {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
}

export default function FrequentlyAskedQuestionsCategory(props: Props) {
  const { activeTab, onChange } = props;

  const handleClickTag = (tab: TabKey) => {
    onChange(tab);
  };

  const renderTag = (tab: typeof TAB_FAQ[number]) => {
    const isActive = activeTab === tab.key;

    return (
      <button
        key={tab.key}
        onClick={() => handleClickTag(tab.key)}
        className={`relative flex items-center justify-center gap-2 px-4 h-[32px] rounded-[8px] border border-[#E5E5E5] font-medium whitespace-nowrap transition text-xs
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

        {tab.value}
      </button>
    );
  };

  return (
    <Swiper
      modules={[Mousewheel]}
      spaceBetween={8}
      slidesPerView="auto"
      grabCursor
      mousewheel={{
        forceToAxis: true,
        releaseOnEdges: true,
      }}
      className="w-full"
      breakpoints={{
        768: {
          spaceBetween: 8,
        },
        1280: {
          spaceBetween: 8,
        },
      }}
    >
      {TAB_FAQ.map((category) => (
        <SwiperSlide key={category.key} style={{ width: "auto" }}>
          {renderTag(category)}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}