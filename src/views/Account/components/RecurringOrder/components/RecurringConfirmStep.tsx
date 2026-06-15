import Image from 'next/image'
import { PaymentMethodItem, TransportItem } from '@/interface/cart'
import ProductItem from '@/views/CartPage/components/ProductItem'
import { AlertTriangle, Info, Mail, MapPin, Phone, User } from 'lucide-react'

import { formatPrice, getTransportIcon } from '@/lib/helper'
import PaymentMethodList from '@/components/payment/PaymentMethodList'

import { getFormattedPreview, formatScheduleDays } from '../helper'
import { InformationRecurringOrderFormValues } from '../schema'
import { FrequencyEnum, RecurringItemInterface } from '../type'
import RecurringConfirmProductList from './RecurringConfirmProductList'
import RecurringProductItem from './RecurringProductItem'

interface RecurringConfirmStepProps {
  selectedListItem: RecurringItemInterface[]
  recurringInfo: InformationRecurringOrderFormValues | null
  totalPrice: number
  paymentData?: PaymentMethodItem[]
  selectedPayment?: string
  selectedTransport?: TransportItem
  exceedLimitMessage?: string | null
}

const RecurringConfirmStep = ({
  selectedListItem,
  recurringInfo,
  totalPrice,
  paymentData = [],
  selectedPayment,
  selectedTransport,
  exceedLimitMessage,
}: RecurringConfirmStepProps) => {
  if (!recurringInfo) return null

  const scheduleText = `${recurringInfo.interval} ${recurringInfo.frequency === FrequencyEnum.Weekly ? 'tuần' : recurringInfo.frequency === FrequencyEnum.Monthly ? 'tháng' : 'ngày'}`
  const timeText = `${String(recurringInfo.theseHours).padStart(2, '0')}:${String(recurringInfo.theseMinutes).padStart(2, '0')}`


  return (
    <div className="flex flex-col gap-4">
      <RecurringConfirmProductList
        selectedListItem={selectedListItem}
        totalPrice={totalPrice}
        selectedTransport={selectedTransport}
        exceedLimitMessage={exceedLimitMessage}
      />

      <div className="flex w-full flex-col rounded-[8px] bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
        <div className="flex w-full items-center border-b p-4">
          <h3 className="text-base font-bold text-[#0A0A0A]">
            Chọn hình thức thanh toán
          </h3>
        </div>

        <div className="flex-1 p-4">
          <PaymentMethodList
            methods={paymentData}
            value={selectedPayment}
            onChange={() => {}}
          />
        </div>
      </div>

      <div className=" flex w-full flex-col rounded-[8px] bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
        <div className="flex w-full items-center justify-between border-b p-4">
          <h3 className="text-base font-bold text-[#0A0A0A]">
            Đơn vị vận chuyển
          </h3>
        </div>
        {selectedTransport && (
          <div className="flex-1 px-4 py-3">
            <div className="flex w-full justify-between rounded-[8px] border border-[#E5E5E5] px-4 py-2">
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
              <p className={`text-xs ${exceedLimitMessage ? 'text-[#EA580C] italic' : 'text-[#0A0A0A]'}`}>
                {exceedLimitMessage ? 'Thỏa thuận sau' : formatPrice(selectedTransport?.fee || 0)}
              </p>
            </div>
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

      <div className="flex w-full flex-col rounded-[8px] bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
        <div className="flex w-full items-center justify-between border-b p-4">
          <h3 className="text-base font-bold text-[#0A0A0A]">
            Thông tin nhận hàng
          </h3>
        </div>
        <div className="flex flex-col gap-3 p-4 text-sm text-[#0A0A0A]">
          <div className="flex flex-col items-start gap-2">
            <div className="flex gap-2">
              <User size={18} className="mt-0.5 shrink-0 text-[#737373]" />
              <span className="font-medium text-[#737373]">
                {recurringInfo.fullName}
              </span>
            </div>
            <div className="flex gap-2">
              <Phone size={18} className="mt-0.5 shrink-0 text-[#737373]" />
              <span className="text-[#737373]">{recurringInfo.phone}</span>
            </div>
            <div className="flex gap-2">
              <Mail size={18} className="mt-0.5 shrink-0 text-[#737373]" />
              <span className="text-[#737373]">{recurringInfo.email}</span>
            </div>
            <div className="flex gap-2">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[#737373]" />
              <span className="text-[#737373]">
                {recurringInfo?.address}
              </span>
            </div>

            {recurringInfo.isRedInvoice && (
              <div className="flex flex-col gap-2">
                <h3 className="text-base font-medium text-[#0A0A0A]">
                  Hóa đơn đỏ:
                </h3>
                <p>
                  <span className="text-[#737373]">Tên công ty:</span> {recurringInfo?.companyName || '--'}
                </p>
                <p>
                  <span className="text-[#737373]">Mã số thuế:</span> {recurringInfo?.taxCode || '--'}
                </p>
                <p>
                  <span className="text-[#737373]">Địa chỉ công ty:</span> {recurringInfo?.companyAddress || '--'}
                </p>
                <p>
                  <span className="text-[#737373]">Email nhận hoá đơn điện tử:</span> {recurringInfo?.invoiceEmail || '--'}
                </p>
              </div>
            )}
          </div>

          {recurringInfo.note && (
            <div className="mt-2 rounded-md bg-[#F5F5F5] p-3 text-sm italic text-[#737373]">
              Ghi chú: {recurringInfo.note}
            </div>
          )}
        </div>
      </div>

      <div className="flex w-full flex-col rounded-[8px] bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
        <div className="flex w-full items-center justify-between border-b p-4">
          <h3 className="text-base font-bold text-[#0A0A0A]">Lịch đặt hàng</h3>
        </div>
        <div className="flex flex-col gap-2 p-4 text-sm text-[#0A0A0A]">
          <p>
            <span className="text-[#737373]">Tần suất:</span> Mỗi {scheduleText}
          </p>
          <p>
            <span className="text-[#737373]">Ngày đặt:</span>{' '}
            {formatScheduleDays(recurringInfo.theseDays, recurringInfo.frequency)}
          </p>
          <p>
            <span className="text-[#737373]">Thời gian:</span> {timeText}
          </p>
          <p>
            <span className="text-[#737373]">Múi giờ:</span>{' '}
            {recurringInfo.timeZone}
          </p>
          <div className="flex items-center gap-2 rounded-[8px] border border-[#FFEDD5] bg-[#FFF8F5] p-3">
            <Info className="shrink-0 text-[#EB5E25]" size={16} />
            <p className="text-sm font-medium leading-relaxed text-[#404040]">
              {getFormattedPreview({
                interval: recurringInfo.interval,
                frequency: recurringInfo.frequency,
                theseDays: recurringInfo.theseDays,
                theseHours: recurringInfo.theseHours,
                theseMinutes: recurringInfo.theseMinutes,
              })}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecurringConfirmStep
