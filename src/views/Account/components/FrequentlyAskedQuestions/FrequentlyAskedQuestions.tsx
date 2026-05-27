import React, { useEffect, useState } from 'react'
import { appImages, TAB_FAQ } from '@/constants/appInfo'
import Empty from '@/components/empty/Empty'
import Image from 'next/image'
import FrequentlyAskedQuestionsCategory, { TabKey } from './components/FrequentlyAskedQuestionsCategory'

import { ChevronDown, ExternalLink, Mail, MessagesSquare, Phone, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useRouter, useSearchParams } from 'next/navigation'
import { Loader } from '@/components/loading/loading'
import Link from 'next/link'
import { Faq, FaqList, FaqParams } from './types'
import { getListFaqs } from './services/faqs.service'
import { useDebounce } from '@/hook/useDebounce'
import ContactAndSupport from './components/ContactAndSupport'
import TermsAndConditions from './components/TermsAndConditions'

const categoryMap: Record<string, string> = {
  Shipping: "Giao hàng",
  Returns: "Đổi trả",
  Order: "Đơn hàng",
  Product: "Sản phẩm",
  Payment: "Thanh toán",
  Other: "Khác",
};

const FrequentlyAskedQuestions = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const [faqData, setFaqData] = useState<FaqList>(null)
  const [searchValue, setSearchValue] = useState("")
  
  const searchParams = useSearchParams()
  const router = useRouter()
  const category = searchParams.get("category") || ""  
  
  const searchDebound = useDebounce(searchValue, 500)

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

  useEffect(() => {
    const params: FaqParams = {
      IsActive: true,
    }
    if (searchDebound) {
      params.Keyword = searchDebound.trim()
    }
    if (category) {
      const normalizedCategory = category.charAt(0).toUpperCase() + category.slice(1).toLowerCase()
      params.FaqsCategory = normalizedCategory
    }
    fetchFaqData(params)
  }, [category, searchDebound])

  const handleChangeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value)
  }

  const activeTab = (TAB_FAQ.find(
    (t) => t.key === category.toLowerCase()
  )?.key || "all") as TabKey;

  const handleTabChange = (tab: TabKey) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', 'faq');
    if (tab === "all") {
      params.delete("category");
    } else {
      const categoryParamValue = tab.charAt(0).toUpperCase() + tab.slice(1);
      params.set("category", categoryParamValue);
    }
    router.push(`/account?${params.toString()}`);
  };

  const toggleFaq = (id: number) => {
    if (openFaq === id) {
      setOpenFaq(null)
    } else {
      setOpenFaq(id)
    }
  }

  return (
    <>
      <div className="flex h-full flex-1 flex-col items-center rounded-md bg-white">
        <div className="flex w-full p-4">
          <h2 className="font-nunito text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Câu hỏi thường gặp
          </h2>
        </div>
        <hr className="h-[1px] w-full bg-[#E5E5E5]" />
        <div className="flex flex-col h-full w-full gap-3 px-3 py-6">
            <div className='flex flex-col gap-4 w-full'>
               <div
                  className="relative flex h-[32px] md:h-[40px] w-full items-center rounded-[10px] border border-[#E5E5E5] bg-white px-3 
                  transition-all focus-within:border-[#EB5E25] focus-within:ring-[3px] focus-within:ring-[#FDDDC9] md:rounded-[8px]"
                >
                  <Image
                    src={appImages.iconSearch}
                    alt="search"
                    className="h-4 w-4 opacity-60 shrink-0"
                  />
                  <input
                    type="text"
                    value={searchValue}
                    onChange={handleChangeValue}
                    placeholder="Nhập sản phẩm bạn muốn tìm..."
                    className="ml-2 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400 md:leading-5 
                    md:text-[#0A0A0A] md:placeholder:text-[#737373]"
                  />
                  {searchValue && (
                    <button
                      type="button"
                      onClick={() => setSearchValue('')}
                      className="shrink-0 cursor-pointer ml-2 text-[#737373] hover:text-[#0A0A0A]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <FrequentlyAskedQuestionsCategory activeTab={activeTab} onChange={handleTabChange} />
              
            </div>
            <div className='relative flex flex-col gap-4 md:gap-3 w-full'>
              <h3 className='text-base font-bold leading-6 text-[#737373]'>Câu hỏi thường gặp</h3>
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
                  faqData?.items?.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      onClick={() => toggleFaq(item.id)} 
                      transition={{ duration: 0.25 }}
                      className="flex w-full cursor-pointer flex-col rounded-[8px] p-4 hover:bg-[#FFF8F5] transition-all duration-300"
                    >
                    <div className='flex flex-row justify-between items-center w-full'>
                      <div className='flex flex-col'>
                        <p className='text-sm font-bold leading-5 text-[#EB5E25]'>
                          {categoryMap[item.faqsCategory] || ""}
                        </p>
                        <p className='text-sm font-bold text-[#0A0A0A]'>
                          {item.question}
                        </p>
                      </div>
                      <button 
                        onClick={() => toggleFaq(item.id)} 
                        className='flex items-center justify-center shrink-0'
                      >
                        <ChevronDown className={`h-6 w-6 transition-all duration-300 ${openFaq === item.id ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                    <AnimatePresence initial={false}>
                    {
                      openFaq === item.id && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,  
                            ease: 'easeInOut',
                          }}
                          className="overflow-hidden"
                        >
                          <hr className="h-[1px] my-2 w-full bg-[#E5E5E5]" />
                          <div className='flex flex-col'>
                            <p 
                              className='text-sm'
                              dangerouslySetInnerHTML={{ __html: item.answer || '' }}
                            />
                          </div>
                        </motion.div>
                      )
                    }
                    </AnimatePresence>
                  </motion.div>
                  
                  ))
                )
              }
            </div>
            <ContactAndSupport/>
            <TermsAndConditions/>
        </div>
      </div>
    </>
  )
}

export default FrequentlyAskedQuestions
