import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useIsMobile } from '@/hook/useIsMobile'

import { PointSummary } from '../types'
import { formatDate } from '@/lib/helper'

interface PointSummaryCardProps {
  data: PointSummary
}

export default function PointSummaryCard({ data }: PointSummaryCardProps) {
  const isMobile = useIsMobile()
  const expiredAtLabel = formatDate(data.expiredAt) 

  return (
    <div
      className="flex w-full flex-col gap-2 rounded-[8px] p-4 bg-[linear-gradient(180deg,#FFE5C7_0%,#FFFFFF_100%)]"
    >
      <div 
        className="flex flex-col items-start gap-2 rounded-[8px] bg-cover bg-center bg-no-repeat p-4"
        style={{ backgroundImage: "url('/images/content/rank/gold.png')" }}
      >
        <h2 className='text-sm md:text-base font-bold text-[#FFFFFF]'>Điểm hiện tại</h2>
        <div className="flex items-center gap-2">
          <span className="text-2xl text-[#FFFFFF] lg:text-[30px] font-extrabold">
              {data.totalPoint}
          </span>
          <Image
            src={appImages.lllustrations}
            alt="lllustrations"
            width={isMobile ? 32 : 48}
            height={isMobile ? 32 : 48}
          />
        </div>
      </div>
      <div className='flex justify-between'>
        <p className="text-xs text-[#737373] lg:text-sm">
          Sẽ hết hạn vào ngày {expiredAtLabel}
        </p>
        <div className='flex items-center gap-1'>
          <p className='text-[#0A0A0A] font-bold text-xs'>{data.expiringPoint}</p>
          <Image
            src={appImages.lllustrations}
            alt="lllustrations"
            width={isMobile ? 16 : 20}
            height={isMobile ? 16 : 20}
          />
        </div>
      </div>
    </div>
  )
}
