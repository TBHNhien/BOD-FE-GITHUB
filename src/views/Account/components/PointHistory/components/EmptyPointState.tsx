import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

export default function EmptyPointState() {
  return (
    <div className="flex w-full min-h-[300px] flex-col items-center justify-center gap-4 p-4">
      <Image
        src={appImages.pointEmpty}
        alt="pointEmpty"
        width={120}
        height={120}
      />

      <div className="flex flex-col items-center justify-center">
        <p className="text-base text-[#0A0A0A]">Chưa có điểm nào được nhận</p>
        <p className="text-sm text-[#737373]">Hiện tại bạn chưa có điểm thưởng nào</p>
      </div>
    </div>
  )
}
