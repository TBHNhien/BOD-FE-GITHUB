import { appImages } from '@/constants/appInfo'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <footer
      className="w-full bg-cover bg-center bg-no-repeat text-white"
      style={{
        backgroundImage: `url(${appImages.bgFooter.src})`
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex flex-col gap-4 py-4 sm:py-6">

        <div className="flex justify-center items-center">
          <Image
            src={appImages.logoFooter}
            alt="logo-footer"
            width={70}
            height={70}
            priority
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 text-sm pt-2">
          <div className="space-y-1">
            <h4 className="text-[#ffffff] text-sm font-bold">Công ty CP Mebi Farm</h4>
            <p className='font-normal text-sm text-white'>Địa chỉ: Thôn Hiệp Hòa, Xã Sơn Mỹ, Tỉnh Lâm Đồng</p>
            <p className='font-normal text-sm text-white'>Hotline: <a href="tel: 1900 588 874">1900 588 874</a></p>
            <p className='font-normal text-sm text-white'>Email: <a href="mailto: info@mebifarm.vn">info@mebifarm.vn</a></p>
            <p className='font-normal text-sm text-white'>Website: <a href='mebifarm.vn'>www.mebifarm.vn</a></p>
          </div>

          <div className="space-y-1">
            <h4 className="text-[#ffffff] text-sm font-bold">Thông tin</h4>
            <p className='font-normal text-sm text-white'>Chính sách thanh toán</p>
            <p className='font-normal text-sm text-white'>Chính sách giao hàng & kiểm hàng</p>
            <p className='font-normal text-sm text-white'>Chính sách đổi trả</p>
            <Link
              className="font-nunito text-sm font-normal text-white"
              href="/chinh-sach-bao-mat"
            > 
              Chính sách bảo mật
            </Link>
          </div>

          <div className="space-y-1">
            <h4 className="text-[#ffffff] text-sm font-bold">Câu chuyện về Mebi Farm</h4>
            <p className='font-normal text-sm text-white'>Nông trại xanh</p>
            <p className='font-normal text-sm text-white'>Thực phẩm lành</p>
            <p className='font-normal text-sm text-white'>Dinh dưỡng</p>
            <Link
              className="font-nunito text-sm font-normal text-white"
              href="/lien-he"
            > 
              Liên hệ
            </Link>
          </div>

          <div className="space-y-1">
            <h4 className="text-[#ffffff] text-sm font-bold">Truyền thông</h4>
            <p className='font-normal text-sm text-white'>Báo chí</p>
            <p className='font-normal text-sm text-white'>Nhà phân phối</p>
            <p className='font-normal text-sm text-white'>Tuyển dụng</p>
          </div>

          <div className="flex flex-col gap-6">
            <div className='flex flex-col'>
              <h4 className="font-semibold">Hỗ trợ thanh toán</h4>
              <div className="flex gap-2">
                <Image src={appImages.visa} alt="visa" width={45} height={25} />
                <Image src={appImages.masterCard} alt="mastercard" width={45} height={25} />
                <Image src={appImages.visa} alt="vnpay" width={45} height={25} />
              </div>
            </div>

            <div className='flex flex-col gap-2'>
              <h4 className="font-semibold">Tải ứng dụng của Mebifarm tại</h4>
              <div className="flex gap-2">
                <Image src={appImages.googlePlay} alt="google-play" width={114} height={33.9} />
                <Image src={appImages.appleStore} alt="app-store" width={114} height={33.9} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center text-sm pt-2">
          <Image
            src={appImages.logoIndustry}
            alt="bo-cong-thuong"
            width={149}
            height={45.88}
          />
          <p>© 2025 Allrights reserved www.mebifarm.vn</p>
        </div>

      </div>
    </footer>
  )
}

export default Footer