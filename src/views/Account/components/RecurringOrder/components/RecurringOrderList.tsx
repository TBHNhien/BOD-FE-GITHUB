'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages, TAB_CONFIG_RECURRING } from '@/constants/appInfo'

import { showCustomToast } from '@/components/toast/CustomToast'

import { RecurringOrder } from '../type'
import { RecurringOrderItem } from './RecurringOrderItem'
import RecurringOrderListTab, { TabKey } from './RecurringOrderListTab'
import { RecurringOrderEnumStatus } from '@/constants/order'

const mockData: RecurringOrder[] = [
  {
    id: 1,
    code: 'RO-123456789',
    status: 'active',
    frequency: 'Giao mỗi tuần',
    nextDelivery: '12/06/2026',
    total: 250000,
    items: [
      {
        productId: 1,
        imageUrl: 'https://mebifarmdcontent.blob.core.windows.net/uploads/images/ec6f26af_combo_3_h_p_10.png?sv=2024-11-04&ss=b&srt=sco&sp=rwlactf&se=2027-03-12T11:05:05Z&st=2026-03-12T02:50:05Z&spr=https&sig=gjB4Avn8y%2FAx0LZQC3nu3oVog9xWB8BVtaPRdqrUZR4%3D',
        name: 'Combo 3 hộp cam 10 trứng',
        price: 50000,
        discount: 0,
        quantity: 5,
      },
      {
        productId: 2,
        imageUrl: 'https://mebifarmdcontent.blob.core.windows.net/uploads/images/ec6f26af_combo_3_h_p_10.png?sv=2024-11-04&ss=b&srt=sco&sp=rwlactf&se=2027-03-12T11:05:05Z&st=2026-03-12T02:50:05Z&spr=https&sig=gjB4Avn8y%2FAx0LZQC3nu3oVog9xWB8BVtaPRdqrUZR4%3D',
        name: 'Combo Pinky',
        price: 30000,
        discount: 5000,
        quantity: 2,
      },
    ],
  },
  {
    id: 2,
    code: 'RO-987654321',
    status: 'paused',
    frequency: 'Giao mỗi tháng',
    nextDelivery: '12/06/2026',
    total: 120000,
    items: [
      {
        productId: 3,
        imageUrl: 'https://mebifarmdcontent.blob.core.windows.net/uploads/images/ec6f26af_combo_3_h_p_10.png?sv=2024-11-04&ss=b&srt=sco&sp=rwlactf&se=2027-03-12T11:05:05Z&st=2026-03-12T02:50:05Z&spr=https&sig=gjB4Avn8y%2FAx0LZQC3nu3oVog9xWB8BVtaPRdqrUZR4%3D',
        name: 'Combo 5 hộp trứng gà ta',
        price: 120000,
        discount: 0,
        quantity: 1,
      },
      {
        productId: 4,
        imageUrl: 'https://mebifarmdcontent.blob.core.windows.net/uploads/images/ec6f26af_combo_3_h_p_10.png?sv=2024-11-04&ss=b&srt=sco&sp=rwlactf&se=2027-03-12T11:05:05Z&st=2026-03-12T02:50:05Z&spr=https&sig=gjB4Avn8y%2FAx0LZQC3nu3oVog9xWB8BVtaPRdqrUZR4%3D',
        name: 'Combo 10 hộp trứng gà ta',
        price: 190000,
        discount: 0,
        quantity: 1,
      },
    ],
  },
]


export const RECURRING_STATUS_UI = {
  [RecurringOrderEnumStatus.ACTIVE]: {
    label: 'Đang hoạt động',
    color: 'text-[#10B981]',
    bg: 'bg-[#D1FAE5]',
    border: 'border-[#10B981]',
    icon: appImages.iconSuccess || '',
  },
  [RecurringOrderEnumStatus.PAUSED]: {
    label: 'Tạm dừng',
    color: 'text-[#F59E0B]',
    bg: 'bg-[#FEF3C7]',
    border: 'border-[#F59E0B]',
    icon: appImages.iconWarning || '',
  },
  [RecurringOrderEnumStatus.CANCELLED]: {
    label: 'Đã hủy',
    color: 'text-[#EF4444]',
    bg: 'bg-[#FEE2E2]',
    border: 'border-[#EF4444]',
    icon: appImages.cancelOrder || '',
  },  
}

const RecurringOrderList = () => {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabKey>('all')
  const searchParam = useSearchParams()
  const [, setPagination] = useState({
    page: 1,
    size: 5,
  })
  const [counts] = useState<Record<TabKey, number>>({
    all: 10,
    active: 10,
    paused: 10,
    cancelled: 10,
  })

  const handleCopy = async (orderCode: string) => {
    try {
      await navigator.clipboard.writeText(orderCode)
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

  const handleTabChange = (tab: TabKey) => {
    const params = new URLSearchParams(searchParam.toString())
    params.set('tab', 'recurring-order')
    params.set('recurringOrderTab', tab)

    setActiveTab(tab)
    setPagination((prev) => ({
      ...prev,
      page: 1,
    }))
    router.push(`/account?${params.toString()}`)
  }

  return (
    <div className="flex w-full flex-col gap-3 px-4 pb-4">
      <div className="mb-4">
        <RecurringOrderListTab
          activeTab={activeTab}
          onChange={handleTabChange}
          counts={counts}
        />
      </div>
      {mockData.map((order) => (
        <RecurringOrderItem
          key={order.id}
          order={order}
          handleCopy={handleCopy}
        />
      ))}
    </div>
  )
}

export default RecurringOrderList
