import Image from 'next/image' // Đảm bảo import Image từ Next.js

interface CustomerInfoItemProps {
  icon: string | any
  text: string | undefined | null
}

const CustomerInfoItem: React.FC<CustomerInfoItemProps> = ({ icon, text }) => {
  if (!text) return null

  return (
    <div className="ml-1 flex items-center gap-3">
      <div className="h-6 w-6 shrink-0">
        <Image
          src={icon}
          alt="info-icon"
          className="h-full w-full object-contain"
          width={24}
          height={24}
        />
      </div>
      <p className="flex-1 break-words text-base font-normal text-[#737373]">
        {text}
      </p>
    </div>
  )
}

export default CustomerInfoItem
