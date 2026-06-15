import { useEffect, useState, useRef, useCallback } from 'react'
import { RecurringOrderEnum } from '@/constants/order'
import { ProductDetailInterface, ProductInterface } from '@/interface/product'
import { AnimatePresence, motion } from 'framer-motion'
import { Loader2, X } from 'lucide-react'

import { formatPrice } from '@/lib/helper'
 import { showCustomToast } from '@/components/toast/CustomToast'
import { sortDaysOfWeek, sortDaysOfMonth } from '../helper'

import { CreateRecurringOrderFormValues, DayEnum, FrequencyEnum, RecurringItemInterface, TaxInfo, dayOrder } from '../type'
import RecurringInformationStep from './RecurringInformationStep'
import RecurringOrdersTimeLine from './RecurringOrdersTimeLine'
import RecurringPickProductStep from './RecurringPickProductStep'
import RecurringProductDetail from './RecurringProductDetail'
import RecurringConfirmStep from './RecurringConfirmStep'
import { InformationRecurringOrderFormValues } from '../schema'
import { PaymentMethodItem, TransportItem } from '@/interface/cart'
import { User } from '@/interface/auth'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store/store'

interface Props {
  title?: string
  isOpen: boolean
  productList?: ProductInterface[]
  selectedListItem?: RecurringItemInterface[]
  loadingProducts?: boolean
  isSubmitting?: boolean
  totalPrice: number
  hasMore?: boolean
  paymentData?: PaymentMethodItem[];
  selectedPayment?: string;
  selectedTransport?: TransportItem | null;
  onChangeSelectedPayment?: (paymentCode: string) => void;
  onChangeSelectedTransport?: (transport: TransportItem) => void;
  onClose: (shouldConfirm?: boolean) => void
  onLoadMoreProducts?: () => void
  onChangeQuantity?: (item: ProductInterface, quantity: number) => void
  onViewDetailProduct?: (product: ProductInterface) => void
  detailProduct?: ProductDetailInterface | null
  onBackDetailProduct?: () => void
  onAddToList?: (item: ProductDetailInterface, quantity: number) => void
  recurringInfo?: InformationRecurringOrderFormValues | null
  onChangeRecurringInfo?: (info: InformationRecurringOrderFormValues) => void
  onSubmitOrder: (payload: CreateRecurringOrderFormValues) => void
  onGetTaxInfo?: (taxCode: string) => Promise<TaxInfo | null>;
  deliveryMethods: TransportItem[];
  onChangeDeliveryMethods: (methods: TransportItem[]) => void;
  loadingCalculateFee: boolean;
  onChangeLoadingCalculateFee: (loading: boolean) => void;
  openTransport: boolean;
  setOpenTransport: (open: boolean) => void;
  selectedStoreId: number | null;
  onChangeSelectedStoreId: (storeId: number | null) => void;
  onCalculateDeliveryFee: (location: { lat: string; long: string; fullAddress: string }) => Promise<void>;
  exceedLimitMessage?: string | null;
}

