'use client';

import SpinLoader from "@/components/loading/SpinLoader";
import { appImages } from "@/constants/appInfo";
import Image from "next/image";
import { useEffect, useState } from "react";
import { blogMockData } from "./data";
import Link from "next/link";
import { useLocale } from "next-intl";

const News = () => {
    const [showPageLoader, setShowPageLoader] = useState(true);
    const locale = useLocale();
    console.log({locale})
    useEffect(() => {
        const timer = setTimeout(() => {
          setShowPageLoader(false);
        }, 1000);
    
        return () => clearTimeout(timer);
      }, []);
    return (
        <>
            <div className='bg-[#FFF8F5] flex flex-col pb-5 w-full pt-[64px] xl:pt-[100px]'>
                <div className="w-full h-[449px] bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url(${appImages.headerBanner.src})`
                    }}
                />
                <div className='container-page py-3 flex flex-col gap-2'>
                    <div className="w-full p-[52px] flex flex-col items-center justify-center">
                        <h3 className="text-[60px] font-bold text-[#0A0A0A]">TRUYỀN THÔNG VÀ TIN TỨC</h3>
                    </div>
                    <div className="w-full bg-[#FFF8F5] flex flex-col items-center">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                            {blogMockData.map((item) => (
                                <Link href={`/${locale}/media-news/${item.slug}`} key={item.id} className="block">
                                    <div className="bg-white rounded-[8px] overflow-hidden border-b-[4px] border-[#EB5E25] flex flex-col h-[410px] cursor-pointer transform-gpu will-change-transform transition-transform duration-300 ease-out hover:scale-[1.02]">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            className="h-[220px] w-full object-cover"
                                        />
                                        <div className="flex-1 p-4 flex flex-col">
                                            <h3 className="text-base font-bold text-[#0A0A0A] transition-colors duration-300 line-clamp-2">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm text-[#737373] font-normal mt-2 line-clamp-4">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        <button 
                            className="bg-[#EB5E25] my-5 rounded-[8px] text-sm font-medium text-[#FAFAFA] flex items-center justify-center py-2 px-4 cursor-pointer btn-hover-glow"
                        >
                            Xem Thêm
                        </button>
                    </div>
                    <div className="w-full h-[799px] bg-white p-6 flex flex-col">
                        <div className="p-6 w-full flex flex-col items-center justify-center">
                            <h3 className="text-5xl font-bold text-[#EB5E25]">BÁO CHÍ NÓI GÌ VỀ CHÚNG TÔI</h3>
                        </div>
                        <div className="w-full flex justify-between gap-8">
                            <div className="w-[50%] h-full flex flex-col">
                                <Link 
                                    href={`/${locale}/vcci-dong-bang-song-cuu-long-tham-va-lam-viec-tai-mebifarm`}
                                    className=""
                                >
                                    <div className="cursor-pointer transform-gpu will-change-transform transition-transform duration-300 ease-out hover:scale-[1.02]">
                                        <Image 
                                            src={appImages.blog1Container1}
                                            alt="img-blog"
                                            className="w-full h-[378px] rounded-[8px]"
                                        />
                                    </div>
                                </Link>
                                <Link
                                    href={`/${locale}/vcci-dong-bang-song-cuu-long-tham-va-lam-viec-tai-mebifarm`}
                                >
                                    <h3 className="text-3xl mr-pointer hover:text-[#EB5E25] mt-3 cursor-pointer font-bold text-[#0A0A0A]">VCCI ĐỒNG BẰNG SÔNG CỬU LONG THĂM VÀ LÀM VIỆC TẠI MEBI FARM</h3>
                                </Link>
                                <p className="text-xl font-normal text-[#737373]">VCCI Đồng bằng sông Cửu Long thăm và làm việc tại Mebi Farm: Kết nối cộng đồng doanh nghiệp...</p>
                            </div>

                            <div className="w-[50%] flex flex-col gap-5 h-full">
                                <div className="w-full flex gap-3 justify-between border-b pb-3">
                                    <div className="w-[50%] h-full">
                                        <Image 
                                            src={appImages.sayAbout1}
                                            alt="img-blog"
                                            className="h-[185px] cursor-pointer rounded-[8px] transition-transform duration-200 hover:scale-[1.02]"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-2xl hover:text-[#EB5E25] cursor-pointer font-bold text-[#0A0A0A] leading-8 line-clamp-3">An toàn thực phẩm học đường: Khi chất lượng bữa ăn cần được đặt lên hàng đầu</h3>
                                    </div>
                                </div>
                                <div className="w-full flex gap-3 justify-between border-b pb-3">
                                    <div className="w-[50%] h-full">
                                        <Image 
                                            src={appImages.bannr71}
                                            alt="img-blog"
                                            className="h-[185px] cursor-pointer rounded-[8px] transition-transform duration-200 hover:scale-[1.02]"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-2xl hover:text-[#EB5E25] cursor-pointer font-bold text-[#0A0A0A] leading-8 line-clamp-3">Làm ra thực phẩm sạch là bổn phận nhà sản xuất</h3>
                                    </div>
                                </div>
                                <div className="w-full flex gap-3 justify-between">
                                    <div className="w-[50%] h-full">
                                        <Image 
                                            src={appImages.sayAbout2}
                                            alt="img-blog"
                                            className="h-[185px] cursor-pointer rounded-[8px] transition-transform duration-200 hover:scale-[1.02]"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-2xl hover:text-[#EB5E25] cursor-pointer font-bold text-[#0A0A0A] leading-8 line-clamp-3">Mebi Farm được vinh danh doanh nghiệp xanh TP. HCM 2025 – Khẳng định giá trị ” Real Farm – Real Food” vì cộng đồng bền vững</h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full py-6 px-20 flex flex-col">
                        <div className="w-full h-[108px] p-6 flex justify-center items-center">
                            <h3 className="font-bold text-5xl text-[#EB5E25]">THƯ VIỆN VÀ TRUYỀN THÔNG</h3>
                        </div>
                        <div className="w-full h-full flex gap-5 justify-between">
                            <div className="flex items-center justify-center py-8">
                                <Image 
                                    src={appImages.gallery1}
                                    alt="img-gallery"
                                    className="w-full h-[501px]"
                                />
                            </div>
                            <div className="flex flex-col gap-5 items-start">
                                <Image 
                                    src={appImages.gallery2}
                                    alt="img-gallery-2"
                                    className="w-full h-[219px]"
                                />
                                <Image 
                                    src={appImages.gallery3}
                                    alt="img-gallery-2"
                                    className="w-full h-[219px]"
                                />
                            </div>
                            <div className="flex flex-col justify-between">
                                <Image 
                                    src={appImages.gallery4}
                                    alt="img-gallery-2"
                                    className="w-full h-[267.5px]"
                                />
                                <Image 
                                    src={appImages.gallery5}
                                    alt="img-gallery-2"
                                    className="w-full h-[267.5px]"
                                />
                            </div>
                            <div className="flex flex-col gap-5 items-start">
                                <Image 
                                    src={appImages.gallery6}
                                    alt="img-gallery-2"
                                    className="w-full h-[219px]"
                                />
                                <Image 
                                    src={appImages.gallery7}
                                    alt="img-gallery-2"
                                    className="w-full h-[219px]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <SpinLoader visible={showPageLoader} text='Pinky Egg'/>
        </>
    )
}

export default News