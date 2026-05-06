'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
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

import SpinLoader from '@/components/loading/SpinLoader'
import PaginationCustom from '@/components/pagination/PaginationCustom'

import { blogMockDataNutrition } from './data'
import { Button } from '@/components/ui/button'

const unionVariants: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: 'easeOut' },
  },
}

const NutritionPages = () => {
  const locale = useLocale()
  const [showLoader, setShowLoader] = useState(false)
  const [pageReady, setPageReady] = useState(false)
  const searchParams = useSearchParams()
  const [currentPage, setCurrentPage] = useState(1)
  const router = useRouter();
  const { isAppWebView } = useAppWebView()

  const previewBlogs = blogMockDataNutrition.slice(1, 6)
  const moreBlogs = blogMockDataNutrition.slice(6)
  const remainingAfterFirst = moreBlogs.length - 6
  const totalPages =
    1 + (remainingAfterFirst > 0 ? Math.ceil(remainingAfterFirst / 12) : 0)

  const getCurrentPagedBlogs = () => {
    if (currentPage === 1) {
      return moreBlogs.slice(0, 6)
    }
    const offset = 6 + (currentPage - 2) * 12
    return moreBlogs.slice(offset, offset + 12)
  }
  const currentPagedBlogs = getCurrentPagedBlogs()
  const isFirstPage = currentPage === 1
  const moreRef = useRef<HTMLDivElement | null>(null)
  const containerRef = useRef(null)
  const [hasMounted, setHasMounted] = useState(false)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const unionY = useTransform(scrollYProgress, [0, 1], [0, 550])
  const unionOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  useEffect(() => {
    setHasMounted(true)
  }, [])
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
    const pathname = `/${locale}/nutrition/${slug}`
    return currentQuery ? `${pathname}?${currentQuery}` : pathname
  }
  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    if (page === 1) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      if (moreRef.current) {
        const yOffset = -100
        const targetY =
          moreRef.current.getBoundingClientRect().top + window.scrollY + yOffset
        window.scrollTo({ top: targetY, behavior: 'smooth' })
      }
    }
  }
  const handleBackToList = () => {
    sessionStorage.setItem('news_list_back_loading', '1');
    const listUrl = `/${locale}/media-news${currentQuery ? `?${currentQuery}` : ''}`;
    router.push(listUrl);
  };

  return (
    <>
      <div
        className={`w-full bg-gradient-to-l from-[#FFFFFF] to-[#F5FAFF] ${isAppWebView ? 'pb-[100px]' : 'mt-[64px] lg:mt-[100px]'}`}
        ref={containerRef}
      >
        <div className={`relative z-10 flex w-full flex-col lg:h-[400px]`}>
          <div
            className="relative flex h-[50%] w-full justify-center overflow-hidden"
            style={{
              aspectRatio: '1440 / 200',
              width: '100%',
            }}
          >
            <Button
              onClick={handleBackToList}
              className='md:hidden absolute top-4 p-[10px] left-4 flex items-center justify-center z-20 rounded-full border border-[#E5E5E5] bg-white/50 hover:bg-white'
            >
              <Image 
                src={appImages.iconBack}
                alt='icon-back'
                width={20}
                height={20}
              />
            </Button>
            <video
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            >
              <source src={appVideo.SkyVideo} type="video/mp4" />
            </video>
            <div className="pointer-events-none absolute bottom-0 z-0 w-full h-10 lg:h-24 bg-gradient-to-b from-transparent to-white" />
            <div className="pointer-events-none absolute bottom-0 z-10 h-3 w-full bg-gradient-to-t from-white via-white/5 to-white/0 lg:h-7" />
            <motion.div
              style={{ y: unionY, opacity: unionOpacity }}
              variants={unionVariants}
              initial="hidden"
              animate={hasMounted ? 'visible' : 'hidden'}
              className="absolute bottom-0 z-0 w-[50%] max-w-[670px] translate-y-0"
            >
              <Image
                src={appImages.titleNutritionPage}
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

        <AnimatePresence initial={false}>
          {isFirstPage && (
            <motion.div
              key="hero-preview"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              style={{ overflow: 'hidden' }}
            >
              <div className="flex w-full items-center justify-center pt-4 md:pt-10 lg:pt-20">
                <div className="blog-container flex flex-col gap-4 md:flex-row lg:gap-10">
                  <div className="hidden w-full md:w-[58.4%] lg:block">
                    <div className="flex flex-col rounded-[8px] border border-[#DEE4ED] shadow-md md:h-[736px]">
                      <Link
                        href={buildHref(
                          'bot-chien-trung-mon-an-quen-thuoc-gion-ngon-va-hap-dan-kho-cuong'
                        )}
                        className="cursor-pointer md:h-[80%]"
                      >
                        <Image
                          src={appImages.friedEggs}
                          alt="img-news-main"
                          className="rounded-[8px] object-cover"
                        />
                      </Link>

                      <div className="flex-1 rounded-b-[8px] bg-white p-4">
                        <Link
                          href={buildHref(
                            'bot-chien-trung-mon-an-quen-thuoc-gion-ngon-va-hap-dan-kho-cuong'
                          )}
                          className="line-clamp-1 cursor-pointer text-sm font-bold leading-5 text-[#0A0A0A] hover:text-[#EB5E25] lg:text-2xl lg:leading-8"
                        >
                          Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và Hấp
                          Dẫn Khó Cưỡng
                        </Link>
                        <p className="text-xs font-normal leading-4 text-[#737373] lg:text-sm lg:leading-5">
                          Bột chiên trứng là món ăn vặt quen thuộc được nhiều
                          người yêu thích nhờ lớp bột chiên vàng giòn bên ngoài,
                          mềm dẻo bên trong, kết hợp cùng trứng béo thơm và nước
                          chấm đậm đà.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid w-full grid-cols-1 gap-4 xs:grid-cols-2 lg:flex lg:w-[41.6%] lg:flex-col lg:gap-6">
                    <div className="col-span-1 block lg:hidden">
                      <div className="flex flex-col rounded-[8px] border border-[#DEE4ED] shadow-md lg:h-[736px]">
                        <Link
                          href={buildHref(
                            'bot-chien-trung-mon-an-quen-thuoc-gion-ngon-va-hap-dan-kho-cuong'
                          )}
                          className="cursor-pointer lg:h-[80%]"
                        >
                          <div className="relative aspect-[16/9] w-full">
                            <Image
                              src={appImages.friedEggsMobile}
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
                            href={buildHref(
                              'bot-chien-trung-mon-an-quen-thuoc-gion-ngon-va-hap-dan-kho-cuong'
                            )}
                            className="line-clamp-1 cursor-pointer text-sm font-bold leading-5 text-[#0A0A0A] hover:text-[#EB5E25] md:text-2xl md:leading-8"
                          >
                            Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và
                            Hấp Dẫn Khó Cưỡng
                          </Link>
                          <p className="line-clamp-4 text-xs leading-4 text-[#737373] xs:line-clamp-3 md:text-sm md:leading-5 lg:line-clamp-4">
                            Bột chiên trứng là món ăn vặt quen thuộc được nhiều
                            người yêu thích nhờ lớp bột chiên vàng giòn bên
                            ngoài, mềm dẻo bên trong, kết hợp cùng trứng béo
                            thơm và nước chấm đậm đà.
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
                        <div className="flex w-full flex-col overflow-hidden rounded-[8px] border border-[#DEE4ED] shadow-md lg:h-[128px] lg:transform-gpu lg:flex-row lg:transition-all lg:duration-300 lg:ease-out lg:hover:scale-[1.03] lg:hover:shadow-md">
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
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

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
                className={`grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-3 lg:gap-y-10'}`}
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
                          <h3 className="line-clamp-1 text-sm font-bold leading-5 text-[#0A0A0A] md:text-2xl md:leading-8">
                            {blog.title}
                          </h3>
                          <p className="sx:text-sm mt-2 line-clamp-2 text-xs leading-4 text-[#737373] xs:line-clamp-3 xs:leading-5">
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
          <Button 
            className='w-[225px] md:hidden bg-[#F5F5F5] shadow-xs mx-4 mb-4 px-2 py-4 flex gap-2 rounded-[8px] hover:bg-[#F5F5F5]'
            onClick={handleBackToList}
          >
            <Image 
              src={appImages.iconBack}
              alt='icon-back'
              width={16}
            height={16}
          />
          <p className='text-sm font-medium text-[#171717]'>Quay về danh sách bài viết</p>
        </Button>
      </div>
      <SpinLoader visible={showLoader} text="Mebifarm" />
    </>
  )
}

export default NutritionPages