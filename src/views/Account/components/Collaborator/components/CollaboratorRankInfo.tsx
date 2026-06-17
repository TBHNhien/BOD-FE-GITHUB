import React from 'react'
import { getMonthRangeString } from '../helper'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

interface CollaboratorRankInfoProps {
  data?: any
}

const CollaboratorRankInfo = ({ data }: CollaboratorRankInfoProps) => {
  // const currentRankName = data?.currentRankName || data?.rank?.currentRank?.name || 'Cộng tác viên'
  // const currentCommission = data?.currentCommission || (data?.commissionRate ? `${data.commissionRate}%` : '5%')
  // const monthlyOutput = data?.monthlyOutput ?? 185
  // const targetOutput = data?.targetOutput ?? 300
  // const nextRankName = data?.nextRankName || data?.rank?.nextRank?.name || 'Đại lý cấp 1'
  // const monthRange = data?.monthRange || getMonthRangeString()
  const currentRankName = 'Cộng tác viên'
  const currentCommission = '0%'
  const monthlyOutput = data?.monthlyOutput ?? 0
  const targetOutput = data?.targetOutput ?? 0
  const nextRankName = 'Đại lý cấp 1'
  const monthRange = data?.monthRange || getMonthRangeString()

  const needed = Math.max(0, targetOutput - monthlyOutput)
  const percentage = Math.min(100, Math.round((monthlyOutput / targetOutput) * 100)) || 0

  return (
    <div className="bg-white rounded-lg shadow-md w-full mt-4">
      <h3 className="text-base font-bold text-[#0A0A0A] p-4 pb-0">Thông tin cấp bậc</h3>
      <div className="border-b border-[#E5E5E5] mt-4" />
      
      <div className="flex flex-col gap-4 p-4">
        <div className="bg-[#FFF8F5] rounded-lg p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3 md:flex-1">
            <div className="w-[52px] h-[52px] rounded-lg bg-[#FFEDD5] flex items-center justify-center shrink-0">
              <Image src={appImages.starRanking} alt="Star Ranking" className="w-8 h-8 object-cover" />
            </div>
            
            <div className="hidden md:flex flex-col gap-2">
              <span className="text-sm text-[#737373] leading-5">Cấp bậc hiện tại</span>
              <span className="text-[#EB5E25] font-bold text-xl leading-7">{currentRankName}</span>
            </div>
          </div>
          

          <div className="grid grid-cols-2 gap-4 w-full md:hidden">
            <div className="flex flex-col gap-2">
              <span className="text-sm text-[#737373] leading-5">Cấp bậc hiện tại</span>
              <span className="text-[#EB5E25] font-bold md:text-xl md:leading-7 text-base leading-6">{currentRankName}</span>
            </div>
            <div className="flex flex-col gap-2 items-center text-right">
              <span className="text-sm text-[#737373] leading-5">Hoa hồng hiện tại</span>
              <span className="text-[#EB5E25] font-bold md:text-xl md:leading-7 text-base leading-6">{currentCommission}</span>
            </div>
          </div>

          <div className="hidden md:flex flex-col items-end gap-2">
            <span className="text-sm text-[#737373] leading-5">Hoa hồng hiện tại</span>
            <span className="text-[#EB5E25] font-bold text-base leading-6">{currentCommission}</span>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm font-semibold text-[#0A0A0A]">
            Sản lượng tháng <span className="text-xs font-normal text-[#737373]">({monthRange})</span>
          </span>
          <span className="text-sm font-bold text-[#0A0A0A]">{monthlyOutput} trứng</span>
        </div>

        <div className="flex justify-between items-start">
          <div className="flex flex-col">
            <span className="text-xs leading-4">Điều kiện lên hạng tiếp theo</span>
            <span className="text-xs leading-4">{nextRankName}</span>
          </div>
          
          <div className="flex flex-col items-start">
            <span className="text-xs">
              Cần thêm <span className="text-[#EB5E25] font-bold leading-4">{needed}</span> trứng
            </span>
            <span className="text-xs leading-4">Để đạt {targetOutput} trứng</span>
          </div>
        </div>

        <div className='flex flex-col gap-2'>
          <div className="flex items-center gap-4">
            <div className="flex-1 h-2 bg-[#F4F4F5] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#EB5E25] rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <span className="text-xs leading-4 shrink-0">{percentage}%</span>
          </div>
          
          <div className="text-center text-xs leading-4">
            {monthlyOutput}/{targetOutput} trứng
          </div>
        </div>
      </div>
    </div>
  )
}

export default CollaboratorRankInfo
