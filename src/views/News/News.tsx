'use client';

import SpinLoader from "@/components/loading/SpinLoader";
import { appImages } from "@/constants/appInfo";
import Image from "next/image";
import { useEffect, useState } from "react";
import { BlogItem, blogMockData } from "./data";
import Link from "next/link";
import { useLocale } from "next-intl";

const News = () => {
    const [showPageLoader, setShowPageLoader] = useState(true);
    const locale = useLocale();
    const [isExpanded, setIsExpanded] = useState(false)
    console.log({locale})
    useEffect(() => {
        const timer = setTimeout(() => {
          setShowPageLoader(false);
        }, 1000);
    
        return () => clearTimeout(timer);
      }, []);

      const NewsItem = ({ data }: { data: BlogItem }) => (
        <Link href={`/${locale}/media-news/${data.slug}`} className="group block">
            <div className="flex flex-col md:flex-row cursor-pointer overflow-hidden rounded-lg border border-[#DEE4ED] bg-white transition-all duration-500 hover:scale-[1.02] hover:shadow-xl">
                <div className="relative flex-shrink-0 overflow-hidden h-[200px] w-full md:h-[120px] md:w-[215px]">
                    <Image
                        src={data.image}
                        alt={data.title}
                        fill
                        className="object-cover"
                    />
                </div>
    
                <div className="flex flex-1 flex-col justify-center p-4">
                    <h4 className="text-sm leading-5 font-bold text-[#0A0A0A] line-clamp-1">
                        {data.title}
                    </h4>
                    <p className="mt-1 text-sm leading-5 text-[#737373] line-clamp-4 md:line-clamp-3">
                        {data.description}
                    </p>
                </div>
            </div>
        </Link>
    )

    return (
        <>
            <div className='bg-gradient-to-r from-[#F5FAFF] to-[#FFFFFF] flex flex-col pb-5 w-full pt-[64px] xl:pt-[100px]'>
                <div className="w-full h-[449px] bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url(${appImages.headerBanner.src})`
                    }}
                />
                <div className='container-page py-3 flex flex-col gap-2'>
                <div className="md:py-20">
                <div className="flex flex-col gap-4 md:gap-10 lg:flex-row">
                    <div className="w-full lg:w-1/2">
                        <Link href={`/${locale}/media-news/`} className="group block">
                            <div className="group cursor-pointer overflow-hidden rounded-[8px] border border-[#DEE4ED] bg-white shadow-md transition-all duration-500 hover:scale-[1.02] hover:shadow-xl">
                                <div className="relative aspect-square w-full overflow-hidden">
                                    <Image
                                    src={appImages.meGauThuy}
                                    alt="Quả trứng của sự tử tế"
                                    fill
                                    className="object-cover"
                                    />
                                </div>

                                <div className="px-4 py-6">
                                    <h3 className="mb-2 text-2xl font-bold leading-8 text-[#0A0A0A]">
                                    Quả Trứng Của Sự Tử Tế
                                    </h3>
                                    <p className="text-sm leading-5 text-[#737373] line-clamp-4 md:line-clamp-3">
                                    [Trích nội dung nguồn từ báo TheLEADER] <br />
                                    Bà Lâm Thuý Ái, Tổng giám đốc Công ty CP Mebi Farm chọn quản trị bằng sự tử 
                                    tế của một người phụ nữ lo toan cho bữa cơm gia đình.
                                    </p>
                                </div>
                            </div>
                        </Link>
                    </div>

                    <div className="flex w-full flex-col gap-4 lg:w-1/2">
                        <div className="flex flex-col gap-4">
                        {blogMockData.slice(0, 5).map((item) => (
                            <NewsItem key={item.id} data={item} />
                        ))}
                        </div>

                        {!isExpanded && (
                        <button
                            onClick={() => setIsExpanded(true)}
                            className="w-full rounded-md border border-[#F26522] py-2 text-[#F26522] transition-all hover:bg-[#FFF8F5] hover:text-[#FE7B2A]"
                        >
                            Xem thêm
                        </button>
                        )}
                    </div>
                    </div>

                    {isExpanded && (
                    <div className="mt-4 grid grid-cols-1 gap-4 duration-300 animate-in fade-in lg:grid-cols-2">
                        {blogMockData.slice(5, 20).map((item) => (
                        <NewsItem key={item.id} data={item} />
                        ))}
                    </div>
                    )}
                </div>
                </div>
            </div>
            <SpinLoader visible={showPageLoader} text='Pinky Egg'/>
        </>
    )
}

export default News