'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages, appVideo } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { UnifiedBlogItem } from '@/interface/blog'
import { getBlogs } from '@/actions/blog'
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  Variants,
} from 'framer-motion'
import { useLocale, useTranslations } from 'next-intl'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import SpinLoader from '@/components/loading/SpinLoader'
import PaginationCustom from '@/components/pagination/PaginationCustom'

import { getUnifiedBlogs } from './data'

const unionVariants: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: 'easeOut' },
  },
}

const BlogCardSkeleton = () => (
  <div className="flex h-full w-full flex-col overflow-hidden rounded-[8px] border border-[#DEE4ED] bg-white shadow-md">
    <Skeleton className="aspect-[16/9] w-full rounded-none" />
    <div className="flex flex-1 flex-col gap-2 p-4">
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  </div>
)

const BlogCard = ({
  blog,
  href,
  t,
}: {
  blog: UnifiedBlogItem
  href: string
  t: any
}) => {
  const displayTitle = blog.title.startsWith('blogs_news.')
    ? t(blog.title)
    : blog.title
  const displayDesc = blog.description.startsWith('blogs_news.')
    ? t(blog.description)
    : blog.description

  return (
    <Link href={href} className="block w-full">
      <div className="flex h-full w-full flex-col overflow-hidden rounded-[8px] border border-[#DEE4ED] bg-white shadow-md">
        <div className="relative aspect-[16/9] w-full flex-none">
          <Image
            src={blog.image}
            alt={displayTitle}
            fill
            sizes="(max-width: 445px) 100vw, 354px"
            className="object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col p-4">
          <h3 className="line-clamp-1 text-sm font-bold leading-5 text-[#0A0A0A] md:text-xl md:leading-8">
            {displayTitle}
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-4 text-[#737373]">
            {displayDesc}
          </p>
        </div>
      </div>
    </Link>
  )
}

const News = () => {
  const locale = useLocale()
  const [showLoader, setShowLoader] = useState(false)
  const [pageReady, setPageReady] = useState(false)
  const searchParams = useSearchParams()
  const [isPageLoading, setIsPageLoading] = useState(false)
  const pageFromQuery = searchParams.get('page')
  const [currentPage, setCurrentPage] = useState(
    pageFromQuery ? parseInt(pageFromQuery) : 1
  )
  const [totalBlogsCount, setTotalBlogsCount] = useState(21)
  const router = useRouter()
  const { isAppWebView } = useAppWebView()
  const t = useTranslations('')

  const getTrans = (key: string) => {
    if (!key) return ''
    return key.startsWith('blogs_news.') ? t(key) : key
  }

  const getQueryArgs = () => {
    if (currentPage < 3) {
      return {
        BlogType: 'News' as const,
        isActive: true,
        BlogStatus: 'Published' as const,
        PageSize: 1,
        Page: 1,
      }
    }
    return {
      BlogType: 'News' as const,
      isActive: true,
      BlogStatus: 'Published' as const,
      PageSize: 12,
      Page: currentPage - 2,
    }
  }

  const [apiData, setApiData] = useState<any>(null)

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const queryArgs = getQueryArgs()
        const res = await getBlogs(queryArgs)
        setApiData(res)
      } catch (err) {
        console.error(err)
      }
    }
    fetchBlogs()
  }, [currentPage])

  useEffect(() => {
    if (apiData?.total !== undefined) {
      setTotalBlogsCount(21 + apiData.total)
    }
  }, [apiData?.total])

  const unifiedBlogs = getUnifiedBlogs(apiData?.items || [], locale)

  const heroBlog = unifiedBlogs[0]
  const previewBlogs = unifiedBlogs.slice(1, 6)
  const firstPageGridBlogs = unifiedBlogs.slice(6, 12)

  const totalApiBlogs = apiData?.total || 0
  const totalPages = 2 + Math.ceil(totalApiBlogs / 12)

  const getCurrentPagedBlogs = () => {
    if (currentPage === 2) {
      return unifiedBlogs.filter((b) => b.isStatic).slice(12, 21)
    }
    if (currentPage >= 3) {
      return unifiedBlogs.filter((b) => !b.isStatic)
    }
    return []
  }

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
    const pathname = `/${locale}/news/${slug}`
    return currentQuery ? `${pathname}?${currentQuery}` : pathname
  }

  const handlePageChange = (page: number) => {
    setIsPageLoading(true)
    setCurrentPage(page)

    const params = new URLSearchParams(searchParams.toString())
    params.set('page', page.toString())
    router.push(`?${params.toString()}`, { scroll: false })

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (moreRef.current) {
          const yOffset = -100
          const elementPosition = moreRef.current.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.scrollY + yOffset
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
        }
        setTimeout(() => setIsPageLoading(false), 400)
      })
    })
  }

  const handleBackToList = () => {
    sessionStorage.setItem('news_list_back_loading', '1')
    const listUrl = `/${locale}/media-news${currentQuery ? `?${currentQuery}` : ''}`
    router.push(listUrl)
  }

  const isVi = locale === 'vi'

  const localizedImages = {
    meGauThuy: isVi
      ? appImages.meGauThuy
      : appImages.meGauThuyEn || appImages.meGauThuy,
    meGauThuyMb: isVi
      ? appImages.blog21Banner
      : appImages.blog21BannerEn || appImages.blog21Banner,
  }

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
              className="absolute left-4 top-4 z-20 flex items-center justify-center rounded-full border border-[#E5E5E5] bg-white/50 p-[10px] hover:bg-white md:hidden"
            >
              <Image
                src={appImages.iconBack}
                alt="icon-back"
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
            <div className="pointer-events-none absolute bottom-0 z-0 h-10 w-full bg-gradient-to-b from-transparent to-white lg:h-24" />
            <div className="pointer-events-none absolute bottom-0 z-10 h-3 w-full bg-gradient-to-t from-white via-white/5 to-white/0 lg:h-7" />
            <motion.div
              variants={unionVariants}
              initial="hidden"
              animate={hasMounted ? 'visible' : 'hidden'}
              className="absolute inset-0 z-0 flex w-full items-end justify-center"
            >
              <motion.div style={{ y: unionY, opacity: unionOpacity }}>
                <h1 className="translate-y-[28%] bg-gradient-to-t from-[#FF804D] to-[#FF4900] bg-clip-text text-center text-[32px] font-black uppercase text-transparent sm:text-[48px] md:text-[64px] lg:text-[84px] xl:text-[100px]">
                  {t('header.newsblog')}
                </h1>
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

        <div ref={moreRef} className="invisible h-0 w-0" id="scroll-anchor" />

        {isFirstPage && (
          <>
            <div className="flex w-full items-center justify-center pt-4 md:pt-10 lg:pt-20">
              <div className="blog-container flex flex-col gap-4 md:flex-row lg:gap-10">
                <div className="hidden w-full transform-gpu pb-2 duration-300 hover:scale-[1.01] md:w-[58.4%] lg:block">
                  <Link
                    href={buildHref(heroBlog.slug)}
                    className="flex flex-col rounded-[8px] border border-[#DEE4ED] shadow-md md:h-[736px]"
                  >
                    <div className="cursor-pointer md:h-[80%]">
                      <Image
                        src={localizedImages.meGauThuy}
                        alt="img-news-main"
                        className="rounded-[8px] object-cover"
                      />
                    </div>

                    <div className="flex-1 rounded-b-[8px] bg-white p-4">
                      <h3 className="cursor-pointer text-2xl font-bold text-[#0A0A0A] hover:text-[#EB5E25]">
                        {getTrans(heroBlog.title)}
                      </h3>
                      <p className="whitespace-pre-line text-sm font-normal text-[#737373]">
                        {getTrans(heroBlog.description)}
                      </p>
                    </div>
                  </Link>
                </div>

                <div className="grid w-full grid-cols-1 gap-4 xs:grid-cols-2 lg:flex lg:w-[41.6%] lg:flex-col lg:gap-6">
                  <div className="col-span-1 block lg:hidden">
                    <Link
                      href={buildHref('qua-trung-cua-su-tu-te')}
                      className="flex flex-col rounded-[8px] border border-[#DEE4ED] shadow-md lg:h-[736px]"
                    >
                      <div className="cursor-pointer lg:h-[80%]">
                        <div className="relative aspect-[16/9] w-full">
                          <Image
                            src={localizedImages.meGauThuyMb}
                            alt="img-news-main"
                            className="rounded-t-[8px] object-cover"
                            priority
                            fill
                            sizes="40vw"
                          />
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col gap-1 rounded-b-[8px] bg-white p-4">
                        <h3 className="cursor-pointer text-sm font-bold leading-5 text-[#0A0A0A] md:text-xl md:leading-8">
                          {getTrans(heroBlog.title)}
                        </h3>
                        <p className="line-clamp-4 whitespace-pre-line text-xs leading-4 text-[#737373] xs:line-clamp-3 md:text-sm md:leading-5 lg:line-clamp-4">
                          {getTrans(heroBlog.description)}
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
                      <div className="flex w-full flex-col overflow-hidden rounded-[8px] border border-[#DEE4ED] shadow-md lg:h-[128px] lg:transform-gpu lg:flex-row lg:transition-all lg:duration-300 lg:ease-out lg:hover:scale-[1.03] lg:hover:shadow-lg">
                        <div className="relative aspect-[16/9] w-full lg:w-[46%]">
                          <Image
                            src={blog.image}
                            alt={getTrans(blog.title)}
                            fill
                            sizes="40vw"
                            className="object-cover"
                          />
                        </div>

                        <div className="flex w-full flex-col gap-1 p-4 lg:w-[54%]">
                          <h3 className="truncate text-sm font-bold leading-5 text-[#0A0A0A] md:text-xl md:leading-8 lg:text-sm lg:leading-5 lg:hover:text-[#EB5E25]">
                            {getTrans(blog.title)}
                          </h3>
                          <p className="y-1 line-clamp-2 text-xs font-normal leading-4 text-[#737373] xs:line-clamp-3 md:text-sm md:leading-5">
                            {getTrans(blog.description)}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="blog-container mt-4 lg:mt-8">
              <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
                {firstPageGridBlogs.map((blog) => (
                  <BlogCard
                    key={blog.id}
                    blog={blog}
                    href={buildHref(blog.slug)}
                    t={t}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        <div
          className={cn(
            'blog-container pb-4 md:pb-10 lg:pb-20',
            isFirstPage ? 'mt-4 lg:mt-8' : 'mt-4 lg:mt-12'
          )}
        >
          {!isFirstPage && (
            <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
              {isPageLoading
                ? Array.from({ length: 12 }).map((_, i) => (
                    <BlogCardSkeleton key={i} />
                  ))
                : getCurrentPagedBlogs().map((blog) => (
                    <BlogCard
                      key={blog.id}
                      blog={blog}
                      href={buildHref(blog.slug)}
                      t={t}
                    />
                  ))}
            </div>
          )}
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
