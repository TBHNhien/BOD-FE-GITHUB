import React from 'react'
import { categoryMap, FaqList } from '../types'
import { motion } from 'framer-motion'
import { ChevronDown, ChevronUp, MessageSquare, MessageSquareText } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { appImages } from '@/constants/appInfo'
import Image from 'next/image'
import { escapeHTML, highlightHTML, sortDataByPriority } from '../helper/helper'

interface Props {
    faqList: FaqList | null
    openFaq: number | null
    toggleFaq: (id: number) => void
    keyword: string
}

const PAGE_SIZE = 5
const ResultSearchFaqs = ({faqList, openFaq, toggleFaq, keyword}:Props) => {
    if (!faqList || !faqList.items) {
        return null
    }
    const sortData = sortDataByPriority(faqList.items)

    if(sortData.length === 0) {
        return (
            <div className="flex flex-col gap-4 p-4 w-full justify-center items-center bg-[#FBFBFA] rounded-[8px] shadow-sm">
                <Image priority src={appImages.searchEmpty} alt="Không tìm thấy" width={120} height={120} />
                <div className='flex flex-col gap-4 max-w-[550px] items-center'>
                    <div className="flex flex-col gap-2 items-center">
                        <h2 className="text-base text-center font-bold text-[#0A0A0A]">
                            Không tìm thấy kết quả nào cho từ khoá trên
                        </h2>
                        <p className="text-sm text-center text-[#737373] leading-6">
                            Bạn hãy kiểm tra chính tả hoặc tìm bằng một từ hoặc cụm từ khác nhé.
                        </p>
                    </div>
                    <div className="flex justify-start">
                        <Link href="/lien-he" className="flex items-center gap-2 bg-[#EB5E25] hover:bg-[#d44d18] text-white px-5 py-3 rounded-[8px] font-bold text-sm transition-colors duration-300">
                            <MessageSquareText className="w-4 h-4" />
                            Liên hệ hỗ trợ
                        </Link>
                    </div>
                </div>
            </div>
        )
    }
  return (
    <div className='flex flex-col p-4 bg-[#FFFFFF] rounded-[8px]'>
        <AnimatePresence initial={false}>
            {sortData.map((item,index) => {
                const isLast = index === sortData.length - 1;
                return (  
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        key={item.id}
                        transition={{ duration: 0.25 }}
                        className="w-full overflow-hidden  "
                    >
                        <div
                            onClick={() => toggleFaq(item.id)}
                            className={`flex w-full cursor-pointer flex-col p-3 rounded-md md:hover:bg-[#FFF8F5] transition-colors duration-300 
                                ${openFaq === item.id ? "bg-[#FFF8F5]" : ""}
                                `}
                        >
                            <div className="flex flex-row justify-between items-center w-full">
                                <div className="flex flex-col">
                                    <p
                                        className="text-sm font-bold text-[#0A0A0A]"
                                        dangerouslySetInnerHTML={{ __html: highlightHTML(escapeHTML(item.question), keyword) }}
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        toggleFaq(item.id)
                                    }}
                                    className="flex items-center justify-center shrink-0"
                                >
                                    <ChevronDown
                                        className={`h-6 w-6 transition-all duration-300 ${
                                            openFaq === item.id ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>
                            </div>

                            <AnimatePresence initial={false}>
                                {openFaq === item.id && (
                                    <motion.div
                                        key="content"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                        className="overflow-hidden "
                                    >
                                        <p
                                            className="text-sm pt-3"
                                            dangerouslySetInnerHTML={{ __html: highlightHTML(item.answer || "", keyword) }}
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        {!isLast &&
                            <hr className='h-[1px] bg-[#E5E5E5] my-2' />
                        }
                    </motion.div>
            )
        })}
        </AnimatePresence>
    </div>
  )
}

export default ResultSearchFaqs