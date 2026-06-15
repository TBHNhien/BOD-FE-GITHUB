import { useEffect, useState } from 'react'
import { RootState } from '@/redux/store/store'
import CustomerInfoForm from '@/views/Checkout/component/CustomerInfoForm'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'
import { MapPin, AlertTriangle } from 'lucide-react'

import { Form } from '@/components/ui/form'
import { showCustomToast } from '@/components/toast/CustomToast'

import {
  InformationRecurringOrderFormValues,
  informationRecurringOrderSchema,
} from '../schema'
import RecurringAddressForm from './RecurringAddressForm'
import RecurringScheduleForm from './RecurringScheduleForm'
import PaymentMethodList from '@/components/payment/PaymentMethodList'
import { PaymentMethodItem, TransportItem } from '@/interface/cart'
import Image from 'next/image'
import { formatPrice, getTransportIcon } from '@/lib/helper'
import { TaxInfo } from '../type'

interface RecurringInformationStepProps {
  onNextStep: (data: InformationRecurringOrderFormValues) => void
  initialData?: InformationRecurringOrderFormValues | null
  paymentData?: PaymentMethodItem[];
  selectedPayment?: string;
  selectedTransport?: TransportItem | null;
  onChangeSelectedPayment?: (paymentCode: string) => void;
  onGetTaxInfo?: (taxCode: string) => Promise<TaxInfo | null>;
  selectedLocation: { lat: string; long: string; fullAddress: string } | null
  setSelectedLocation: (val: { lat: string; long: string; fullAddress: string } | null) => void
  handleOpenTransport: () => void
  loadingCalculateFee?: boolean
  exceedLimitMessage?: string | null
}

