'use client'
import React, { forwardRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Faq } from '../types'

interface Props {
  tab: { key: string; value: string }
  items: Faq[]
  page: number
  total: number
  loadingCategory?: boolean
  loadingMoreCategory?: boolean
  openFaq: number | null
  toggleFaq: (id: number, categoryKey?: string) => void
  fetchFaqByCategory: (categoryKey: string, pageNumber: number, isLoadMore: boolean) => void
  handleCollapseCategory: (categoryKey: string) => void
}

const PAGE_SIZE = 5

const FaqCategoryGroup = forwardRef<HTMLDivElement, Props>((props, ref) => {
  const {
    tab,
    items,
    page,
    total,
    loadingCategory,
    loadingMoreCategory,
    openFaq,
    toggleFaq,
    fetchFaqByCategory,
    handleCollapseCategory,
  } = props

  const hasMore = items.length < total

  return (
    <div
      ref={ref}
      data-category={tab.key}
      className="scroll-mt-24 flex flex-col"
    >
      <h2 className="text-lg font-bold text-[#EB5E25] mb-3">
        {tab.value}
      </h2>
      <div className='bg-[#FFFFFF] flex flex-col rounded-[8px] p-4 min-h-[60px] justify-center'>
        {items.length > 0 ? (
          <AnimatePresence initial={false}>
            {items.map((item,index) => {
              const isLast = index === items.length - 1
              return (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  key={item.id}
                  transition={{ duration: 0.25 }}
                  className={`w-full overflow-hidden`}
                >
                  <div
                    onClick={() => toggleFaq(item.id, tab.key)}
                    className={`flex w-full cursor-pointer gap-1 flex-col p-3 rounded-[8px] transition-colors duration-300 md:hover:bg-[#FFF8F5] ${openFaq === item.id ? "bg-[#FFF8F5]" : ""}`}
                  >
                    <div className="flex flex-row  justify-between items-center w-full">
                      <div className="flex flex-col">
                        <p className="text-sm font-bold text-[#0A0A0A]">
                          {item.question}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleFaq(item.id, tab.key)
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
                          className="overflow-hidden"
                        >
                          <div
                            className="text-sm [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-1"
                            dangerouslySetInnerHTML={{ __html: item.answer || "" }}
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
        ) : (
          <div className="flex justify-center items-center py-2">
            {loadingCategory ? (
              <div className="text-sm text-gray-400 animate-pulse flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#EB5E25] animate-ping" />
                Đang tải câu hỏi...
              </div>
            ) : (
              <div className="h-6" />
            )}
          </div>
        )}
      </div>
      {hasMore ? (
        <div className="flex justify-center mt-3">
          <button
            type="button"
            disabled={loadingCategory || loadingMoreCategory}
            onClick={() =>
              fetchFaqByCategory(tab.key, page + 1, true)
            }
            className="text-sm font-medium text-[#EB5E25] disabled:opacity-60 flex items-center gap-2"
          >
            {loadingMoreCategory ? "Đang tải..." : "Xem thêm"}
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      ) : (
        items.length > PAGE_SIZE && (
          <div className="flex justify-center mt-3">
            <button
              type="button"
              onClick={() => handleCollapseCategory(tab.key)}
              className="text-sm font-medium text-[#EB5E25] flex items-center gap-2"
            >
              Rút gọn
              <ChevronUp className="h-6 w-6" />
            </button>
          </div>
        )
      )}
    </div>
  )
})

FaqCategoryGroup.displayName = 'FaqCategoryGroup'

export default FaqCategoryGroup
