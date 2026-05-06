import { useEffect, useState } from 'react'
import { RecurringOrderEnum } from '@/constants/order'
import { ProductDetailInterface, ProductInterface } from '@/interface/product'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

import { formatPrice } from '@/lib/helper'

import { RecurringItemInterface } from '../type'
import RecurringInformationStep from './RecurringInformationStep'
import RecurringOrdersTimeLine from './RecurringOrdersTimeLine'
import RecurringPickProductStep from './RecurringPickProductStep'
import RecurringProductDetail from './RecurringProductDetail'
import RecurringConfirmStep from './RecurringConfirmStep'
import { InformationRecurringOrderFormValues } from '../schema'
import { showCustomToast } from '@/components/toast/CustomToast'
import { PaymentMethodItem } from '@/interface/cart'

interface Props {
  title?: string
  isOpen: boolean
  productList?: ProductInterface[]
  selectedListItem?: RecurringItemInterface[]
  loadingProducts?: boolean
  totalPrice: number
  hasMore?: boolean
  paymentData?: PaymentMethodItem[];
  selectedPayment?: string;
  selectedTransport?: any;
  onChangeSelectedPayment?: (paymentCode: string) => void;
  onClose: (shouldConfirm?: boolean) => void
  onLoadMoreProducts?: () => void
  onChangeQuantity?: (item: ProductInterface, quantity: number) => void
  onViewDetailProduct?: (product: ProductInterface) => void
  detailProduct?: ProductDetailInterface | null
  onBackDetailProduct?: () => void
  onAddToList?: (item: ProductDetailInterface, quantity: number) => void
  recurringInfo?: InformationRecurringOrderFormValues | null
  onChangeRecurringInfo?: (info: InformationRecurringOrderFormValues) => void
}

const CreateRecurringOrderModal = ({
  title = "Tạo đơn hàng định kỳ mới",
  isOpen,
  productList,
  selectedListItem = [],
  loadingProducts,
  totalPrice,
  hasMore,
  onClose,
  onLoadMoreProducts,
  onChangeQuantity,
  onViewDetailProduct,
  detailProduct,
  onBackDetailProduct,
  onAddToList,
  recurringInfo,
  onChangeRecurringInfo,
  paymentData = [],
  selectedPayment = '',
  selectedTransport,
  onChangeSelectedPayment,
}: Props) => {
  const [currentStep, setCurrentStep] = useState(RecurringOrderEnum.PICK_UP)

  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(RecurringOrderEnum.PICK_UP)
    }
  }, [isOpen])

  const handleClose = () => {
    const hasSelectedItems = selectedListItem.length > 0
    onClose(currentStep >= RecurringOrderEnum.INFORMATION || hasSelectedItems)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="bg-black/40 fixed inset-0 z-40 bg-[rgba(0,0,0,0.5)]"
            onClick={handleClose}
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
                  {title}
                </h3>
                <button
                  onClick={handleClose}
                  className="hover:text-black absolute right-4 top-4 text-gray-500"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-x-hidden overflow-y-auto px-6 pb-2">
                <div className="w-full">
                  <RecurringOrdersTimeLine
                    status={currentStep as RecurringOrderEnum}
                  />
                </div>

                <div className="flex min-h-[500px] flex-col ">
                  <AnimatePresence mode="wait" initial={false}>
                    {currentStep === RecurringOrderEnum.PICK_UP && detailProduct && (
                      <motion.div
                        key="step1-detail"
                        initial={{ x: 40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 40, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex-1"
                      >
                        <RecurringProductDetail
                          product={detailProduct}
                          onBack={onBackDetailProduct}
                          onAddToList={onAddToList} 
                        />
                      </motion.div>
                    )}
                    {currentStep === RecurringOrderEnum.PICK_UP && !detailProduct && (
                      <motion.div
                        key="step1-list"
                        initial={{ x: -40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -40, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex-1"
                      >
                        <RecurringPickProductStep
                          productList={productList}
                          selectedListItem={selectedListItem}
                          loadingProducts={loadingProducts}
                          hasMore={hasMore}
                          onLoadMoreProducts={onLoadMoreProducts}
                          onChangeQuantity={onChangeQuantity}
                          onViewDetailProduct={onViewDetailProduct}
                        />
                      </motion.div>
                    )}
                    {currentStep === RecurringOrderEnum.INFORMATION && (
                      <motion.div
                        key="step2"
                        initial={{ x: 40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -40, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex-1"
                      >
                        <RecurringInformationStep
                          initialData={recurringInfo}
                          onNextStep={(data) => {
                            onChangeRecurringInfo?.(data)
                            setCurrentStep(2)
                          }}
                          paymentData={paymentData}
                          selectedPayment={selectedPayment}
                          selectedTransport={selectedTransport}
                          onChangeSelectedPayment={onChangeSelectedPayment}
                        />
                      </motion.div>
                    )}
                    {currentStep === RecurringOrderEnum.CONFIRMATION && (
                      <motion.div
                        key="step3"
                        initial={{ x: 40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -40, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex-1"
                      >
                        <RecurringConfirmStep 
                          selectedListItem={selectedListItem}
                          recurringInfo={recurringInfo}
                          totalPrice={totalPrice}
                          paymentData={paymentData}
                          selectedPayment={selectedPayment}
                          selectedTransport={selectedTransport}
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
                      className="rounded-lg bg-[#EB5E25] px-8 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                      disabled={!totalPrice}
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
                {currentStep === RecurringOrderEnum.INFORMATION && (
                  <div className="flex items-center justify-between">
                    <button
                      className="w-fit rounded-lg border border-[#E5E5E5] px-4 py-2 text-sm font-medium text-[#0A0A0A]"
                      onClick={() => setCurrentStep(0)}
                    >
                      Quay lại
                    </button>
                    <button
                      type="submit"
                      form="recurring-info-form"
                      className="w-fit rounded-lg bg-[#EB5E25] px-4 py-2 text-sm font-medium text-white"
                    >
                      Tiếp tục
                    </button>
                  </div>
                )}
                {currentStep === RecurringOrderEnum.CONFIRMATION && (
                  <div className="flex items-center justify-between">
                    <button
                      className="w-fit rounded-lg border border-[#E5E5E5] px-4 py-2 text-sm font-medium text-[#0A0A0A]"
                      onClick={() => setCurrentStep(1)}
                    >
                      Quay lại
                    </button>
                    <button
                      className="w-fit rounded-lg bg-[#EB5E25] px-4 py-2 text-sm font-medium text-white"
                      onClick={()=>{
                        showCustomToast({ message: "Đơn hàng đã được tạo thành công!", type: "success" })
                      }}
                    >
                      Xác nhận
                    </button>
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
