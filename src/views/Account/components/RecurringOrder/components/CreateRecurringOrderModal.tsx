import { RecurringOrderEnum } from '@/constants/order'
import { ProductInterface } from '@/interface/product'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useState } from 'react'

import { formatPrice } from '@/lib/helper'

import RecurringOrdersTimeLine from './RecurringOrdersTimeLine'
import RecurringPickProductStep from './RecurringPickProductStep'

interface Props {
  isOpen: boolean
  productList?: ProductInterface[]
  loadingProducts?: boolean
  totalPrice: number
  hasMore?: boolean
  onClose: () => void
  onLoadMoreProducts?: () => void
}

const CreateRecurringOrderModal = ({
  isOpen,
  productList,
  loadingProducts,
  totalPrice,
  hasMore,
  onClose,
  onLoadMoreProducts,
}: Props) => {
  const [currentStep, setCurrentStep] = useState(RecurringOrderEnum.PICK_UP)


  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="bg-black/40 fixed inset-0 z-40 bg-[rgba(0,0,0,0.5)]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 py-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative flex max-h-full w-full max-w-[1200px] flex-col overflow-hidden rounded-[10px] bg-white shadow-lg">
              <div className="p-6">
                <h3 className="text-lg font-bold leading-none text-[#0A0A0A]">
                  Tạo đơn hàng định kỳ mới
                </h3>
                <button
                  onClick={onClose}
                  className="hover:text-black absolute right-4 top-4 text-gray-500"
                >
                  <X size={24} />
                </button>
              </div>

              <div
                className="flex-1 overflow-y-auto px-6 pb-2 pt-6"
              >
                <div className="mb-6 w-full">
                  <RecurringOrdersTimeLine
                    status={currentStep as RecurringOrderEnum}
                  />
                </div>

                <div className="flex min-h-[500px] flex-col overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    {currentStep === RecurringOrderEnum.PICK_UP && (
                      <motion.div
                        key="step1"
                        initial={{ x: 40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -40, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex-1"
                      >
                        <RecurringPickProductStep 
                          productList={productList}
                          loadingProducts={loadingProducts}
                          hasMore={hasMore}
                          onLoadMoreProducts={onLoadMoreProducts}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="border-t border-[#E5E5E5] px-6 py-2">
                {currentStep === RecurringOrderEnum.PICK_UP && (
                  <div className="flex items-center justify-between">
                    <button
                      className="rounded-lg bg-[#EB5E25] px-8 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
                      onClick={() =>
                        setCurrentStep(RecurringOrderEnum.INFORMATION)
                      }
                    >
                      Tiếp tục
                    </button>
                    <div className="flex flex-col text-right">
                      <span className="text-sm font-medium text-[#737373]">
                        Tạm tính
                      </span>
                      <span className="text-lg font-bold text-[#EB5E25]">
                        {formatPrice(totalPrice)}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default CreateRecurringOrderModal
