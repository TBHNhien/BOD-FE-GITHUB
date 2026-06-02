"use client"
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { appImages, TAB_FAQ } from '@/constants/appInfo'
import Empty from '@/components/empty/Empty'
import FrequentlyAskedQuestionsCategory, { TabKey } from './components/FrequentlyAskedQuestionsCategory'
import { ChevronDown, ChevronUp, ExternalLink, Mail, MessagesSquare, Phone } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useRouter, useSearchParams } from 'next/navigation'
import { Loader } from '@/components/loading/loading'
import Link from 'next/link'
import { Faq, FaqList, FaqParams } from './types'
import { getListFaqs } from './services/faqs.service'
import FaqSearch from './components/FaqSearch'
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store'
import Breadcrumb from '@/components/layout/breadcrumb'
import Image from 'next/image'
import ResultSearchFaqs from './components/ResultSearchFaqs'
import FaqCategoryGroup from './components/FaqCategoryGroup'
import BackToTop from '@/components/common/BackToTop'
import PaginationCustom from '@/components/pagination/PaginationCustom'
const PAGE_SIZE = 5
const FrequentlyAskedQuestions = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const [faqData, setFaqData] = useState<FaqList>(null)
  const [searchValue, setSearchValue] = useState("")
  const [activeTab, setActiveTab] = useState<TabKey>("shipping")
  const [faqByCategory, setFaqByCategory] = useState<
    Record<string, { items: Faq[]; page: number; total: number; loading: boolean }>
  >({})
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const searchParams = useSearchParams()
  const router = useRouter()
  const keyword = searchParams.get("keyword") || ""
  const pageFromQuery = searchParams.get("page")
  const currentPage = pageFromQuery ? parseInt(pageFromQuery) : 1

  const availableKeys = useMemo(() => {
    return TAB_FAQ.filter((tab) => {
      const categoryData = faqByCategory[tab.key];
      if (!categoryData) return true;
      return categoryData.total > 0;
    }).map((tab) => tab.key);
  }, [faqByCategory]);

  const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
  useEffect(() => {
    setCrumb({
        name: "Câu hỏi thường gặp",
        pathname: '/faq',
    })
  }, [setCrumb])

  useEffect(() => {
    setSearchValue(keyword)
  }, [keyword])

  const fetchFaqData = async (params: FaqParams ) => {
    setLoading(true)
    try {
      const response = await getListFaqs(params)
      setFaqData(response?.data)
    } catch (error) {
      console.error("Error fetching FAQ data:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchFaqByCategory = async (
    categoryKey: string,
    pageNumber = 1,
    isLoadMore = false
  ) => {
    setFaqByCategory((prev) => ({
      ...prev,
      [categoryKey]: {
        items: prev[categoryKey]?.items || [],
        page: prev[categoryKey]?.page || 1,
        total: prev[categoryKey]?.total || 0,
        loading: true,
      },
    }))

    try {
      const normalizedCategory =
        categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1).toLowerCase()

      const response = await getListFaqs({
        IsActive: true,
        FaqsCategory: normalizedCategory,
        Page: pageNumber,
        PageSize: PAGE_SIZE,
      })

      const data = response?.data

      setFaqByCategory((prev) => ({
        ...prev,
        [categoryKey]: {
          items: isLoadMore
            ? [...(prev[categoryKey]?.items || []), ...(data?.items || [])]
            : data?.items || [],
          page: pageNumber,
          total: data?.total || 0,
          loading: false,
        },
      }))
    } catch (error) {
      console.error("Error fetching FAQ category:", error)

      setFaqByCategory((prev) => ({
        ...prev,
        [categoryKey]: {
          ...prev[categoryKey],
          loading: false,
        },
      }))
    }
  }

  const handlePageChangeSearch = (page: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('page', page.toString())
    router.push(`/faq?${params.toString()}`, { scroll: false })
  }

  const handleCollapseCategory = (categoryKey: string) => {
    setFaqByCategory((prev) => {
      const categoryData = prev[categoryKey]
      if (!categoryData) return prev
      return {
        ...prev,
        [categoryKey]: {
          ...categoryData,
          items: categoryData.items.slice(0, PAGE_SIZE),
          page: 1,
        },
      }
    })
  }

  useEffect(() => {
    if (keyword) {
      fetchFaqData({
        Keyword: keyword,
        Page: currentPage,
        PageSize: PAGE_SIZE,
      })
    } else {
      setFaqData(null)

      if (TAB_FAQ[0]) {
        fetchFaqByCategory(TAB_FAQ[0].key, 1, false)
      }
    }
  }, [keyword, currentPage])

  useEffect(() => {
    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);

    return () => clearTimeout(timer);
  }, [currentPage]);

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab)

    if (!faqByCategory[tab]) {
      fetchFaqByCategory(tab, 1, false)
    }

    const firstTabKey = (availableKeys[0] || TAB_FAQ[0]?.key || "shipping") as TabKey
    if (tab === firstTabKey) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    sectionRefs.current[tab]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  useEffect(() => {
    if (keyword) return

    const handleScroll = () => {
      const firstTabKey = (availableKeys[0] || TAB_FAQ[0]?.key || "shipping") as TabKey

      let currentTab: TabKey = firstTabKey

      if (window.scrollY <= 50) {
        setActiveTab(firstTabKey)
      }

      for (const tab of TAB_FAQ) {
        const section = sectionRefs.current[tab.key]
        if (!section) continue

        const rect = section.getBoundingClientRect()

        if (!faqByCategory[tab.key] && rect.top <= window.innerHeight + 100) {
          fetchFaqByCategory(tab.key, 1, false)
        }

        if (tab.key !== firstTabKey && rect.top <= window.innerHeight - 100) {
          currentTab = tab.key as TabKey
        }
      }

      if (window.scrollY > 50) {
        setActiveTab(currentTab)
      }
    }

    handleScroll()

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [keyword, faqByCategory, availableKeys])

  const handleSearchOnEnter = (value: string) => {
    const params = new URLSearchParams();

    if (value.trim()) {
      params.set("keyword", value.trim());
      params.set("page", "1");
      router.push(`/faq?${params.toString()}`);
    } else {
      router.push("/faq");
    }
  };

  const toggleFaq = (id: number) => {
    if (openFaq === id) {
      setOpenFaq(null)
    } else {
      setOpenFaq(id)
    }
  }

  const isInitialLoading = keyword === ""
    ? !faqByCategory[TAB_FAQ[0]?.key || "shipping"] || faqByCategory[TAB_FAQ[0]?.key || "shipping"]?.loading
    : !faqData && loading;
  return (
    <div className='relative bg-[#FFF8F5]'>
      <div className="container-page xl1440:px-0 flex h-full flex-1 flex-col rounded-md ">
        <div className="flex flex-col h-full w-full gap-4 py-6 ">
            <Breadcrumb/>
            <div className='relative w-full'>
              <Image 
                src={appImages.bannerfaq} 
                alt='banner-faq' 
                width={1920} 
                height={1080} 
                className='hidden md:block w-full'/>
              <Image 
                src={appImages.bannerfaqMb} 
                alt='banner-faq' 
                width={1920} 
                height={1080} 
                className='block md:hidden w-full min-h-[232px]'/>
              <div className='absolute left-1/2 -translate-x-1/2 md:translate-x-0 md:left-[52px] top-[24px] w-full md:top-[50px] xl:top-[107px] max-w-[290px] md:max-w-[645px] flex flex-col gap-4 text-center md:text-start'>
                <div className='flex flex-col items-center md:items-start'>
                  <h1 className='text-sm md:text-3xl font-bold md:font-extrabold text-[#FFFFFF]'>GIẢI ĐÁP THẮC MẮC</h1>
                  <p className='text-xs md:text-xl text-[#FFFFFF] max-w-[230px] md:max-w-[645px]'>Chúng tôi luôn sẵn sàng hỗ trợ và giải đáp thắc mắc của bạn</p>
                </div>
                <FaqSearch value={searchValue} onChange={setSearchValue} onSearchOnEnter={handleSearchOnEnter}/>
              </div>
            </div>
            {isInitialLoading ? (
              <div className="flex w-full  justify-center min-h-[300px]">
                <Loader />
              </div>
            ) : keyword !== "" ? (
              <div className='relative flex flex-col gap-4 w-full'>
                {loading && (
                  <div className="absolute inset-x-0 bottom-0 top-[30px] z-10 rounded-[8px] bg-white/60 backdrop-blur-[1px] flex justify-center">
                    <Loader />
                  </div>
                )}
                {faqData && faqData.total > 0 && (
                  <p className='text-sm text-[#0A0A0A]'>Tìm thấy {faqData.total} kết quả cho <span className='font-bold'>"{keyword}"</span></p>
                )}
                <ResultSearchFaqs
                  faqList={faqData}
                  openFaq={openFaq}
                  toggleFaq={toggleFaq}
                  keyword={keyword}
                />
                {faqData && faqData.totalPage > 1 && (
                  <div className="mt-6 flex w-full justify-center md:justify-end">
                    <div className="flex w-full max-w-max items-center justify-center">
                      <PaginationCustom
                        currentPage={currentPage}
                        totalPages={faqData.totalPage}
                        onPageChange={handlePageChangeSearch}
                      />
                    </div>
                  </div>
                )}
              </div>
            ):(
              <>
                <div className='flex flex-col gap-4 w-full'> 
                  <FrequentlyAskedQuestionsCategory activeTab={activeTab} onChange={handleTabChange} availableKeys={availableKeys} />
                </div>
                <div className='relative flex flex-col gap-4 md:gap-3 w-full'>
                  {loading && (
                    <div className="absolute inset-x-0 bottom-0 top-[30px] z-10 rounded-[8px] bg-white/60 backdrop-blur-[1px] flex  justify-center">
                      <Loader />
                    </div>
                  )}
                  {
                    faqData && faqData.items && faqData.items.length === 0 ? (
                      <div className="flex flex-1 flex-col items-center justify-center bg-white">
                        <Empty
                          image={appImages.UpcomingFeatures}
                          title="Không tìm thấy câu trả lời"
                        />
                      </div>
                    ):(
                      <div className='flex flex-col gap-4'>    
                        {TAB_FAQ.map((tab) => {
                          const categoryData = faqByCategory[tab.key]
                          const items = categoryData?.items || []
                          const loadingCategory = categoryData?.loading
                          const page = categoryData?.page || 1
                          const total = categoryData?.total || 0

                          if (categoryData && categoryData.total === 0) {
                            return null
                          }
                          return (
                            <FaqCategoryGroup
                              key={tab.key}
                              tab={tab}
                              items={items}
                              page={page}
                              total={total}
                              loadingCategory={loadingCategory}
                              openFaq={openFaq}
                              toggleFaq={toggleFaq}
                              fetchFaqByCategory={fetchFaqByCategory}
                              handleCollapseCategory={handleCollapseCategory}
                              ref={(el) => {
                                sectionRefs.current[tab.key] = el
                              }}
                            />
                          )
                        })}
                    </div>
                    )
                  }
                </div>
              </>
            )}
            <div className='flex flex-col w-full gap-4 md:gap-3'>
              <h3 className='text-base font-bold leading-6 text-[#737373]'>Liên hệ hỗ trợ</h3>
              <div className='flex flex-col md:flex-row gap-4 md:gap-6 justify-center p-0 md:p-4'>
                <Link href={'/lien-he'} className='flex flex-1 md:max-w-[274px] flex-row cursor-pointer rounded-[12px] p-3 items-center gap-2 bg-[linear-gradient(88.1deg,_#EB5E25_0.24%,_#FDB78C_99.76%)]'>
                  <div className='p-3 rounded-[8px] bg-[#FFF8F5]'><MessagesSquare className='h-6 w-6 text-[#EB5E25]' /></div>
                  <div className='flex flex-col'>
                    <p className='text-base font-bold leading-6 text-[#FFF8F5]'>Chat với bộ phận Hỗ trợ</p>
                    <p className='text-sm text-[#FFF8F5] leading-5'>CSKH 24/7</p>
                  </div>
                </Link>
                <a href='tel:19001234' className='flex flex-1 md:max-w-[274px] flex-row cursor-pointer rounded-[12px] p-3 items-center gap-2 bg-[linear-gradient(88.1deg,_#EB5E25_0.24%,_#FDB78C_99.76%)]'>
                  <div className='p-3 rounded-[8px] bg-[#FFF8F5]'><Phone className='h-6 w-6 text-[#EB5E25]' /></div>
                  <div className='flex flex-col'>
                    <p className='text-base font-bold leading-6 text-[#FFF8F5]'>Liên hệ qua Hotline</p>
                    <p className='text-sm text-[#FFF8F5] leading-5'>1900 1234</p>
                  </div>
                </a>
                <a href={`mailto:${'cskh@pinky.com'}`} className='flex flex-1 md:max-w-[274px] flex-row cursor-pointer rounded-[12px] p-3 items-center gap-2 bg-[linear-gradient(88.1deg,_#EB5E25_0.24%,_#FDB78C_99.76%)]'>
                  <div className='p-3 rounded-[8px] bg-[#FFF8F5]'><Mail className='h-6 w-6 text-[#EB5E25]' /></div>
                  <div className='flex flex-col'>
                    <p className='text-base font-bold leading-6 text-[#FFF8F5]'>Liên hệ qua Email</p>
                    <p className='text-sm text-[#FFF8F5] leading-5'>cskh@pinky.com</p>
                  </div>
                </a>
              </div>
            </div>
            <div className='flex flex-col w-full gap-4 md:gap-3'>
              <h3 className='text-base font-bold leading-6 text-[#737373]'>Điều khoản & Chính sách</h3>
              <div className='flex flex-col gap-4'>
                {/* <div className='flex items-center gap-3 cursor-pointer justify-between rounded-[8px] p-4 hover:bg-[#FFF8F5]'>
                  <p className='text-sm leading-5 text-[##0A0A0A] font-bold'>Điều khoản sử dụng</p>
                  <ExternalLink className='w-6 h-6 text-[#0A0A0A] shrink-0'/>
                </div> */}
                <Link href='/privacy' className='flex items-center gap-3 cursor-pointer justify-between rounded-[8px] p-4 hover:bg-[#FFF8F5]'>
                  <p className='text-sm leading-5 text-[##0A0A0A] font-bold'>Chính sách bảo mật</p>
                  <ExternalLink className='w-6 h-6 text-[#0A0A0A] shrink-0'/>
                </Link>
                {/* <div className='flex items-center gap-3 cursor-pointer justify-between rounded-[8px] p-4 hover:bg-[#FFF8F5]'>
                  <p className='text-sm leading-5 text-[##0A0A0A] font-bold'>Chính sách đổi trả</p>
                  <ExternalLink className='w-6 h-6 text-[#0A0A0A] shrink-0'/>
                </div>
                <div className='flex items-center gap-3 cursor-pointer justify-between rounded-[8px] p-4 hover:bg-[#FFF8F5]'>
                  <p className='text-sm leading-5 text-[##0A0A0A] font-bold'>Chính sách giao hàng</p>
                  <ExternalLink className='w-6 h-6 text-[#0A0A0A] shrink-0'/>
                </div> */}
              </div>
            </div>
        </div>
      </div>
      <BackToTop />
    </div>

  )
}

export default FrequentlyAskedQuestions
