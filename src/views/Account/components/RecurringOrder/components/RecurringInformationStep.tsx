import { useEffect } from 'react'
import { RootState } from '@/redux/store/store'
import CustomerInfoForm from '@/views/Checkout/component/CustomerInfoForm'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'

import { Form } from '@/components/ui/form'

import {
  InformationRecurringOrderFormValues,
  informationRecurringOrderSchema,
} from '../schema'
import RecurringAddressForm from './RecurringAddressForm'
import RecurringScheduleForm from './RecurringScheduleForm'
import PaymentMethodList from '@/components/payment/PaymentMethodList'
import { PaymentMethodItem } from '@/interface/cart'
import Image from 'next/image'
import { formatPrice, getTransportIcon } from '@/lib/helper'

interface RecurringInformationStepProps {
  onNextStep: (data: InformationRecurringOrderFormValues) => void
  initialData?: InformationRecurringOrderFormValues | null
  paymentData?: PaymentMethodItem[];
  selectedPayment?: string;
  selectedTransport?: any;
  onChangeSelectedPayment?: (paymentCode: string) => void;
}

const RecurringInformationStep = ({
  onNextStep,
  initialData,
  paymentData = [],
  selectedPayment = '',
  selectedTransport,
  onChangeSelectedPayment,
}: RecurringInformationStepProps) => {
  const user = useSelector((state: RootState) => state.auth.user)

  const form = useForm<InformationRecurringOrderFormValues>({
    resolver: zodResolver(informationRecurringOrderSchema),
    defaultValues: initialData || {
      fullName: user?.fullName || '',
      phone: user?.phone || '',
      email: user?.email || '',
      isRedInvoice: false,
      companyName: '',
      taxCode: '',
      companyAddress: '',
      invoiceEmail: '',
      city: '',
      ward: '',
      address: '',
      interval: 1,
      frequency: '',
      timeZone: '(UTC+07:00) Bangkok, Hanoi, Jakarta',
      theseDays: [],
      theseHours: 8,
      theseMinutes: 0,
      note: '',
    },
  })

  const onSubmit = (data: InformationRecurringOrderFormValues) => {
    onNextStep(data)
  }

  return (
    <div>
      <Form {...form}>
        <form id="recurring-info-form" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="mt-2 flex w-full flex-col rounded-[8px] bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
            <div className="flex w-full items-center justify-between border-b p-4">
              <h3 className="text-base font-bold text-[#0A0A0A]">
                Thông tin khách hàng
              </h3>
            </div>

            <CustomerInfoForm control={form.control} watch={form.watch} />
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
            </div>            
            {
              selectedTransport && (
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
                          Thời gian: <span>Dự kiến giao 1 ngày</span>
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-[#0A0A0A]">
                      {formatPrice(selectedTransport.fee || 0)}
                    </p>
                  </div>
                </div>
              )
                
            }
          </div>

          <div className="mt-4 flex w-full flex-col rounded-[8px] bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
            <div className="flex w-full items-center justify-between border-b p-4">
              <h3 className="text-base font-bold text-[#0A0A0A]">
                Địa chỉ nhận hàng
              </h3>
            </div>

            <div className="p-4">
              <RecurringAddressForm form={form} />
            </div>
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
