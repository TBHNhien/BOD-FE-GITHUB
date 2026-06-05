'use client'
import React from 'react'
import Image from 'next/image'
import { Search, X } from 'lucide-react'
import { appImages } from '@/constants/appInfo'

interface FaqSearchProps {
  value: string
  placeholder?: string
  onChange: (value: string) => void
  onSearchOnEnter: (value: string) => void
}

const FaqSearch: React.FC<FaqSearchProps> = ({
  value,
  onChange,
  onSearchOnEnter,
  placeholder = "Tìm kiếm câu hỏi..."
}) => {
  return (
    <div
      className="relative flex h-[32px] md:h-[40px] max-w-[537px] w-full items-center rounded-[8px] border border-[#E5E5E5] bg-white px-[2px]"
    >
      <div className='flex items-center pl-2 md:pl-3 w-full'>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onSearchOnEnter(value);
            }
          }}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400 md:leading-5 
          md:text-[#0A0A0A] md:placeholder:text-[#737373]"
        />
      </div>
      <button
        type='button'
        onClick={()=>onSearchOnEnter(value)}
        className='bg-[#EB5E25] aspect-1 shrink-0 w-7 h-7 md:w-9 md:h-9 border border-[#FFFFFF] rounded-[8px] flex items-center justify-center'
      >
        <Search width={16} height={16} color='white'/>
      </button>
      
    </div>
  )
}

export default FaqSearch
