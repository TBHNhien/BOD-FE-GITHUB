"use client";

import { Button } from '@/components/ui/button';
import { appImages, appVideo } from '@/constants/appInfo';
import { AnimatePresence, motion, useScroll, useTransform, Variants } from "framer-motion";
import { useLocale } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { blogMockData } from './data';
import { useAppWebView } from '@/hook/useAppWebView';
import SpinLoader from '@/components/loading/SpinLoader';

const unionVariants: Variants = {
    hidden: { opacity: 0, y: 48 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: 'easeOut' },
    },
}

const News = () => {
    const locale = useLocale();
    const [showMore, setShowMore] = useState(false);
    const [showLoader, setShowLoader] = useState(false);
    const [pageReady, setPageReady] = useState(false);
    const searchParams = useSearchParams();

    const { isAppWebView } = useAppWebView();

    const previewBlogs = blogMockData.slice(0, 5);
    const moreBlogs = blogMockData.slice(5);
    const moreRef = useRef<HTMLDivElement | null>(null);

    const containerRef = useRef(null);
    const [hasMounted, setHasMounted] = useState(false)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    });
    const unionY = useTransform(scrollYProgress, [0, 1], [0, 250])
    const unionOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
    useEffect(() => {
      setHasMounted(true)
    }, [])

    const shouldShowAllBlogs = isAppWebView || showMore;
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
        const pathname = `/${locale}/media-news/${slug}`;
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
            <div className='w-full bg-gradient-to-l from-[#FFFFFF] to-[#F5FAFF]' ref={containerRef}>
                <div className={`w-full relative z-10 lg:h-[400px] flex flex-col ${!isAppWebView && 'mt-[64px] lg:mt-[100px]'}`}>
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

                <div className='w-full py-5 md:pt-20 md:pb-5 flex items-center justify-center'>
                    <div className='blog-container flex flex-col md:flex-row gap-5'>
                        <div className='w-full md:w-[56.5%]'>
                            <div className='border border-[#DEE4ED] rounded-[8px] flex flex-col md:h-[736px] shadow-md'>
                                <Link
                                    href={buildHref("qua-trung-cua-su-tu-te")}
                                    className='md:h-[80%] cursor-pointer'
                                >
                                    <Image
                                        src={appImages.meGauThuy}
                                        alt='img-news-main'
                                        className="object-cover rounded-[8px]"
                                    />
                                </Link>

                                <div className='flex-1 bg-white p-4 rounded-[8px]'>
                                    <Link
                                        href={buildHref("qua-trung-cua-su-tu-te")}
                                        className='text-2xl font-bold text-[#0A0A0A] hover:text-[#EB5E25] cursor-pointer'
                                    >
                                        Quả Trứng Của Sự Tử Tế
                                    </Link>
                                    <p className='text-sm font-normal text-[#737373]'>
                                        [Trích nội dung nguồn từ báo TheLEADER]
                                    </p>
                                    <span className='text-sm font-normal text-[#737373]'>
                                        Bà Lâm Thuý Ái, Tổng giám đốc Công ty CP Mebi Farm chọn quản trị bằng sự tử tế của một người phụ nữ lo toan cho bữa cơm gia đình.
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className='w-full md:w-[43.5%] flex flex-col gap-5 md:gap-0 justify-between'>
                            {previewBlogs.map((blog) => (
                                <Link
                                    key={blog.id}
                                    href={buildHref(blog.slug)}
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
                                            <h3 className='text-sm font-bold text-[#0A0A0A] truncate'>
                                                {blog.title}
                                            </h3>
                                            <p className='text-sm my-1 font-normal text-[#737373] line-clamp-3'>
                                                {blog.description}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            ))}

                            {!isAppWebView && !showMore && moreBlogs.length > 0 && (
                                <Button
                                    onClick={handleShowMore}
                                    className='w-full bg-transparent shadow-xs text-sm font-medium text-[#EB5E25] rounded-[8px] btn-hover-glow py-2 px-4 hover:bg-transparent border border-[#EB5E25]'
                                >
                                    Xem thêm
                                </Button>
                            )}
                        </div>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {shouldShowAllBlogs && moreBlogs.length > 0 && (
                        <motion.div
                            ref={moreRef}
                            initial={isAppWebView ? false : { opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={isAppWebView ? undefined : { opacity: 0, y: 24 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="blog-container pb-5"
                        >
                            <div className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 ${isAppWebView && 'mb-[100px] md:mb-0'}`}>
                                {moreBlogs.map((blog, index) => (
                                    <motion.div
                                        key={blog.id}
                                        initial={isAppWebView ? false : { opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            duration: 0.35,
                                            delay: isAppWebView ? 0 : index * 0.08,
                                            ease: "easeOut",
                                        }}
                                    >
                                        <Link
                                            href={buildHref(blog.slug)}
                                            className="block w-full"
                                        >
                                            <div className="w-full flex flex-col border border-[#DEE4ED] shadow-md rounded-[8px] overflow-hidden md:transform-gpu md:transition-all md:duration-300 md:ease-out md:hover:scale-[1.03] md:hover:shadow-lg">
                                                <div className="w-full relative aspect-[16/9] flex-none bg-gray-100">
                                                    <Image
                                                        src={blog.image}
                                                        alt={blog.title}
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, 40vw"
                                                        className="object-cover"
                                                    />
                                                </div>

                                                <div className="flex flex-1 flex-col justify-center p-4 overflow-hidden">
                                                    <h3 className="text-sm leading-5 md:text-2xl md:leading-8 font-semibold text-[#0A0A0A] truncate">
                                                        {blog.title}
                                                    </h3>

                                                    <p className="mt-2 text-[14px] text-[#737373] line-clamp-3">
                                                        {blog.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <SpinLoader visible={showLoader} text="Mebifarm" />
        </>
    );
};

export default News;