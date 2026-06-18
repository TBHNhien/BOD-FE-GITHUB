import { AffiliateInfo } from '@/interface/auth'
import { formatPrice } from '@/lib/helper'
import { BadgeDollarSign, CreditCard, FileBarChart, Percent } from 'lucide-react'

interface CollaboratorStatsProps {
  data?: AffiliateInfo | null
}

const CollaboratorStats = ({ data }: CollaboratorStatsProps) => {

  const accumulatedCommission =  0
  const totalOrders = 0
  const withdrawnCommission =  0
  const commissionRate =  0

  const stats = [
    {
      label: 'Tổng hoa hồng tích lũy',
      value: formatPrice(accumulatedCommission),
      icon: <BadgeDollarSign className="w-6 h-6 text-[#8d7f79]" />,
      bgColor: 'bg-[#FFF4ED]',
    },
    {
      label: 'Tổng đơn hàng',
      value: totalOrders,
      icon: <FileBarChart className="w-6 h-6 text-[#3B82F6]" />,
      bgColor: 'bg-[#EFF6FF]',
    },
    {
      label: 'Tổng hoa hồng đã rút',
      value: formatPrice(withdrawnCommission),
      icon: <Percent className="w-6 h-6 text-[#10B981]" />,
      bgColor: 'bg-[#ECFDF5]',
    },
    {
      label: 'Hoa hồng cấp bậc',
      value: `${commissionRate}%`,
      icon: <CreditCard className="w-6 h-6 text-[#A855F7]" />,
      bgColor: 'bg-[#F3E8FF]',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((item, idx) => (
        <div
          key={idx}
          className="flex items-center gap-3 bg-white rounded-lg p-4 shadow-md"
        >
          <div
            className={`w-11 h-11 rounded-lg flex items-center justify-center ${item.bgColor}`}
          >
            {item.icon}
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-sm text-[#737373] leading-5">
              {item.label}
            </span>
            <span className="text-[#0A0A0A] font-bold text-xl md:text-xl leading-7 ">
              {item.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default CollaboratorStats