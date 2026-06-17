'use client'

import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import Link from 'next/link'

const CollaboratorRegisterBanner = () => {
  return (
    <div className="md:gap-[100px] flex flex-col items-center gap-[18px] rounded-[8px] bg-[#FFFFFF] p-4 md:p-[18px] shadow-sm md:flex-row">
      <Image
        src={appImages.collaboratorEmpty}
        alt="Collaborator Empty"
        width={400}
        height={250}
      />
      <div className="flex w-auto flex-col justify-between md:max-w-[305px] gap-8">
        <div className="flex flex-col gap-2">
          <h3 className="text-base font-bold text-[#0A0A0A] md:text-lg md:leading-7">
            Kiếm thêm thu nhập cùng MebiFarm
          </h3>
          <p className="text-[#737373] md:text-sm md:leading-5 text-xs leading-4">
            Giới thiệu sản phẩm MebiFarm đến khách hàng và nhận hoa hồng từ các
            đơn hàng hợp lệ. Đăng ký ngay để bắt đầu hành trình cộng tác cùng
            chúng tôi.
          </p>
        </div>
        <Link
          href="/affiliate-program/register"
          className="btn-hover-glow shadow-xs flex cursor-pointer items-center justify-center 
          rounded-[8px] bg-[#EB5E25] px-4 py-2 text-sm font-medium text-[#FFFFFF] leading-5"
        >
          Đăng ký làm CTV
        </Link>
      </div>
    </div>
  )
}

export default CollaboratorRegisterBanner
