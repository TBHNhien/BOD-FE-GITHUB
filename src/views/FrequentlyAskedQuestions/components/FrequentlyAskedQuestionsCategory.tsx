"use client";
import { appImages } from "@/constants/appInfo";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel } from "swiper/modules";
import "swiper/css";

interface TabItem {
  key: string;
  value: string;
}

interface Props {
  activeTab?: string;
  onChange: (tab: string) => void;
  tabs: TabItem[];
}

export default function FrequentlyAskedQuestionsCategory(props: Props) {
  const { activeTab, onChange, tabs } = props;

  const handleClickTag = (tab: string) => {
    onChange(tab);
  };

  const renderTag = (tab: TabItem) => {
    const isActive = activeTab === tab.key;
    return (
      <button
        key={tab.key}
        onClick={() => handleClickTag(tab.key)}
        className={`relative flex items-center justify-center gap-2 px-4 h-[32px] rounded-[8px] border border-[#E5E5E5] font-medium whitespace-nowrap transition text-xs
        ${
          isActive
            ? "border-[#EB5E25] text-[#EB5E25] bg-white"
            : "border-[#E5E5E5] bg-white text-[#737373] md:hover:border-[#EB5E25]"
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
      {tabs.map((category) => (
        <SwiperSlide key={category.key} style={{ width: "auto" }}>
          {renderTag(category)}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
