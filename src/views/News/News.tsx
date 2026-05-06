'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { appImages, appVideo } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  Variants,
} from 'framer-motion'
import { useLocale } from 'next-intl'

import { Button } from '@/components/ui/button'
import SpinLoader from '@/components/loading/SpinLoader'
import PaginationCustom from '@/components/pagination/PaginationCustom'

import { blogMockData } from './data'

const unionVariants: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: 'easeOut' },
  },
}

const News = () => {
  const locale = useLocale()
  // const [showMore, setShowMore] = useState(false);
  const [showLoader, setShowLoader] = useState(false)
  const [pageReady, setPageReady] = useState(false)
  const searchParams = useSearchParams()
  const [currentPage, setCurrentPage] = useState(1)

  const { isAppWebView } = useAppWebView()

  const previewBlogs = blogMockData.slice(0, 5)
  const moreBlogs = blogMockData.slice(5)
  const totalPages = Math.ceil(moreBlogs.length / 6)
  const currentPagedBlogs = moreBlogs.slice(
    (currentPage - 1) * 6,
    currentPage * 6
  )
  const moreRef = useRef<HTMLDivElement | null>(null)

  const containerRef = useRef(null)
  const [hasMounted, setHasMounted] = useState(false)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const unionY = useTransform(scrollYProgress, [0, 1], [0, 250])
  const unionOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  useEffect(() => {
    setHasMounted(true)
  }, [])

  // const shouldShowAllBlogs = isAppWebView || showMore;
  useEffect(() => {
    if (typeof window === 'undefined') return

    const shouldShowBackLoader =
      isAppWebView && sessionStorage.getItem('news_list_back_loading') === '1'

    if (!shouldShowBackLoader) {
      setPageReady(true)
      return
    }

    setShowLoader(true)
    setPageReady(false)

    const timer = window.setTimeout(() => {
      setShowLoader(false)
      setPageReady(true)
      sessionStorage.removeItem('news_list_back_loading')
    }, 650)

    return () => window.clearTimeout(timer)
  }, [isAppWebView])

  const currentQuery = searchParams.toString()
  const buildHref = (slug: string) => {
    const pathname = `/${locale}/media-news/${slug}`
    return currentQuery ? `${pathname}?${currentQuery}` : pathname
  }

  // const smoothScrollTo = (targetY: number, duration = 1200) => {
  //     const startY = window.scrollY;
  //     const distance = targetY - startY;
  //     let startTime: number | null = null;

  //     const easeInOutCubic = (t: number) => {
  //         return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  //     };

  //     const step = (timestamp: number) => {
  //         if (!startTime) startTime = timestamp;

  //         const progress = Math.min((timestamp - startTime) / duration, 1);
  //         const easedProgress = easeInOutCubic(progress);

  //         window.scrollTo({
  //             top: startY + distance * easedProgress,
  //             behavior: "auto",
  //         });

  //         if (progress < 1) {
  //             window.requestAnimationFrame(step);
  //         }
  //     };

  //     window.requestAnimationFrame(step);
  // };

  // const handleShowMore = () => {
  //     setShowMore(true);

  //     setTimeout(() => {
  //         if (!moreRef.current) return;

  //         const yOffset = -60;
  //         const targetY =
  //             moreRef.current.getBoundingClientRect().top +
  //             window.scrollY +
  //             yOffset;

  //         smoothScrollTo(targetY, 1400);
  //     }, 120);
  // };
  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    if (moreRef.current) {
      const yOffset = -100
      const targetY =
        moreRef.current.getBoundingClientRect().top + window.scrollY + yOffset
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    }
  }

  return (
    <>
      <div
        className="w-full bg-gradient-to-l from-[#FFFFFF] to-[#F5FAFF]"
        ref={containerRef}
      >
        <div
          className={`relative z-10 flex w-full flex-col lg:h-[400px] ${!isAppWebView && 'mt-[64px] lg:mt-[100px]'}`}
        >
          <div
            className="relative flex h-[50%] w-full justify-center overflow-hidden"
            style={{
              aspectRatio: '1440 / 200',
              width: '100%',
            }}
          >
            <video
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            >
              <source src={appVideo.SkyVideo} type="video/mp4" />
            </video>

            <div className="pointer-events-none absolute bottom-0 z-10 h-3 w-full bg-gradient-to-t from-white via-white/5 to-white/0 lg:h-7" />
            <motion.div
              style={{ y: unionY, opacity: unionOpacity }}
              variants={unionVariants}
              initial="hidden"
              animate={hasMounted ? 'visible' : 'hidden'}
              className="absolute bottom-0 z-0 w-[30%] max-w-[402px] translate-y-0"
            >
              <Image
                src={appImages.titleNewsPage}
                alt="union"
                sizes="(max-width: 768px) 85vw, 70vw"
                priority
                className="h-auto w-full object-cover"
              />
            </motion.div>
          </div>

          <div
            className="relative z-20 max-h-48 w-full bg-no-repeat"
            style={{
              backgroundImage: `url(${appImages.bgMark.src})`,
              backgroundSize: '100% auto',
              backgroundPosition: 'top center',
              aspectRatio: '1440 / 200',
              height: 'auto',
            }}
          />
        </div>

        <div className="flex w-full items-center justify-center pt-4 md:pt-10 lg:pt-20">
          <div className="blog-container flex flex-col gap-4 md:flex-row lg:gap-10">
            <div className="hidden w-full md:w-[58.4%] lg:block">
              <div className="flex flex-col rounded-[8px] border border-[#DEE4ED] shadow-md md:h-[736px]">
                <Link
                  href={buildHref('qua-trung-cua-su-tu-te')}
                  className="cursor-pointer md:h-[80%]"
                >
                  <Image
                    src={appImages.meGauThuy}
                    alt="img-news-main"
                    className="rounded-[8px] object-cover"
                  />
                </Link>

                <div className="flex-1 rounded-[8px] bg-white p-4">
                  <Link
                    href={buildHref('qua-trung-cua-su-tu-te')}
                    className="cursor-pointer text-2xl font-bold text-[#0A0A0A] hover:text-[#EB5E25]"
                  >
                    Quả Trứng Của Sự Tử Tế
                  </Link>
                  <p className="text-sm font-normal text-[#737373]">
                    [Trích nội dung nguồn từ báo TheLEADER]
                  </p>
                  <span className="text-sm font-normal text-[#737373]">
                    Bà Lâm Thuý Ái, Tổng giám đốc Công ty CP Mebi Farm chọn quản
                    trị bằng sự tử tế của một người phụ nữ lo toan cho bữa cơm
                    gia đình.
                  </span>
                </div>
              </div>
            </div>

            <div className="grid w-full grid-cols-1 gap-4 xs:grid-cols-2 lg:flex lg:w-[41.6%] lg:flex-col lg:gap-6">
              <div className="col-span-1 block lg:hidden">
                <div className="flex flex-col rounded-[8px] border border-[#DEE4ED] shadow-lg lg:h-[736px]">
                  <Link
                    href={buildHref('qua-trung-cua-su-tu-te')}
                    className="cursor-pointer lg:h-[80%]"
                  >
                    <div className="relative aspect-[16/9] w-full">
                      <Image
                        src={appImages.eggBannerMobile}
                        alt="img-news-main"
                        className="rounded-t-[8px] object-cover"
                        priority
                        fill
                        sizes="40vw"
                      />
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col gap-1 rounded-b-[8px] bg-white p-4">
                    <Link
                      href={buildHref('qua-trung-cua-su-tu-te')}
                      className="cursor-pointer text-sm font-bold leading-5 text-[#0A0A0A] hover:text-[#EB5E25] md:text-2xl md:leading-8"
                    >
                      Quả Trứng Của Sự Tử Tế
                    </Link>
                    <p className="line-clamp-4 text-xs leading-4 text-[#737373] xs:line-clamp-3 md:text-sm md:leading-5 lg:line-clamp-4">
                      [Trích nội dung nguồn từ báo TheLEADER]
                      <br />
                      Bà Lâm Thuý Ái, Tổng giám đốc Công ty CP Mebi Farm chọn
                      quản trị bằng sự tử tế của một người phụ nữ lo toan cho
                      bữa cơm gia đình.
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
                  <div className="flex w-full flex-col overflow-hidden rounded-[8px] border border-[#DEE4ED] shadow-lg lg:h-[128px] lg:transform-gpu lg:flex-row lg:transition-all lg:duration-300 lg:ease-out lg:hover:scale-[1.03] lg:hover:shadow-lg">
                    <div className="relative aspect-[16/9] w-full lg:w-[40%]">
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        sizes="40vw"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex w-full flex-col gap-1 p-4 lg:w-[60%]">
                      <h3 className="truncate text-sm font-bold leading-5 text-[#0A0A0A] md:text-2xl md:leading-8 lg:text-sm lg:leading-5">
                        {blog.title}
                      </h3>
                      <p className="y-1 line-clamp-2 text-xs font-normal leading-4 text-[#737373] xs:line-clamp-3 md:text-sm md:leading-5">
                        {blog.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}

              {/* {!isAppWebView && !showMore && moreBlogs.length > 0 && (
                                <Button
                                    onClick={handleShowMore}
                                    className='w-full bg-transparent shadow-xs text-sm font-medium text-[#EB5E25] rounded-[8px] btn-hover-glow py-2 px-4 hover:bg-transparent border border-[#EB5E25]'
                                >
                                    Xem thêm
                                </Button>
                            )} */}
            </div>
          </div>
        </div>

        <div
          ref={moreRef}
          className="blog-container mt-4 pb-4 md:pb-10 lg:mt-10 lg:pb-20"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <div
                className={`grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-3 lg:gap-y-10 ${isAppWebView && 'mb-[100px] md:mb-0'}`}
              >
                {currentPagedBlogs.map((blog, index) => (
                  <motion.div
                    key={blog.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Link href={buildHref(blog.slug)} className="block w-full">
                      <div className="flex h-full w-full flex-col overflow-hidden rounded-[8px] border border-[#DEE4ED] bg-white shadow-md md:transform-gpu md:transition-all md:duration-300 md:ease-out md:hover:scale-[1.03] md:hover:shadow-md">
                        <div className="relative aspect-[16/9] w-full flex-none">
                          <Image
                            src={blog.image}
                            alt={blog.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 40vw"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col p-4">
                          <h3 className="line-clamp-1 text-sm font-bold text-[#0A0A0A] md:text-2xl">
                            {blog.title}
                          </h3>
                          <p className="mt-2 line-clamp-2 text-xs leading-4 text-[#737373] xs:line-clamp-3 md:text-sm md:leading-5">
                            {blog.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex w-full justify-center">
            <div className="flex w-full max-w-max items-center justify-center">
              <PaginationCustom
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          </div>
        </div>
      </div>
      <SpinLoader visible={showLoader} text="Mebifarm" />
    </>
  )
}

export default News
