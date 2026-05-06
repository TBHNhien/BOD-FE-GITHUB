"use client";

import SpinLoader from '@/components/loading/SpinLoader';
import { appImages, appVideo } from '@/constants/appInfo';
import { useAppWebView } from '@/hook/useAppWebView';
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { useLocale } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { blogMockData } from './data';
import { blogMockDataNutrition } from '../Nutrition/data';

const unionVariants: Variants = {
    hidden: { opacity: 0, y: 48 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: 'easeOut' },
    },
}

const MediaNews = () => {
    const locale = useLocale();
    const [showMore, setShowMore] = useState(false);
    const [showLoader, setShowLoader] = useState(false);
    const [pageReady, setPageReady] = useState(false);
    const searchParams = useSearchParams();

    const { isAppWebView } = useAppWebView();

    const previewBlogs = blogMockData.slice(0, 5);
    const previewBlogsNutrition = blogMockDataNutrition.slice(1, 6);
    
    const moreRef = useRef<HTMLDivElement | null>(null);

    const [hasMounted, setHasMounted] = useState(false)
    const { scrollYProgress } = useScroll({
        target: moreRef,
        offset: ['start start', 'end start'],
    })
    const unionY = useTransform(scrollYProgress, [0, 1], [0, 550])
    const unionOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
    
    useEffect(() => {
      setHasMounted(true)
    }, [])

    useEffect(() => {
        if (typeof window === 'undefined') 
            return;

        const shouldShowBackLoader = isAppWebView && sessionStorage.getItem('news_list_back_loading') === '1';

        if (!shouldShowBackLoader) {
            setPageReady(true);
            return;
        }

        setShowLoader(true);
        setPageReady(false);

        const timer = window.setTimeout(() => {
            setShowLoader(false);
            setPageReady(true);
            sessionStorage.removeItem('news_list_back_loading');
        }, 650);

        return () => window.clearTimeout(timer);
    }, [isAppWebView]);

    const currentQuery = searchParams.toString();
    const buildHref = (slug: string) => {
        const pathname = `/${locale}/news/${slug}`;
        return currentQuery ? `${pathname}?${currentQuery}` : pathname;
    };
    const buildHrefNutrition = (slug: string) => {
        const pathname = `/${locale}/nutrition/${slug}`;
        return currentQuery ? `${pathname}?${currentQuery}` : pathname;
    };

    const smoothScrollTo = (targetY: number, duration = 1200) => {
        const startY = window.scrollY;
        const distance = targetY - startY;
        let startTime: number | null = null;

        const easeInOutCubic = (t: number) => {
            return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        };

        const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;

            const progress = Math.min((timestamp - startTime) / duration, 1);
            const easedProgress = easeInOutCubic(progress);

            window.scrollTo({
                top: startY + distance * easedProgress,
                behavior: "auto",
            });

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };

        window.requestAnimationFrame(step);
    };

    const handleShowMore = () => {
        setShowMore(true);

        setTimeout(() => {
            if (!moreRef.current) return;

            const yOffset = -60;
            const targetY =
                moreRef.current.getBoundingClientRect().top +
                window.scrollY +
                yOffset;

            smoothScrollTo(targetY, 1400);
        }, 120);
    };

    return (
        <>
            <div className={`w-full bg-gradient-to-l from-[#FFFFFF] to-[#F5FAFF]  ${isAppWebView ? 'pb-[100px]' : 'mt-[64px] lg:mt-[100px]'}`}>
                <div className={`w-full relative z-10 lg:h-[400px] flex flex-col`}>
                    <div className='w-full h-[50%] relative overflow-hidden justify-center flex'
                        style={{
                            aspectRatio: '1440 / 200', 
                            width: '100%'
                        }}
                    >
                        <video
                            className='absolute inset-0 w-full h-full object-cover'
                            autoPlay
                            muted
                            loop
                            playsInline
                        >
                            <source src={appVideo.SkyVideo} type="video/mp4" />
                        </video>
                        <div className="pointer-events-none absolute bottom-0 z-0 w-full h-10 lg:h-24 bg-gradient-to-b from-transparent to-white" />
                        <div className="via-white/5 pointer-events-none absolute bottom-0 z-10 h-3 lg:h-7 w-full bg-gradient-to-t from-white to-white/0" />
                        <motion.div 
                            style={{ y: unionY, opacity: unionOpacity }} 
                            variants={unionVariants}
                            initial="hidden"
                            animate={hasMounted ? 'visible' : 'hidden'}
                            className='absolute bottom-0 z-0 translate-y-0 w-[70%] max-w-[800px]'>
                            <Image
                                src={appImages.titleNews}
                                alt="union"
                                sizes="(max-width: 768px) 85vw, 70vw"
                                priority
                                className="w-full h-auto object-cover"
                            />
                        </motion.div>                            

                    </div>

                    <div
                        className='w-full relative z-20 bg-no-repeat max-h-48'
                        style={{
                            backgroundImage: `url(${appImages.bgMark.src})`,
                            backgroundSize: '100% auto',
                            backgroundPosition: 'top center',
                            aspectRatio: '1440 / 200',
                            height: 'auto'
                        }}
                    />
                </div>
                
                <div className='flex flex-col gap-4 mt-4 md:mt-10 xl:mt-20'>
                    <div className='flex justify-between items-center blog-container'>
                        <div
                            className="whitespace-pre-line lg:whitespace-normal inline-block border-b-[4px] lg:border-b-[8px] border-[#FF4900] bg-gradient-to-t from-[#FF4900] to-[#FF804D] bg-clip-text pb-1 lg:pb-4 text-[24px] leading-[32px] font-bold text-transparent lg:text-[38px] lg:leading-[46px]"    
                        >
                            Tin Tức
                        </div>
                        <Link 
                            className='px-2 py-4 flex items-center justify-center bg-white border border-[#EB5E25] rounded-[8px] cursor-pointer h-[40px] text-sm font-medium text-[#EB5E25]'
                            href={`/${locale}/news`}
                        >
                            Xem tất cả
                        </Link>
                    </div>
                    <div className='w-full flex items-center justify-center'>
                        <div className='blog-container flex flex-col lg:flex-row gap-4 lg:gap-10 items-center'>
                            <div className='w-full lg:w-[58.4%] hidden lg:block'>
                                <div className='border border-[#DEE4ED] rounded-[8px] flex flex-col lg:h-[736px] shadow-lg'>
                                    <Link
                                        href={buildHref("qua-trung-cua-su-tu-te")}
                                        className='lg:h-[80%] cursor-pointer'
                                    >
                                        <Image
                                            src={appImages.meGauThuy}
                                            alt='img-news-main'
                                            className="object-cover rounded-t-[8px]"
                                            priority
                                        />      
                                    </Link>

                                    <div className='flex flex-col flex-1 bg-white p-4 rounded-b-[8px] gap-1'>
                                        <Link
                                            href={buildHref("qua-trung-cua-su-tu-te")}
                                            className='text-sm leading-5 lg:text-2xl lg:leading-8 font-bold text-[#0A0A0A] hover:text-[#EB5E25] cursor-pointer'
                                        >
                                            Quả Trứng Của Sự Tử Tế
                                        </Link>
                                        <p className='text-xs leading-4 lg:text-sm lg:leading-5 text-[#737373]'>
                                            [Trích nội dung nguồn từ báo TheLEADER]<br/>
                                            Bà Lâm Thuý Ái, Tổng giám đốc Công ty CP Mebi Farm chọn quản trị bằng sự tử tế của một người phụ nữ lo toan cho bữa cơm gia đình.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className='w-full lg:w-[41.6%] grid grid-cols-1 xs:grid-cols-2 lg:flex lg:flex-col gap-4 lg:gap-6'>
                                <div className='col-span-1 block lg:hidden'>
                                    <div className='border border-[#DEE4ED] rounded-[8px] flex flex-col lg:h-[736px] shadow-lg'>
                                        <Link
                                            href={buildHref("qua-trung-cua-su-tu-te")}
                                            className='lg:h-[80%] cursor-pointer'
                                        >
                                            <div className="w-full aspect-[16/9] relative">
                                                <Image
                                                    src={appImages.eggBannerMobile}
                                                    alt='img-news-main'
                                                    className="object-cover rounded-t-[8px]"
                                                    priority
                                                    fill
                                                    sizes="40vw"
                                                />      
                                            </div>
                                        </Link>

                                        <div className='flex flex-col flex-1 bg-white p-4 rounded-b-[8px] gap-1'>
                                            <Link
                                                href={buildHref("qua-trung-cua-su-tu-te")}
                                                className='text-sm leading-5 md:text-2xl md:leading-8 font-bold text-[#0A0A0A] hover:text-[#EB5E25] cursor-pointer'
                                            >
                                                Quả Trứng Của Sự Tử Tế
                                            </Link>
                                            <p className='text-xs leading-4 md:text-sm md:leading-5 text-[#737373] line-clamp-4 xs:line-clamp-3 lg:line-clamp-4'>
                                                [Trích nội dung nguồn từ báo TheLEADER]<br/>
                                                Bà Lâm Thuý Ái, Tổng giám đốc Công ty CP Mebi Farm chọn quản trị bằng sự tử tế của một người phụ nữ lo toan cho bữa cơm gia đình.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                {previewBlogs.map((blog) => (
                                    <Link
                                        key={blog.id}
                                        href={buildHref(blog.slug)}
                                        className="block w-full"
                                    >
                                        <div className="w-full flex flex-col lg:flex-row lg:h-[128px] border border-[#DEE4ED] shadow-lg rounded-[8px] overflow-hidden lg:transform-gpu lg:transition-all lg:duration-300 lg:ease-out lg:hover:scale-[1.03] lg:hover:shadow-lg">
                                            <div className="w-full lg:w-[40%] aspect-[16/9] relative">
                                                <Image
                                                    src={blog.image}
                                                    alt={blog.title}
                                                    fill
                                                    sizes="40vw"
                                                    className="object-cover"
                                                />
                                            </div>

                                            <div className='flex flex-col w-full lg:w-[60%] p-4 gap-1'>
                                                <h3 className='text-sm leading-5 md:text-2xl md:leading-8 lg:text-sm lg:leading-5 font-bold text-[#0A0A0A] truncate'>
                                                    {blog.title}
                                                </h3>
                                                <p className='text-xs leading-4 md:text-sm md:leading-5 y-1 font-normal text-[#737373] line-clamp-2 xs:line-clamp-3'>
                                                    {blog.description}
                                                </p>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Nutrition */}
                <div className='flex flex-col gap-4 mt-4 md:mt-7 xl:mt-10 pb-4 md:pb-10 lg:pb-20'>
                    <div className='flex justify-between items-center blog-container'>
                        <div
                            className="whitespace-pre-line lg:whitespace-normal inline-block border-b-[4px] lg:border-b-[8px] border-[#FF4900] bg-gradient-to-t from-[#FF4900] to-[#FF804D] bg-clip-text pb-1 lg:pb-4 text-[24px] leading-[32px] font-bold text-transparent lg:text-[38px] lg:leading-[46px]"    
                        >
                            Dinh Dưỡng
                        </div>
                        <Link 
                            className='px-2 py-4 flex items-center justify-center bg-white border border-[#EB5E25] rounded-[8px] cursor-pointer h-[40px] text-sm font-medium text-[#EB5E25]'
                            href={`/${locale}/nutrition`}
                        >
                            Xem tất cả
                        </Link>
                    </div>
                    <div className='w-full flex items-center justify-center'>
                        <div className='blog-container flex flex-col lg:flex-row gap-4 lg:gap-10 items-center'>
                            <div className='w-full lg:w-[58.4%] hidden lg:block'>
                                <div className='border border-[#DEE4ED] rounded-[8px] flex flex-col lg:h-[736px] shadow-lg'>
                                    <Link
                                        href={buildHrefNutrition("bot-chien-trung-mon-an-quen-thuoc-gion-ngon-va-hap-dan-kho-cuong")}
                                        className='lg:h-[80%] cursor-pointer'
                                    >
                                        <Image
                                            src={appImages.friedEggs}
                                            alt='img-news-main'
                                            className="object-cover rounded-t-[8px]"
                                        />      
                                    </Link>

                                    <div className='flex flex-col flex-1 bg-white p-4 rounded-b-[8px] gap-1'>
                                        <Link
                                            href={buildHrefNutrition("bot-chien-trung-mon-an-quen-thuoc-gion-ngon-va-hap-dan-kho-cuong")}
                                            className='text-sm leading-5 lg:text-2xl lg:leading-8 font-bold text-[#0A0A0A] hover:text-[#EB5E25] cursor-pointer line-clamp-1'
                                        >
                                            Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và Hấp Dẫn Khó Cưỡng
                                        </Link>
                                        <p className='text-xs leading-4 lg:text-sm lg:leading-5 font-normal text-[#737373]'>
                                            Bột chiên trứng là món ăn vặt quen thuộc được nhiều người yêu thích nhờ lớp bột chiên vàng giòn bên ngoài, mềm dẻo bên trong, kết hợp cùng trứng béo thơm và nước chấm đậm đà.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className='w-full lg:w-[41.6%] grid grid-cols-1 xs:grid-cols-2 lg:flex lg:flex-col gap-4 lg:gap-6'>
                                <div className='col-span-1 block lg:hidden'>
                                    <div className='border border-[#DEE4ED] rounded-[8px] flex flex-col lg:h-[736px] shadow-lg'>
                                        <Link
                                            href={buildHrefNutrition("bot-chien-trung-mon-an-quen-thuoc-gion-ngon-va-hap-dan-kho-cuong")}
                                            className='lg:h-[80%] cursor-pointer'
                                        >
                                            <div className="w-full aspect-[16/9] relative">
                                                <Image
                                                    src={appImages.friedEggsMobile}
                                                    alt='img-news-main'
                                                    className="object-cover rounded-t-[8px]"
                                                    fill
                                                    sizes="40vw"
                                                    quality={50}
                                                />      
                                            </div>
                                        </Link>

                                        <div className='flex flex-col flex-1 bg-white p-4 rounded-b-[8px]'>
                                            <Link
                                                href={buildHrefNutrition("bot-chien-trung-mon-an-quen-thuoc-gion-ngon-va-hap-dan-kho-cuong")}
                                                className='text-sm leading-5 md:text-2xl md:leading-8 font-bold text-[#0A0A0A] hover:text-[#EB5E25] cursor-pointer line-clamp-1'
                                            >
                                                Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và Hấp Dẫn Khó Cưỡng
                                            </Link>
                                            <p className='text-xs leading-4 md:text-sm md:leading-5 text-[#737373] line-clamp-4 xs:line-clamp-3 lg:line-clamp-4'>
                                                Bột chiên trứng là món ăn vặt quen thuộc được nhiều người yêu thích nhờ lớp bột chiên vàng giòn bên ngoài, mềm dẻo bên trong, kết hợp cùng trứng béo thơm và nước chấm đậm đà.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                {previewBlogsNutrition.map((blog) => (
                                    <Link
                                        key={blog.id}
                                        href={buildHrefNutrition(blog.slug)}
                                        className="block w-full"
                                    >
                                        <div className="w-full flex flex-col lg:flex-row lg:h-[128px] border border-[#DEE4ED] shadow-lg rounded-[8px] overflow-hidden lg:transform-gpu lg:transition-all lg:duration-300 lg:ease-out lg:hover:scale-[1.03] lg:hover:shadow-lg">
                                            <div className="w-full lg:w-[40%] aspect-[16/9] relative">
                                                <Image
                                                    src={blog.image}
                                                    alt={blog.title}
                                                    fill
                                                    sizes="40vw"
                                                    className="object-cover"
                                                />
                                            </div>

                                            <div className='w-full lg:w-[60%] p-4'>
                                                <h3 className='ttext-sm leading-5 md:text-2xl md:leading-8 lg:text-sm lg:leading-5 font-bold text-[#0A0A0A] truncate'>
                                                    {blog.title}
                                                </h3>
                                                <p className='text-xs leading-4 md:text-sm md:leading-5 y-1 font-normal text-[#737373] line-clamp-2 xs:line-clamp-3'>
                                                    {blog.description}
                                                </p>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <SpinLoader visible={showLoader} text="Mebifarm" />
        </>
    );
};

export default MediaNews;