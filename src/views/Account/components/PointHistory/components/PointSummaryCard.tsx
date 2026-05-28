import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useIsMobile } from '@/hook/useIsMobile'

import { PointSummary } from '../types'
import { formatPointDate } from '../utils'

interface PointSummaryCardProps {
  data: PointSummary
}

export default function PointSummaryCard({ data }: PointSummaryCardProps) {
  const isMobile = useIsMobile()
  const expiredAtLabel = data.expiredAt ? formatPointDate(data.expiredAt) : '--'

  return (
    <div
      className="w-full rounded-[8px] bg-cover bg-center bg-no-repeat p-4"
      style={{ backgroundImage: "url('/images/content/rank/gold.png')" }}
    >
      <div className="flex flex-col items-start gap-2 rounded-[8px] bg-white p-4">
        <div className="flex items-center gap-2">
          <Image
            src={appImages.lllustrations}
            alt="lllustrations"
            width={isMobile ? 24 : 40}
            height={isMobile ? 24 : 40}
          />

          <span className="text-[14px] text-[#737373] lg:text-[18px]">
            <strong className="text-[16px] text-[#0A0A0A] lg:text-[20px]">
              {data.totalPoint}
            </strong>{' '}
            điểm
          </span>
        </div>

        <p className="text-xs text-[#737373] lg:text-sm">
          {data.expiringPoint} điểm sẽ hết hạn vào ngày {expiredAtLabel}
        </p>
      </div>
    </div>
  )
}