const CreateRecurringOrderModal = ({
  title = "Tạo đơn hàng định kỳ mới",
  isOpen,
  productList,
  selectedListItem = [],
  loadingProducts,
  isSubmitting,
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
  onChangeSelectedTransport,
  onSubmitOrder,
  onGetTaxInfo,
  deliveryMethods,
  onChangeDeliveryMethods,
  loadingCalculateFee,
  onChangeLoadingCalculateFee,
  openTransport,
  setOpenTransport,
  selectedStoreId,
  onChangeSelectedStoreId,
  onCalculateDeliveryFee,
  exceedLimitMessage,
}: Props) => {
  const [currentStep, setCurrentStep] = useState(RecurringOrderEnum.PICK_UP)
  const user: User = useSelector((state: RootState) => state.auth.user);
  const scrollRef = useRef(null);
  const [isResolvingStore, setIsResolvingStore] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<{
    lat: string
    long: string
    fullAddress: string
  } | null>(null)

  useEffect(() => {
    if (scrollRef.current) {
      (scrollRef.current).scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [currentStep, detailProduct]);

  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(RecurringOrderEnum.PICK_UP)
      setSelectedLocation(null)
      onChangeSelectedStoreId(null)
      onChangeDeliveryMethods([])
      onChangeLoadingCalculateFee(false)
      setOpenTransport(false)
    }
  }, [isOpen])

  const handleGoToInformationStep = async () => {
    setCurrentStep(RecurringOrderEnum.INFORMATION);
  }

  const handleGoToConfirmStep = async (data: InformationRecurringOrderFormValues) => {
    if (loadingCalculateFee) {
      showCustomToast({
        message: 'Đang tính phí vận chuyển, vui lòng chờ.',
        type: 'error',
      })
      return
    }

    if (!selectedLocation) {
      showCustomToast({
        message: 'Vui lòng chọn địa chỉ nhận hàng.',
        type: 'error',
      })
      return
    }

    if (!selectedStoreId || !selectedTransport) {
      showCustomToast({
        message: 'Vui lòng chọn đơn vị vận chuyển.',
        type: 'error',
      })
      return
    }

    onChangeRecurringInfo?.(data)
    setCurrentStep(RecurringOrderEnum.CONFIRMATION)
  }

  useEffect(() => {
    const calculateDeliveryFeeWhenEnterInfoStep = async () => {
      if (currentStep !== RecurringOrderEnum.INFORMATION) return
      if (!selectedListItem.length) return

      const defaultLocation =
        user?.defaultAddress?.lat && user?.defaultAddress?.long
          ? {
            lat: user.defaultAddress.lat,
            long: user.defaultAddress.long,
            fullAddress: user.defaultAddress.fullAddress,
          }
          : null

      if (!defaultLocation) return

      setSelectedLocation(defaultLocation)
      await onCalculateDeliveryFee(defaultLocation)
    }

    calculateDeliveryFeeWhenEnterInfoStep()
  }, [currentStep, onCalculateDeliveryFee])

  const handleChangeLocation = async (location: {
    lat: string
    long: string
    fullAddress: string
  } | null) => {
    setSelectedLocation(location)

    if (!location) {
      onChangeSelectedStoreId(null)
      onChangeDeliveryMethods([])
      onChangeSelectedTransport?.(null)
      return
    }

    await onCalculateDeliveryFee(location)
  }

  const handleOpenTransport = useCallback(() => {
    if (!selectedLocation) {
      showCustomToast({
        message: 'Vui lòng nhập địa chỉ nhận hàng trước khi chọn đơn vị vận chuyển.',
        type: 'error',
      })
      return
    }

    if (!deliveryMethods.length) {
      showCustomToast({
        message: 'Không thể tính phí vận chuyển. Vui lòng thử lại.',
        type: 'error',
      })
      return
    }

    setOpenTransport(true)
  }, [selectedLocation, deliveryMethods, setOpenTransport])

  const handleClose = () => {
    if (isSubmitting || isResolvingStore) return
    const hasSelectedItems = selectedListItem.length > 0
    onClose(currentStep >= RecurringOrderEnum.INFORMATION || hasSelectedItems)
  }

  const buildPayload = (info: InformationRecurringOrderFormValues, storeId: number): CreateRecurringOrderFormValues => {
    const timeOfDay = `${String(info.theseHours).padStart(2, '0')}:${String(info.theseMinutes).padStart(2, '0')}`
    const frequency = info.frequency as FrequencyEnum
    const isMonthly = frequency === FrequencyEnum.Monthly
    const isDaily = frequency === FrequencyEnum.Daily
    const days = info.theseDays as DayEnum[]
    return {
      storeId,
      userId: user.id,
      paymentMethod: selectedPayment,
      frequency,
      scheduleConfig: {
        interval: info.interval,
        timeOfDay,
        daysOfWeek: isMonthly || isDaily ? null : sortDaysOfWeek(days),
        daysOfMonth: isMonthly ? sortDaysOfMonth(info.theseDays) : null,
      },
      note: info.note || null,
      buyer: {
        phone: user.phone,
        fullName: user.fullName,
        address: user?.defaultAddress?.fullAddress || info.address,
        email: user.email,
      },
      shipping: {
        phone: info.phone,
        fullName: info.fullName,
        address: info.address,
        email: info.email,
        latitude: selectedLocation?.lat || null,
        longitude: selectedLocation?.long || null,
      },
      invoice: {
        companyName: info.isRedInvoice ? info?.companyName || null : null,
        address: info.isRedInvoice ? info?.companyAddress || null : null,
        email: info.isRedInvoice ? info?.invoiceEmail || null : null,
        taxCode: info.isRedInvoice ? info?.taxCode || null : null,
      },
      deliveryMethod: selectedTransport ? selectedTransport?.code || null : null,
      items: selectedListItem.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
    }
  }

  const handleSubmitRecurringOrder = async () => {
    if (!recurringInfo) return

    if (!selectedLocation) {
      showCustomToast({
        message: 'Vui lòng chọn địa chỉ nhận hàng trước khi đặt đơn.',
        type: 'error',
      })
      return
    }

    if (!selectedStoreId) {
      showCustomToast({
        message: 'Chưa xác định được cửa hàng giao hàng.',
        type: 'error',
      })
      return
    }

    if (!selectedTransport) {
      showCustomToast({
        message: 'Vui lòng chọn đơn vị vận chuyển.',
        type: 'error',
      })
      return
    }

    try {
      setIsResolvingStore(true)
      await onSubmitOrder(buildPayload(recurringInfo, selectedStoreId))
    } finally {
      setIsResolvingStore(false)
    }
  }

  const currentItemQuantity = detailProduct ? selectedListItem.find((item) => item.id === detailProduct.id)?.quantity || 1 : 1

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
              <div className="md:p-6 p-4">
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

              <div ref={scrollRef} className="flex-1 overflow-x-hidden overflow-y-auto md:px-6 px-4 pb-2">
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
                          initialQuantity={currentItemQuantity}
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
                          onNextStep={(data) => handleGoToConfirmStep(data)}
                          onGetTaxInfo={onGetTaxInfo}
                          paymentData={paymentData}
                          selectedPayment={selectedPayment}
                          selectedTransport={selectedTransport}
                          onChangeSelectedPayment={onChangeSelectedPayment}
                          selectedLocation={selectedLocation}
                          setSelectedLocation={handleChangeLocation}
                          handleOpenTransport={handleOpenTransport}
                          loadingCalculateFee={loadingCalculateFee}
                          exceedLimitMessage={exceedLimitMessage}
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
                          exceedLimitMessage={exceedLimitMessage}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="border-t border-[#E5E5E5] md:px-6 px-4">
                {currentStep === RecurringOrderEnum.PICK_UP && (
                  <div className="md:h-[70px] h-[55px] flex items-center justify-end">
                    <div className="flex items-center gap-6">
                      <div className="flex flex-col text-right">
                        {
                          totalPrice > 0 && (
                            <>
                              <span className="text-sm font-medium text-[#737373] leading-5">
                                Tạm tính
                              </span>
                              <span className="text-lg font-bold text-[#EB5E25] leading-7">
                                {formatPrice(totalPrice)}
                              </span>
                            </>
                          )
                        }
                      </div>
                      <button
                        className="h-10 rounded-lg bg-[#EB5E25] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        disabled={!totalPrice}
                        onClick={handleGoToInformationStep}
                      >
                        Tiếp tục
                      </button>
                    </div>
                  </div>
                )}
                {currentStep === RecurringOrderEnum.INFORMATION && (
                  <div className="md:h-[70px] h-[55px] flex items-center justify-between">
                    <button
                      className="h-10 w-fit rounded-lg border border-[#E5E5E5] px-4 py-2 text-sm font-medium text-[#0A0A0A]"
                      onClick={() => setCurrentStep(0)}
                    >
                      Quay lại
                    </button>
                    <div className="flex items-center gap-6">
                      <div className="flex flex-col text-right">
                        <span className="text-sm font-medium text-[#737373] leading-5">
                          Tạm tính
                        </span>
                        <span className="text-lg font-bold text-[#EB5E25] leading-7">
                          {formatPrice(totalPrice + (exceedLimitMessage ? 0 : (selectedTransport?.fee || 0)))}
                        </span>
                      </div>
                      <button
                        type="submit"
                        form="recurring-info-form"
                        className="h-10 w-fit rounded-lg bg-[#EB5E25] px-4 py-2 text-sm font-medium text-white"
                      >
                        Tiếp tục
                      </button>
                    </div>
                  </div>
                )}
                {currentStep === RecurringOrderEnum.CONFIRMATION && (
                  <div className="md:h-[70px] h-[55px] flex items-center justify-between">
                    <button
                      className="h-10 w-fit rounded-lg border border-[#E5E5E5] px-4 py-2 text-sm font-medium text-[#0A0A0A] disabled:cursor-not-allowed disabled:opacity-50"
                      onClick={() => setCurrentStep(1)}
                      disabled={isSubmitting}
                    >
                      Quay lại
                    </button>
                    <div className="flex items-center gap-6">
                      <div className="flex flex-col text-right">
                        <span className="text-sm font-medium text-[#737373] leading-5">
                          Tạm tính
                        </span>
                        <span className="text-lg font-bold text-[#EB5E25] leading-7">
                          {formatPrice(totalPrice + (exceedLimitMessage ? 0 : (selectedTransport?.fee || 0)))}
                        </span>
                      </div>
                      <button
                        className="flex items-center justify-center gap-2 h-10 w-fit rounded-lg bg-[#EB5E25] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
                        onClick={handleSubmitRecurringOrder}
                        disabled={isSubmitting || isResolvingStore}
                      >
                        {(isSubmitting || isResolvingStore) && <Loader2 size={15} className="animate-spin" />}
                        {isSubmitting
                          ? 'Đang tạo...'
                          : isResolvingStore
                            ? 'Đang tìm cửa hàng...'
                            : 'Xác nhận'}
                      </button>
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
