'use client';
import { Button } from '@/components/ui/button';
import { appImages, appVideo } from '@/constants/appInfo';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import { blogMockData } from './data';
import { useLocale } from 'next-intl';

const News = () => {
    const locale = useLocale();
    return (
        <div className='w-full'>
            <div className='w-full relative z-10 h-[200px] md:h-[400px] flex flex-col mt-[64px] md:mt-[100px]'>
                <div className='w-full h-[45%] relative overflow-hidden'>
                    <video
                        className='w-full h-full object-cover'
                        autoPlay
                        muted
                        loop
                        playsInline
                    >
                        <source src={appVideo.SkyVideo} type="video/mp4" />
                    </video>
                    <div className="via-white/5 pointer-events-none absolute bottom-0 z-30 h-[30px] w-full bg-gradient-to-t from-white to-white/0" />
                </div>
                <div className='absolute top-1/2 left-1/2 w-[310px] md:w-[1048px] z-10 h-[32px] md:h-[109px] -translate-x-1/2 -translate-y-[150%] md:-translate-y-[118%]'>
                    <Image 
                        src={appImages.titleNews}
                        alt="union"
                        fill
                        sizes="100vw"
                    />
                </div>

                <div 
                    className='w-full relative z-20 h-[55%] bg-cover bg-center md:bg-top'
                    style={{
                        backgroundImage: `url(${appImages.bgMark.src})`,
                    }}    
                />
            </div>
            <div className='w-full py-5 md:py-20 flex items-center justify-center bg-[#FEFEFF]'>
                <div className='blog-container flex flex-col md:flex-row gap-5'>
                    <div className='w-full md:w-[56.5%]'>
                        <div className='border border-[#DEE4ED] rounded-[8px] flex flex-col md:h-[736px] shadow-md'>
                            <Link
                                href={`/${locale}/media-news/qua-trung-cua-su-tu-te`} 
                                className='md:h-[80%] cursor-pointer'
                            >
                                <Image 
                                    src={appImages.meGauThuy}
                                    alt='img-news-main'
                                    className="object-cover rounded-[8px]"
                                />
                            </Link>
                            <div className='flex-1 bg-white p-4 rounded-[8px]'>
                                <Link href={`/${locale}/media-news/qua-trung-cua-su-tu-te`}  className='text-2xl font-bold text-[#0A0A0A] hover:text-[#EB5E25] cursor-pointer'>Quả Trứng Của Sự Tử Tế</Link>
                                <p className='text-sm font-normal text-[#737373]'>[Trích nội dung nguồn từ báo TheLEADER]</p>
                                <span className='text-sm font-normal text-[#737373]'>Bà Lâm Thuý Ái, Tổng giám đốc Công ty CP Mebi Farm chọn quản trị bằng sự tử tế của một người phụ nữ lo toan cho bữa cơm gia đình.</span>
                            </div>
                        </div>
                    </div>
                    <div className='w-full md:w-[43.5%] flex flex-col gap-5 md:gap-0 justify-between'>
                        {blogMockData.map((blog) => (
                            <Link 
                                href={`/${locale}/media-news/${blog.slug}`}
                                className="block w-full"
                            >
                                <div className="w-full flex flex-col md:flex-row md:h-[120px] border border-[#DEE4ED] shadow-md rounded-[8px] overflow-hidden md:transform-gpu md:transition-all md:duration-300 md:ease-out md:hover:scale-[1.03] md:hover:shadow-lg">
                                    <div className="w-full md:w-[40%] h-[192.94px] md:h-[120px] relative">
                                        <Image 
                                            src={blog.image}
                                            alt={blog.title}
                                            fill
                                            sizes="40vw"
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className='w-full md:w-[60%] p-4'>
                                        <h3 className='text-sm font-bold text-[#0A0A0A] truncate'>{blog.title}</h3>
                                        <p className='text-sm my-1 font-normal text-[#737373] line-clamp-3'>
                                            {blog.description}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                        <Button className='w-full hidden bg-transparent shadow-xs text-sm font-medium text-[#EB5E25] rounded-[8px] btn-hover-glow py-2 px-4 hover:bg-transparent border border-[#EB5E25]'>
                            Xem thêm
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default News