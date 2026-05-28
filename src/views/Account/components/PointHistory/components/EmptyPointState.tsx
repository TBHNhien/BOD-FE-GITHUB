import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

interface EmptyPointStateProps {
  title: string
  description: string
}

export default function EmptyPointState({
  title,
  description,
}: EmptyPointStateProps) {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 p-4">
      <Image
        src={appImages.pointEmpty}
        alt="pointEmpty"
        width={120}
        height={120}
      />

      <div className="flex flex-col items-center justify-center">
        <p className="text-base text-[#0A0A0A]">{title}</p>
        <p className="text-sm text-[#737373]">{description}</p>
      </div>
    </div>
  )
}