const RecurringInformationStep = ({
  onNextStep,
  initialData,
  paymentData = [],
  selectedPayment = '',
  selectedTransport,
  onChangeSelectedPayment,
  onGetTaxInfo,
  selectedLocation,
  setSelectedLocation,
  handleOpenTransport,
  loadingCalculateFee,
  exceedLimitMessage
}: RecurringInformationStepProps) => {
  const user = useSelector((state: RootState) => state.auth.user)
  const defaultAddress = user?.defaultAddress

  const [isChangingAddress, setIsChangingAddress] = useState(false)

  useEffect(() => {
    if (!defaultAddress) {
      setIsChangingAddress(true)
    } else if (!initialData) {
      setIsChangingAddress(false)
    } else {
      setIsChangingAddress(initialData.address !== defaultAddress.fullAddress)
    }
  }, [initialData, defaultAddress])

  const form = useForm<InformationRecurringOrderFormValues>({
    resolver: zodResolver(informationRecurringOrderSchema),
    mode : 'onChange',
    defaultValues: initialData || {
      fullName: user?.fullName || '',
      phone: user?.phone || '',
      email: user?.email || '',
      isRedInvoice: false,
      companyName: '',
      taxCode: '',
      isTaxCodeVerified: false,
      companyAddress: '',
      invoiceEmail: '',
      city: '',
      ward: '',
      address: defaultAddress ? defaultAddress.fullAddress : '',
      interval: 1,
      frequency: '',
      timeZone: '(UTC+07:00) Bangkok, Hanoi, Jakarta',
      theseDays: [],
      theseHours: 8,
      theseMinutes: 0,
      note: '',
    },
  })

  const handleChangeAddress = () => {
    setIsChangingAddress(true)
    form.setValue('city', '')
    form.setValue('ward', '')
    form.setValue('address', '')
    setSelectedLocation(null)
  }

  const handleCancelChange = () => {
    setIsChangingAddress(false)
    form.setValue('address', defaultAddress?.fullAddress || '')
    form.setValue('city', '')
    form.setValue('ward', '')
  }

  const handleOpenTransportClick = () => {
    if (!selectedLocation) {
      form.setError('address', {
        type: 'manual',
        message: 'Vui lòng nhập địa chỉ nhận hàng trước khi chọn đơn vị vận chuyển.',
      }, { shouldFocus: true })

      showCustomToast({
        message: 'Vui lòng nhập địa chỉ nhận hàng trước khi chọn đơn vị vận chuyển.',
        type: 'error',
      })
      return
    }
    handleOpenTransport()
  }

  const reCheckInvoiceInfo = async (data: InformationRecurringOrderFormValues) => {
    if (!data.isRedInvoice || !data.taxCode || !onGetTaxInfo) {
      return data
    }

    const res = await onGetTaxInfo(data.taxCode.trim())

    if (!res) {
      form.setError(
        'taxCode',
        {
          type: 'manual',
          message: 'Mã số thuế không hợp lệ. Vui lòng nhập lại.',
        },
        { shouldFocus: true }
      )
      form.setValue('isTaxCodeVerified', false, {
        shouldDirty: true,
        shouldTouch: true,
      })
      return null
    }

    const nextData = {
      ...data,
      companyName: res.companyName || data.companyName,
      taxCode: res.taxCode || data.taxCode,
      companyAddress: res.address || data.companyAddress,
      isTaxCodeVerified: true,
    }

    form.setValue('companyName', nextData?.companyName || '')
    form.setValue('taxCode', nextData?.taxCode || '')
    form.setValue('companyAddress', nextData?.companyAddress || '')
    form.setValue('isTaxCodeVerified', true)

    return nextData
  }

  const onSubmit = async (data: InformationRecurringOrderFormValues) => {
    if (isChangingAddress && !selectedLocation) {
      form.setError(
        'address',
        {
          type: 'manual',
          message: 'Vui lòng chọn địa chỉ từ danh sách gợi ý.',
        },
        { shouldFocus: true }
      )
      return
    }
    const nextData = !data.isTaxCodeVerified
      ? await reCheckInvoiceInfo(data)
      : data
    if (!nextData) return
    onNextStep(nextData)
  }

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!isChangingAddress && defaultAddress) {
      const fieldsToValidate: (keyof InformationRecurringOrderFormValues)[] = [
        'fullName', 'phone', 'email', 'isRedInvoice',
        'interval', 'frequency', 'timeZone', 'theseDays', 'theseHours', 'theseMinutes',
      ]
      
      if (form.getValues('isRedInvoice')) {
        fieldsToValidate.push('companyName', 'taxCode', 'companyAddress', 'invoiceEmail')
      }

      const isValid = await form.trigger(fieldsToValidate)
      if (!isValid) return
      const data = form.getValues()
      const submitData = {
        ...data,
        address: defaultAddress.fullAddress,
        city: '',
        ward: '',
      }
      const nextData = !submitData.isTaxCodeVerified
        ? await reCheckInvoiceInfo(submitData)
        : submitData
      if (!nextData) return
      onNextStep(nextData)
    } else {
      form.handleSubmit(onSubmit, (errors) => {
        if (isChangingAddress && !selectedLocation && form.getValues('address')) {
          form.setError(
            'address',
            {
              type: 'manual',
              message: 'Vui lòng chọn địa chỉ từ danh sách gợi ý.',
            },
            { shouldFocus: true }
          )
        }
      })(e)
    }
  }

  return (
    <div>
      <Form {...form}>
        <form id="recurring-info-form" onSubmit={handleFormSubmit}>
          <div className="mt-2 flex w-full flex-col rounded-[8px] bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
            <div className="flex w-full items-center justify-between border-b p-4">
              <h3 className="text-base font-bold text-[#0A0A0A]">
                Thông tin khách hàng
              </h3>
            </div>
            <CustomerInfoForm
              control={form.control}
              watch={form.watch}
              setValue={form.setValue}
              trigger={form.trigger}
              onGetTaxInfo={onGetTaxInfo}
            />
          </div>

          <div className="mt-4 w-full flex flex-col bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)] rounded-[8px]">
            <div className="w-full border-b flex items-center p-4">
              <h3 className="text-base font-bold text-[#0A0A0A]">
                Chọn hình thức thanh toán
              </h3>
            </div>

            <div className="flex-1 p-4">
              <PaymentMethodList
                methods={paymentData}
                value={selectedPayment}
                onChange={onChangeSelectedPayment}
              />
            </div>
          </div>

          <div className="mt-4 w-full flex flex-col bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)] rounded-[8px]">
            <div className="w-full flex justify-between items-center border-b p-4">
              <h3 className="text-base font-bold text-[#0A0A0A]">
                Đơn vị vận chuyển
              </h3>
              {selectedTransport && (
                <button
                  type="button"
                  onClick={handleOpenTransportClick}
                  className="font-medium text-sm text-[#EB5E25] hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:opacity-50"
                >
                  Thay đổi
                </button>
              )}
            </div>
            {loadingCalculateFee ? (
              <div className="flex-1 py-3 px-4">
                <div className="w-full h-[56px] border rounded-[8px] border-[#E5E5E5] px-4 flex items-center justify-center bg-white">
                  <div className="flex items-center gap-2">
                    <span className="transport-dot" />
                    <span className="transport-dot" />
                    <span className="transport-dot" />
                  </div>
                </div>
              </div>
            ) : selectedTransport ? (
              <div className="flex-1 py-3 px-4">
                <div className="w-full flex justify-between border rounded-[8px] border-[#E5E5E5] py-2 px-4">
                  <div className="flex gap-3 items-center">
                    <Image
                      src={getTransportIcon(selectedTransport.code)}
                      alt="icon-transport"
                      width={40}
                      height={40}
                    />
                    <div className="flex flex-col">
                      <h3 className="text-sm font-normal text-[#0A0A0A]">
                        {selectedTransport.name}
                      </h3>
                      <p className="text-xs font-normal text-[#737373]">
                        Thời gian: <span>Dự kiến giao {selectedTransport?.expectedDeliveryDays || 1} ngày</span>
                      </p>
                    </div>
                  </div>
                  <p className={`text-xs ${exceedLimitMessage ? 'text-[#EA580C] italic' : 'text-[#0A0A0A]'}`}>
                    {exceedLimitMessage ? 'Thỏa thuận sau' : formatPrice(selectedTransport?.fee || 0)}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex-1 p-4">
                <button
                  type="button"
                  onClick={handleOpenTransportClick}
                  className="w-full py-2 text-[#737373] text-sm hover:cursor-pointer hover:opacity-85 px-4 flex items-center justify-center border rounded-[8px] border-[#E5E5E5] bg-white"
                >
                  {selectedLocation ? 'Vui lòng chọn đơn vị vận chuyển' : 'Vui lòng nhập địa chỉ nhận hàng'}
                </button>
              </div>
            )}
            {exceedLimitMessage && (
              <div className="mx-4 mb-3 flex items-center gap-2 rounded-[8px] border border-[#FFEDD5] bg-[#FFF8F5] p-3">
                <AlertTriangle className="shrink-0 text-[#EB5E25]" size={16} />
                <p className="text-sm font-medium leading-relaxed text-[#404040]">
                  {exceedLimitMessage}
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 flex w-full flex-col rounded-[8px] bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
            <div className="flex w-full items-center justify-between border-b p-4">
              <h3 className="text-base font-bold text-[#0A0A0A]">
                Địa chỉ nhận hàng
              </h3>
              {defaultAddress && isChangingAddress && (
                <button
                  type="button"
                  onClick={handleCancelChange}
                  className="text-sm font-medium text-[#737373] hover:underline"
                >
                  Hủy
                </button>
              )}
            </div>

            {defaultAddress && !isChangingAddress ? (
              <div className="flex items-center gap-2 px-4 py-3 text-sm text-[#0A0A0A]">
                <MapPin size={16} className="shrink-0 text-[#737373]" />
                <span className="flex-1">
                  <span className="text-[#737373]">Giao đến: </span>
                  {defaultAddress.fullAddress}
                </span>
                <button
                  type="button"
                  onClick={handleChangeAddress}
                  className="shrink-0 text-sm font-medium text-[#EB5E25] hover:underline"
                >
                  Thay đổi
                </button>
              </div>
            ) : (
              <div className="p-4">
                <RecurringAddressForm 
                  form={form} 
                  selectedLocation={selectedLocation}
                  setSelectedLocation={setSelectedLocation}
                />
              </div>
            )}
          </div>
          <div className="mt-4 flex w-full flex-col rounded-[8px] bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
            <div className="flex w-full items-center justify-between border-b p-4">
              <h3 className="text-base font-bold text-[#0A0A0A]">Đặt lịch</h3>
            </div>
            <div className="p-4">
              <RecurringScheduleForm form={form} />
            </div>
          </div>
        </form>
      </Form>
    </div>
  )
}

export default RecurringInformationStep
