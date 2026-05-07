import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { ORDER_STATUS_UI, mapOrderStatus } from '@/constants/order'
import { RecurringOrderDetailInterface } from '@/interface/order'
import { ChevronRight, Info } from 'lucide-react'

import { formatDate, formatPrice, getPaymentIcon } from '@/lib/helper'
import { showCustomToast } from '@/components/toast/CustomToast'

import CustomerInfoItem from '../../Order/components/CustomerInfoItem'
import ProductOrder from '../../Order/components/ProductOrder'
import { getFormattedPreview } from '../helper'

interface RecurringOrderDetailProps {
  showBackIcon?: boolean
}

type GeneratedOrderHistoryItem = {
  id: number
  code: string
  status: string
  createdTime: string
  expectedDeliveredTime?: string
  total: number
}

const RecurringOrderDetail = ({
  showBackIcon = true,
}: RecurringOrderDetailProps) => {
  const router = useRouter()
  const [order, setOrder] = useState<RecurringOrderDetailInterface | undefined>(
    undefined
  )
  const [generatedOrders, setGeneratedOrders] = useState<
    GeneratedOrderHistoryItem[]
  >([])

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code)

      showCustomToast({
        message: 'Đã copy mã đơn hàng',
        type: 'success',
      })
    } catch (error) {
      showCustomToast({
        message: 'Copy thất bại',
        type: 'error',
      })
    }
  }

  useEffect(() => {
    setOrder({
      items: [
        {
          productId: 467,
          imageUrl: 'images/9a3e8a09_16.png',
          name: 'Pinky Egg 4',
          price: 50000,
          discount: 0,
          quantity: 1,
          total: 50000,
          type: 'Single',
          source: 'Buy',
          options: [],
          sku: 'PROD1556',
          promotionCode: null,
        },
      ],
      events: [],
      orderCount: 65,
      id: 1780,
      userId: 21,
      storeId: 1,
      code: 'MBF260424XTN92T',
      createdTime: '2026-04-24T02:55:46.227567Z',
      note: '',
      deliveryStatus: '',
      voucher: null,
      status: 'Cancelled',
      type: 'Delivery',
      total: 80000,
      customer: {
        phone: '+84354112074',
        fullName: 'Phạm Đình Dương',
        address: '159/43/8 Bach Dang, Buôn Đôn, Đắk Lắk',
        email: 'phamdinhduongkt@gmail.com',
      },
      invoice: {
        companyName: '',
        address: '',
        email: '',
        taxCode: '',
      },
      shipping: {
        phone: '+84354112074',
        fullName: 'Phạm Đình Dương',
        address: '159/43/8 Bach Dang, Buôn Đôn, Đắk Lắk',
        email: 'phamdinhduongkt@gmail.com',
        createdTime: '2026-04-24T02:55:43.978Z',
        expectedDeliveredTime: '2026-04-24T02:55:43.978Z',
        amount: 30000,
        deliveryMethodId: 1,
      },
      store: {
        name: 'Tổng kho Mebi Farm - Tân Bình',
        address: 'Số 8 Ấp Bắc',
        pusleUrl: '',
        tableCode: '',
        username: '',
        password: '',
        code: 'STR0026',
        stationCode: '',
        openTime: '07:00:00',
        closeTime: '18:42:00',
        latitude: 60.17549,
        longitude: 10.15489,
        phoneNumber: null,
      },
      payment: {
        id: 1304,
        amount: 80000,
        paymentMethod: 'BankTransfer',
        paymentProvider: 'BANKTRANSFER',
        status: 'Unpaid',
        transCount: 0,
      },
      getAccessories: false,
      createdSource: 'MobileApp',
      cancellationReason: null,
      posOrder: null,
    })
    setGeneratedOrders([
      {
        id: 1780,
        code: 'MBF260424XTN92T',
        status: 'Cancelled',
        createdTime: '2026-04-24T02:55:46.227567Z',
        expectedDeliveredTime: '2026-04-24T10:00:00.000Z',
        total: 80000,
      },
      {
        id: 1772,
        code: 'MBF230424QAZ81K',
        status: 'Completed',
        createdTime: '2026-04-23T03:15:21.102Z',
        expectedDeliveredTime: '2026-04-23T10:00:00.000Z',
        total: 150000,
      },
      {
        id: 1764,
        code: 'MBF220424PLM72R',
        status: 'Shipping',
        createdTime: '2026-04-22T01:40:11.887Z',
        expectedDeliveredTime: '2026-04-22T10:00:00.000Z',
        total: 120000,
      },
    ])
  }, [])
  const getOriginalUnitPrice = (
    item: RecurringOrderDetailInterface['items'][number]
  ) => {
    return Number(item.price || 0)
  }

  const getUnitDiscount = (
    item: RecurringOrderDetailInterface['items'][number]
  ) => {
    return Number(item.discount || 0)
  }
  const getFinalUnitPrice = (
    item: RecurringOrderDetailInterface['items'][number]
  ) => {
    return Math.max(getOriginalUnitPrice(item) - getUnitDiscount(item), 0)
  }

  const getFinalLinePrice = (
    item: RecurringOrderDetailInterface['items'][number]
  ) => {
    return getFinalUnitPrice(item) * Number(item.quantity || 0)
  }

  const subtotal =
    order?.items?.reduce((sum, item) => {
      return sum + getFinalLinePrice(item)
    }, 0) ?? 0

  const voucherDiscount = Number(order?.voucher?.amount || 0)
  const shippingFee = Number(order?.shipping?.amount || 0)
  const finalTotal = subtotal - voucherDiscount + shippingFee

  if (!order) {
    return null
  }

  return (
    <>
      <div className="flex w-full flex-col">
        <div className="flex w-full flex-col justify-between border-b border-[#E5E5E5] p-4 md:flex-row">
          {showBackIcon && (
            <div className="flex items-center gap-5">
              <button
                className="h-6 w-6"
                onClick={() => router.push('/account?tab=recurring-order')}
              >
                <Image src={appImages.backButton} alt="icon-back" />
              </button>
              <p className="text-base font-bold text-[#0A0A0A]">
                Chi tiết đơn hàng
              </p>
            </div>
          )}
          <div className="flex flex-col items-start gap-3 md:flex-row md:items-center">
            <div className="order-2 flex items-start gap-3 md:order-1 md:items-center">
              <div className="h-5 w-5">
                <Image src={appImages.iconCalendarCart} alt="icon-calendar" />
              </div>
              <span className="text-lg font-normal text-[#737373]">
                {order.shipping?.createdTime
                  ? formatDate(order.shipping.createdTime)
                  : ''}
              </span>
            </div>
            <span className="hidden text-[#D4D4D8] md:order-2 md:block">|</span>
            <div className="order-1 mt-3 flex items-center gap-2 md:order-3 md:mt-0">
              <span className="text-lg font-normal text-[#EB5E25]">
                {order.code}
              </span>
              <div
                className="h-5 w-5 cursor-pointer"
                onClick={() => handleCopy(order.code)}
              >
                <Image src={appImages.iconCopy} alt="icon-calendar" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col justify-between gap-4 p-4 md:flex-row">
          <div className="flex h-full min-h-[201px] w-full flex-col justify-between rounded-[12px] border border-[#E5E5E5] p-5 md:w-[50%]">
            <h3 className="text-lg font-bold text-[#0A0A0A]">
              Thông tin khách hàng
            </h3>
            <CustomerInfoItem
              icon={appImages.userCart}
              text={order.shipping.fullName}
            />
            <CustomerInfoItem
              icon={appImages.phoneCart}
              text={order.shipping.phone}
            />
            <CustomerInfoItem
              icon={appImages.mapCart}
              text={order.shipping.address}
            />
          </div>
          <div className="flex h-full w-full flex-col gap-3 rounded-[12px] border border-[#E5E5E5] p-5 md:min-h-[201px] md:w-[50%]">
            <h3 className="text-lg font-bold text-[#0A0A0A]">Thanh toán</h3>
            <div className="flex items-center gap-3">
              <div className="relative h-6 w-6">
                <Image
                  src={getPaymentIcon(
                    order.payment.paymentMethod.toLowerCase()
                  )}
                  alt="icon-payment"
                  fill
                  className="object-contain"
                />
              </div>
              <p className="text-base font-normal text-[#0A0A0A]">
                {order.payment.paymentMethod} - Chuyển khoản ngân hàng
              </p>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col justify-between gap-4 p-4 md:flex-row">
          <div className="flex h-full min-h-[201px] w-full flex-col gap-3 justify-between rounded-[12px] border border-[#E5E5E5] p-5">
            <h3 className="text-lg font-bold text-[#0A0A0A]">Lịch đặt hàng</h3>
            <div className="flex flex-col gap-2 text-base text-[#0A0A0A]">
              <p>
                <span className="text-[#737373]">Tần suất:</span> Mỗi 1 ngày
              </p>
              <p>
                <span className="text-[#737373]">Ngày đặt:</span> 1,2,3
              </p>
              <p>
                <span className="text-[#737373]">Thời gian:</span> 10:00, 14:00
              </p>
              <p>
                <span className="text-[#737373]">Múi giờ:</span> GMT+7
              </p>
              <div className="flex items-center gap-2 rounded-[8px] border border-[#FFEDD5] bg-[#FFF8F5] p-3">
                <Info className="mt-0.5 shrink-0 text-[#EB5E25]" size={16} />
                <p className="text-sm font-medium leading-relaxed text-[#404040]">
                  {getFormattedPreview({
                    interval: 1,
                    frequency: 'Month',
                    theseDays: ['Monday', 'Tuesday', 'Wednesday'],
                    theseHours: 10,
                    theseMinutes: 30,
                  })}
                </p>  
              </div>
            </div>
          </div>
        </div>

        <div className="w-full p-4 pt-0">
          <div className="flex w-full flex-col rounded-[12px] border border-[#E5E5E5]">
            <div className="flex flex-col gap-3 border-b border-[#E5E5E5] px-5 py-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#0A0A0A]">
                  Lịch sử đơn phát sinh
                </h3>
                <p className="mt-1 text-sm text-[#737373]">
                  Danh sách các đơn hàng được tạo từ đơn hàng định kỳ này
                </p>
              </div>
              <span className="inline-flex h-9 items-center rounded-[8px] bg-[#F5F5F5] px-3 text-sm font-medium text-[#404040]">
                {generatedOrders.length} đơn
              </span>
            </div>

            <div className="flex flex-col p-4">
              {generatedOrders.map((generatedOrder, index) => {
                const statusUI =
                  ORDER_STATUS_UI[mapOrderStatus(generatedOrder.status)]

                return (
                  <div
                    key={generatedOrder.id}
                    className={`rounded-[10px] border border-[#E5E5E5] bg-white p-4 ${
                      index > 0 ? 'mt-3' : ''
                    }`}
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              className="text-left text-base font-bold text-[#EB5E25]"
                              onClick={() =>
                                router.push(
                                  `/account?tab=orders&orderCode=${generatedOrder.code}`
                                )
                              }
                            >
                              #{generatedOrder.code}
                            </button>
                            <span
                              className={`flex h-[24px] items-center justify-center rounded-[8px] border px-2 ${statusUI.border} ${statusUI.bg}`}
                            >
                              <span
                                className={`text-xs font-semibold ${statusUI.color}`}
                              >
                                {statusUI.label}
                              </span>
                            </span>
                          </div>
                          <p className="mt-2 text-sm text-[#737373]">
                            Đơn hàng con được tạo tự động từ lịch giao định kỳ
                          </p>
                        </div>

                        <button
                          type="button"
                          className="inline-flex items-center gap-1 self-start text-sm font-medium text-[#EB5E25]"
                          onClick={() =>
                            router.push(
                              `/account?tab=orders&orderCode=${generatedOrder.code}`
                            )
                          }
                        >
                          Xem chi tiết
                          <ChevronRight size={16} />
                        </button>
                      </div>

                      <div className="grid gap-3 md:grid-cols-3">
                        <div className="rounded-[8px] bg-[#FAFAFA] px-3 py-3">
                          <p className="text-xs font-medium uppercase tracking-wide text-[#737373]">
                            Ngày tạo
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#0A0A0A]">
                            {formatDate(generatedOrder.createdTime)}
                          </p>
                        </div>

                        <div className="rounded-[8px] bg-[#FAFAFA] px-3 py-3">
                          <p className="text-xs font-medium uppercase tracking-wide text-[#737373]">
                            Giao dự kiến
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#0A0A0A]">
                            {generatedOrder.expectedDeliveredTime
                              ? formatDate(generatedOrder.expectedDeliveredTime)
                              : '--'}
                          </p>
                        </div>

                        <div className="rounded-[8px] bg-[#FAFAFA] px-3 py-3">
                          <p className="text-xs font-medium uppercase tracking-wide text-[#737373]">
                            Thành tiền
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#EB5E25]">
                            {formatPrice(generatedOrder.total)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="w-full p-4">
          <div className="flex w-full flex-col rounded-[8px] border border-[#E5E5E5]">
            <ProductOrder items={order.items} />
            <div className="mt-1 flex w-full flex-col gap-3 border-t border-[#D4D4D8] p-4">
              <h3 className="text-lg font-bold text-[#0A0A0A]">
                Chi tiết thanh toán
              </h3>
              <div className="my-2 flex w-full flex-col gap-4">
                <div className="flex w-full justify-between">
                  <p className="text-lg font-normal text-[#0A0A0A]">
                    Tổng tiền hàng
                  </p>
                  <span className="text-lg font-normal text-[#0A0A0A]">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                {order.voucher !== null && (
                  <div className="flex w-full justify-between">
                    <p className="text-lg font-normal text-[#0A0A0A]">
                      Voucher giảm giá
                    </p>
                    <span className="text-lg font-normal text-[#028037]">
                      -{formatPrice(voucherDiscount)}
                    </span>
                  </div>
                )}
                <div className="flex w-full justify-between">
                  <p className="text-lg font-normal text-[#0A0A0A]">
                    Phí vận chuyển
                  </p>
                  <span className="text-lg font-normal text-[#0A0A0A]">
                    {formatPrice(shippingFee)}
                  </span>
                </div>
              </div>
              <div className="flex h-[48px] w-full items-end justify-between">
                <p className="text-2xl font-normal text-[#0A0A0A]">Tổng tiền</p>
                <span className="text-2xl font-bold text-[#EB5E25]">
                  {formatPrice(finalTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default RecurringOrderDetail
