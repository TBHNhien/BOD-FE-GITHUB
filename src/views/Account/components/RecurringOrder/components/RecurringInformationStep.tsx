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

interface RecurringInformationStepProps {
  onNextStep: () => void
}

const RecurringInformationStep = ({
  onNextStep,
}: RecurringInformationStepProps) => {
  const user = useSelector((state: RootState) => state.auth.user)

  const form = useForm<InformationRecurringOrderFormValues>({
    resolver: zodResolver(informationRecurringOrderSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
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

  useEffect(() => {
    form.reset({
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
    })
  }, [user, form])

  const onSubmit = (data: InformationRecurringOrderFormValues) => {
    console.log('Form data:', data)
    onNextStep()
  }

  return (
    <div>
      <Form {...form}>
        <form id="recurring-info-form" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex w-full flex-col rounded-[8px] bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
            <div className="flex w-full items-center justify-between border-b p-4">
              <h3 className="text-base font-bold text-[#0A0A0A]">
                Thông tin khách hàng
              </h3>
            </div>

            <CustomerInfoForm control={form.control} watch={form.watch} />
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
