import { ExternalLink } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const TermsAndConditions = () => {
  return (
    <div className='flex flex-col w-full gap-4 md:gap-3'>
      <h3 className='text-base font-bold leading-6 text-[#737373]'>Điều khoản & Chính sách</h3>
      <div className='flex flex-col gap-4'>
        {/* <div className='flex items-center gap-3 cursor-pointer justify-between rounded-[8px] p-4 hover:bg-[#FFF8F5]'>
          <p className='text-sm leading-5 text-[##0A0A0A] font-bold'>Điều khoản sử dụng</p>
          <ExternalLink className='w-6 h-6 text-[#0A0A0A] shrink-0'/>
        </div> */}
        <Link href='/privacy' className='flex items-center gap-3 cursor-pointer justify-between rounded-[8px] p-4 hover:bg-[#FFF8F5]'>
          <p className='text-sm leading-5 text-[##0A0A0A] font-bold'>Chính sách bảo mật</p>
          <ExternalLink className='w-6 h-6 text-[#0A0A0A] shrink-0'/>
        </Link>
        {/* <div className='flex items-center gap-3 cursor-pointer justify-between rounded-[8px] p-4 hover:bg-[#FFF8F5]'>
          <p className='text-sm leading-5 text-[##0A0A0A] font-bold'>Chính sách đổi trả</p>
          <ExternalLink className='w-6 h-6 text-[#0A0A0A] shrink-0'/>
        </div>
        <div className='flex items-center gap-3 cursor-pointer justify-between rounded-[8px] p-4 hover:bg-[#FFF8F5]'>
          <p className='text-sm leading-5 text-[##0A0A0A] font-bold'>Chính sách giao hàng</p>
          <ExternalLink className='w-6 h-6 text-[#0A0A0A] shrink-0'/>
        </div> */}
      </div>
    </div>
  )
}

export default TermsAndConditions