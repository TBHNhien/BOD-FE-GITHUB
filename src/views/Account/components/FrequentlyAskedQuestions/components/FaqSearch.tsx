import React from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import { appImages } from '@/constants/appInfo'

interface FaqSearchProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

const FaqSearch: React.FC<FaqSearchProps> = ({
  value,
  onChange,
  placeholder = "Nhập sản phẩm bạn muốn tìm..."
}) => {
  return (
    <div
      className="relative flex h-[32px] md:h-[40px] w-full items-center rounded-[10px] border border-[#E5E5E5] bg-white px-3 
      transition-all focus-within:border-[#EB5E25] focus-within:ring-[3px] focus-within:ring-[#FDDDC9] md:rounded-[8px]"
    >
      <Image
        src={appImages.iconSearch}
        alt="search"
        className="h-4 w-4 opacity-60 shrink-0"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="ml-2 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400 md:leading-5 
        md:text-[#0A0A0A] md:placeholder:text-[#737373]"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="shrink-0 cursor-pointer ml-2 text-[#737373] hover:text-[#0A0A0A]"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

export default FaqSearch
