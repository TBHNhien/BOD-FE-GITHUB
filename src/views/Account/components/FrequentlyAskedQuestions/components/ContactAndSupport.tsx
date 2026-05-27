import { Mail, MessagesSquare, Phone } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const ContactAndSupport = () => {
  return (
    <div className='flex flex-col w-full gap-4 md:gap-3'>
      <h3 className='text-base font-bold leading-6 text-[#737373]'>Liên hệ hỗ trợ</h3>
      <div className='flex flex-col md:flex-row gap-4 md:gap-6 justify-center p-0 md:p-4'>
        <Link href={'/lien-he'} className='flex flex-1 md:max-w-[274px] flex-row cursor-pointer rounded-[12px] p-3 items-center gap-2 bg-[linear-gradient(88.1deg,_#EB5E25_0.24%,_#FDB78C_99.76%)]'>
          <div className='p-3 rounded-[8px] bg-[#FFF8F5]'><MessagesSquare className='h-6 w-6 text-[#EB5E25]' /></div>
          <div className='flex flex-col'>
            <p className='text-base font-bold leading-6 text-[#FFF8F5]'>Chat với bộ phận Hỗ trợ</p>
            <p className='text-sm text-[#FFF8F5] leading-5'>CSKH 24/7</p>
          </div>
        </Link>
        <a href='tel:19001234' className='flex flex-1 md:max-w-[274px] flex-row cursor-pointer rounded-[12px] p-3 items-center gap-2 bg-[linear-gradient(88.1deg,_#EB5E25_0.24%,_#FDB78C_99.76%)]'>
          <div className='p-3 rounded-[8px] bg-[#FFF8F5]'><Phone className='h-6 w-6 text-[#EB5E25]' /></div>
          <div className='flex flex-col'>
            <p className='text-base font-bold leading-6 text-[#FFF8F5]'>Liên hệ qua Hotline</p>
            <p className='text-sm text-[#FFF8F5] leading-5'>1900 1234</p>
          </div>
        </a>
        <a href={`mailto:${'cskh@pinky.com'}`} className='flex flex-1 md:max-w-[274px] flex-row cursor-pointer rounded-[12px] p-3 items-center gap-2 bg-[linear-gradient(88.1deg,_#EB5E25_0.24%,_#FDB78C_99.76%)]'>
          <div className='p-3 rounded-[8px] bg-[#FFF8F5]'><Mail className='h-6 w-6 text-[#EB5E25]' /></div>
          <div className='flex flex-col'>
            <p className='text-base font-bold leading-6 text-[#FFF8F5]'>Liên hệ qua Email</p>
            <p className='text-sm text-[#FFF8F5] leading-5'>cskh@pinky.com</p>
          </div>
        </a>
      </div>
    </div>
  )
}

export default ContactAndSupport