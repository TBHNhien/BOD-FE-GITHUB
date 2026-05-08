'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { appImages, appVideo } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { motion, useScroll, useTransform, Variants } from 'framer-motion'
import { useLocale } from 'next-intl'

import SpinLoader from '@/components/loading/SpinLoader'

import { blogMockDataNutrition } from '../Nutrition/data'
import { blogMockData } from '../News/data'

const unionVariants: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: 'easeOut' },
  },
}

const MediaNews = () => {
  const locale = useLocale()
  const [showMore, setShowMore] = useState(false)
  const [showLoader, setShowLoader] = useState(false)
  const [pageReady, setPageReady] = useState(false)
  const searchParams = useSearchParams()

  const { isAppWebView } = useAppWebView()

  const previewBlogs = blogMockData.slice(0, 5)
  const previewBlogsNutrition = blogMockDataNutrition.slice(1, 6)

  const moreRef = useRef<HTMLDivElement | null>(null)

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
    const pathname = `/${locale}/news/${slug}`
    return currentQuery ? `${pathname}?${currentQuery}` : pathname
  }
  const buildHrefNutrition = (slug: string) => {
    const pathname = `/${locale}/nutrition/${slug}`
    return currentQuery ? `${pathname}?${currentQuery}` : pathname
  }

  const smoothScrollTo = (targetY: number, duration = 1200) => {
    const startY = window.scrollY
    const distance = targetY - startY
    let startTime: number | null = null

    const easeInOutCubic = (t: number) => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    }

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp

      const progress = Math.min((timestamp - startTime) / duration, 1)
      const easedProgress = easeInOutCubic(progress)

      window.scrollTo({
        top: startY + distance * easedProgress,
        behavior: 'auto',
      })

      if (progress < 1) {
        window.requestAnimationFrame(step)
      }
    }

    window.requestAnimationFrame(step)
  }

  const handleShowMore = () => {
    setShowMore(true)

    setTimeout(() => {
      if (!moreRef.current) return

      const yOffset = -60
      const targetY =
        moreRef.current.getBoundingClientRect().top + window.scrollY + yOffset

      smoothScrollTo(targetY, 1400)
    }, 120)
  }

  return (
    <>
      <div
        ref={moreRef}
        className={`w-full bg-gradient-to-l from-[#FFFFFF] to-[#F5FAFF]  ${isAppWebView ? 'pb-[100px]' : 'mt-[64px] lg:mt-[100px]'}`}
      >
        <div className={`relative z-10 flex w-full flex-col lg:h-[400px]`}>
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
            <div className="pointer-events-none absolute bottom-0 z-0 h-10 w-full bg-gradient-to-b from-transparent to-white lg:h-24" />
            <div className="pointer-events-none absolute bottom-0 z-10 h-3 w-full bg-gradient-to-t from-white via-white/5 to-white/0 lg:h-7" />
            <motion.div
              variants={unionVariants}
              initial="hidden"
              animate={hasMounted ? 'visible' : 'hidden'}
              className="absolute bottom-0 z-0 w-[70%] max-w-[800px] translate-y-0"
            >
                <motion.div style={{ y: unionY, opacity: unionOpacity }} >
                    <Image
                        src={appImages.titleNews}
                        alt="union"
                        sizes="(max-width: 768px) 85vw, 70vw"
                        priority
                        className="h-auto w-full object-cover"
                    />
                </motion.div>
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

        <div className="mt-4 flex flex-col gap-4 md:mt-10 xl:mt-20">
          <div className="blog-container flex items-center justify-between">
            <div className="inline-block whitespace-pre-line border-b-[4px] border-[#FF4900] bg-gradient-to-t from-[#FF4900] to-[#FF804D] bg-clip-text pb-1 text-[24px] font-bold leading-[32px] text-transparent lg:whitespace-normal lg:border-b-[8px] lg:pb-4 lg:text-[38px] lg:leading-[46px]">
              Tin Tức
            </div>
            <Link
              className="flex h-[40px] cursor-pointer items-center justify-center rounded-[8px] border border-[#EB5E25] bg-white px-2 py-4 text-sm font-medium text-[#EB5E25]"
              href={buildHref('')}
            >
              Xem tất cả
            </Link>
          </div>
          <div className="flex w-full items-center justify-center">
            <div className="blog-container flex flex-col items-center gap-4 lg:flex-row lg:gap-10">
              <div className="hidden w-full transform-gpu duration-300 ease-out hover:scale-[1.01] lg:block lg:w-[58.4%]">
                <Link
                  href={buildHref('qua-trung-cua-su-tu-te')}
                  className="flex flex-col rounded-[8px] border border-[#DEE4ED] shadow-lg lg:h-[736px]"
                >
                  <div className="cursor-pointer lg:h-[80%]">
                    <Image
                      src={appImages.meGauThuy}
                      alt="img-news-main"
                      className="rounded-t-[8px] object-cover"
                      priority
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-1 rounded-b-[8px] bg-white p-4">
                    <h3 className="cursor-pointer text-sm font-bold leading-5 text-[#0A0A0A] hover:text-[#EB5E25] lg:text-2xl lg:leading-8">
                      Quả Trứng Của Sự Tử Tế
                    </h3>
                    <p className="text-xs leading-4 text-[#737373] lg:text-sm lg:leading-5">
                      [Trích nội dung nguồn từ báo TheLEADER]
                      <br />
                      Bà Lâm Thuý Ái, Tổng giám đốc Công ty CP Mebi Farm chọn
                      quản trị bằng sự tử tế của một người phụ nữ lo toan cho
                      bữa cơm gia đình.
                    </p>
                  </div>
                </Link>
              </div>

              <div className="grid w-full grid-cols-1 gap-4 xs:grid-cols-2 lg:flex lg:w-[41.6%] lg:flex-col lg:gap-6">
                <div className="col-span-1 block lg:hidden">
                  <Link
                    href={buildHref('qua-trung-cua-su-tu-te')}
                    className="flex flex-col rounded-[8px] border border-[#DEE4ED] shadow-lg lg:h-[736px]"
                  >
                    <div className="cursor-pointer lg:h-[80%]">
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
                    </div>

                    <div className="flex flex-1 flex-col gap-1 rounded-b-[8px] bg-white p-4">
                      <h3 className="cursor-pointer text-sm font-bold leading-5 text-[#0A0A0A] md:text-2xl md:leading-8">
                        Quả Trứng Của Sự Tử Tế
                      </h3>
                      <p className="line-clamp-4 text-xs leading-4 text-[#737373] xs:line-clamp-3 md:text-sm md:leading-5 lg:line-clamp-4">
                        [Trích nội dung nguồn từ báo TheLEADER]
                        <br />
                        Bà Lâm Thuý Ái, Tổng giám đốc Công ty CP Mebi Farm chọn
                        quản trị bằng sự tử tế của một người phụ nữ lo toan cho
                        bữa cơm gia đình.
                      </p>
                    </div>
                  </Link>
                </div>
                {previewBlogs.map((blog) => (
                  <Link
                    key={blog.id}
                    href={buildHref(blog.slug)}
                    className="block w-full"
                  >
                    <div className="flex w-full flex-col overflow-hidden rounded-[8px] border border-[#DEE4ED] shadow-lg lg:h-[128px] lg:transform-gpu lg:flex-row lg:transition-all lg:duration-300 lg:ease-out lg:hover:scale-[1.03] lg:hover:shadow-lg">
                      <div className="relative aspect-[16/9] w-full lg:w-[46%]">
                        <Image
                          src={blog.image}
                          alt={blog.title}
                          fill
                          sizes="40vw"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex w-full flex-col gap-1 p-4 lg:w-[54%]">
                        <h3 className="truncate text-sm font-bold leading-5 text-[#0A0A0A] md:text-2xl md:leading-8 lg:text-sm lg:leading-5 lg:hover:text-[#EB5E25]">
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
        </div>

        {/* Nutrition */}
        <div className="mt-4 flex flex-col gap-4 pb-4 md:mt-7 md:pb-10 lg:pb-20 xl:mt-10">
          <div className="blog-container flex items-center justify-between">
            <div className="inline-block whitespace-pre-line border-b-[4px] border-[#FF4900] bg-gradient-to-t from-[#FF4900] to-[#FF804D] bg-clip-text pb-1 text-[24px] font-bold leading-[32px] text-transparent lg:whitespace-normal lg:border-b-[8px] lg:pb-4 lg:text-[38px] lg:leading-[46px]">
              Dinh Dưỡng
            </div>
            <Link
              className="flex h-[40px] cursor-pointer items-center justify-center rounded-[8px] border border-[#EB5E25] bg-white px-2 py-4 text-sm font-medium text-[#EB5E25]"
              href={buildHrefNutrition('')}
            >
              Xem tất cả
            </Link>
          </div>
          <div className="flex w-full items-center justify-center">
            <div className="blog-container flex flex-col items-center gap-4 lg:flex-row lg:gap-10">
              <div className="hidden w-full transform-gpu duration-300 ease-out hover:scale-[1.01] lg:block lg:w-[58.4%]">
                <Link
                  href={buildHrefNutrition(
                    'bot-chien-trung-mon-an-quen-thuoc-gion-ngon-va-hap-dan-kho-cuong'
                  )}
                  className="flex flex-col rounded-[8px] border border-[#DEE4ED] shadow-lg lg:h-[736px]"
                >
                  <div className="cursor-pointer lg:h-[80%]">
                    <Image
                      src={appImages.friedEggs}
                      alt="img-news-main"
                      className="rounded-t-[8px] object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-1 rounded-b-[8px] bg-white p-4">
                    <h3 className="line-clamp-1 cursor-pointer text-sm font-bold leading-5 text-[#0A0A0A] hover:text-[#EB5E25] lg:text-2xl lg:leading-8">
                      Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và Hấp Dẫn
                      Khó Cưỡng
                    </h3>
                    <p className="text-xs font-normal leading-4 text-[#737373] lg:text-sm lg:leading-5">
                      Bột chiên trứng là món ăn vặt quen thuộc được nhiều người
                      yêu thích nhờ lớp bột chiên vàng giòn bên ngoài, mềm dẻo
                      bên trong, kết hợp cùng trứng béo thơm và nước chấm đậm
                      đà.
                    </p>
                  </div>
                </Link>
              </div>

              <div className="grid w-full grid-cols-1 gap-4 xs:grid-cols-2 lg:flex lg:w-[41.6%] lg:flex-col lg:gap-6">
                <div className="col-span-1 block lg:hidden">
                  <Link
                    href={buildHrefNutrition(
                      'bot-chien-trung-mon-an-quen-thuoc-gion-ngon-va-hap-dan-kho-cuong'
                    )}
                    className="flex flex-col rounded-[8px] border border-[#DEE4ED] shadow-lg lg:h-[736px]"
                  >
                    <div className="cursor-pointer lg:h-[80%]">
                      <div className="relative aspect-[16/9] w-full">
                        <Image
                          src={appImages.friedEggsMobile}
                          alt="img-news-main"
                          className="rounded-t-[8px] object-cover"
                          fill
                          sizes="40vw"
                          quality={50}
                        />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col rounded-b-[8px] bg-white p-4">
                      <h3 className="line-clamp-1 cursor-pointer text-sm font-bold leading-5 text-[#0A0A0A] md:text-2xl md:leading-8">
                        Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và Hấp
                        Dẫn Khó Cưỡng
                      </h3>
                      <p className="line-clamp-4 text-xs leading-4 text-[#737373] xs:line-clamp-3 md:text-sm md:leading-5 lg:line-clamp-4">
                        Bột chiên trứng là món ăn vặt quen thuộc được nhiều
                        người yêu thích nhờ lớp bột chiên vàng giòn bên ngoài,
                        mềm dẻo bên trong, kết hợp cùng trứng béo thơm và nước
                        chấm đậm đà.
                      </p>
                    </div>
                  </Link>
                </div>
                {previewBlogsNutrition.map((blog) => (
                  <Link
                    key={blog.id}
                    href={buildHrefNutrition(blog.slug)}
                    className="block w-full"
                  >
                    <div className="flex w-full flex-col overflow-hidden rounded-[8px] border border-[#DEE4ED] shadow-lg lg:h-[128px] lg:transform-gpu lg:flex-row lg:transition-all lg:duration-300 lg:ease-out lg:hover:scale-[1.03] lg:hover:shadow-lg">
                      <div className="relative aspect-[16/9] w-full lg:w-[46%]">
                        <Image
                          src={blog.image}
                          alt={blog.title}
                          fill
                          sizes="40vw"
                          className="object-cover"
                        />
                      </div>

                      <div className="w-full p-4 lg:w-[54%]">
                        <h3 className="ttext-sm truncate font-bold leading-5 text-[#0A0A0A] md:text-2xl md:leading-8 lg:text-sm lg:leading-5 lg:hover:text-[#EB5E25]">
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
        </div>
      </div>
      <SpinLoader visible={showLoader} text="Mebifarm" />
    </>
  )
}

export default MediaNews
