"use client";
import { appImages, TAGS } from "@/constants/appInfo";
import Image from "next/image";
import { useEffect, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel } from "swiper/modules";
import "swiper/css";
import { useGetApiCategoryQuery } from "@/services/category";

interface Props {
  onChangeCategory?: (id: number, slug: string) => void;
}

export default function ProductTags(props: Props) {
  const { 
    onChangeCategory
  } = props;
  const [active, setActive] = useState<number | null>(null);
  const { data: response } = useGetApiCategoryQuery();

  const dataCategories = response?.data?.items ?? [];

  const categories = [
    {
      id: 0,
      name: "Tất cả",
      slug: "tat-ca"
    },
    ...dataCategories,
  ];

  useEffect(() => {
    if(response?.data?.items?.length && active === null) {
      setActive(0);
      onChangeCategory?.(0, 'tat-ca')
    }
  }, [response, active])

  const handleClickTag = (id: number, slug: string) => {
    setActive(id);
    onChangeCategory?.(id, slug)
  }

  const renderTag = (category: any) => {
    const isActive = active === category.id;

    return (
      <button
        key={category.id}
        onClick={() => handleClickTag(category.id, category.slug)}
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

        {category.name}
      </button>
    );
  };
  if(!dataCategories.length)
    return null;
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
      {categories.map((category: any) => (
        <SwiperSlide key={category.id} style={{ width: "auto" }}>
          {renderTag(category)}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}