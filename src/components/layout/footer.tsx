import { appImages } from '@/constants/appInfo'
import { RootState } from '@/redux/store/store'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { useSelector } from 'react-redux'

const Footer = () => {
  const auth = useSelector((state: RootState) => state.auth.user);
  const isCollaborator = useSelector((state: RootState) => state.auth.affiliate.status);
  return (
    <footer
      className="w-full 2xl:!h-[349.88px] bg-[#EB5E25] text-white"
    >
      <div className="container-page px-3 sm:px-0 h-full flex flex-col gap-3 lg:!gap-4 lg:!py-4 py-3 sm:py-3">
        <div className="flex justify-center items-center">
          <Image
            src={appImages.logoFooter}
            alt="logo-footer"
            width={64}
            height={64}
            priority
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 !gap-6 sm:!gap-8 lg:gap-10 xl1440:gap-20 text-sm w-full">
          <div className="space-y-1 xl1440:!w-[236.8px] xl1440:!h-[140px]">
            <h4 className="text-[#ffffff] text-sm font-bold">Công ty CP Mebi Farm</h4>
            <p className='font-normal text-sm text-white'>Địa chỉ: Thôn Hiệp Hòa, Xã Sơn Mỹ, Tỉnh Lâm Đồng</p>
            <p className='font-normal text-sm text-white'>Hotline: <a href="tel: 1900 588 874">1900 588 874</a></p>
            <p className='font-normal text-sm text-white'>Email: <a href="mailto: info@mebifarm.vn">info@mebifarm.vn</a></p>
            <p className='font-normal text-sm text-white'>Website: <a href='mebifarm.vn' className='underline'>www.mebifarm.vn</a></p>
          </div>

          <div className="space-y-1 xl1440:!w-[236.8px] xl1440:!h-[140px]">
            <h4 className="text-[#ffffff] text-sm font-bold">Thông tin</h4>
            <p className='font-normal text-sm text-white'>Chính sách thanh toán</p>
            <p className='font-normal text-sm text-white'>Chính sách giao hàng & kiểm hàng</p>
            <p className='font-normal text-sm text-white'>Chính sách đổi trả</p>
            <Link
              className="font-nunito text-sm font-normal text-white"
              href="/privacy"
            >
              Chính sách bảo mật
            </Link>
            <p className='!px-0 !m-0 !py-1'>
              <Link
                className=" text-sm font-normal text-white"
                href={!auth ? '/affiliate-program' : isCollaborator === 'Pending' ? '/affiliate-program/congratulations' : '/affiliate-program/register'} 
              >
                Tiếp thị liên kết
              </Link>
            </p>
          </div>

          <div className="space-y-1 xl1440:!w-[236.8px] xl1440:!h-[140px]">
            <h4 className="text-[#ffffff] text-sm font-bold">Câu chuyện về Mebi Farm</h4>
            <Link
              className="font-nunito text-sm font-normal text-white inline-block"
              href="/about"
            >
              Về chúng tôi
            </Link>
            <p className='font-normal text-sm text-white'>Nông trại xanh</p>
            <p className='font-normal text-sm text-white'>Thực phẩm lành</p>
            <p className='font-normal text-sm text-white'>Dinh dưỡng</p>
            <Link
              className="font-nunito text-sm font-normal text-white"
              href="/contact"
            >
              Liên hệ
            </Link>
          </div>

          <div className="space-y-1 xl1440:!w-[236.8px] xl1440:!h-[140px]">
            <h4 className="text-[#ffffff] text-sm font-bold">Truyền thông</h4>
            <Link
              className="font-nunito text-sm font-normal text-white inline-block"
              href="/media-news"
            >
              Truyền thông báo chí
            </Link>
            <p className='font-normal text-sm text-white'>Nhà phân phối</p>
            <p className='font-normal text-sm text-white'>Tuyển dụng</p>
          </div>

          <div className="flex flex-col gap-6 xl1440:!w-[236.8px] xl1440:!h-[140px]">
            <div className='flex flex-col'>
              <h4 className="font-bold">Hỗ trợ thanh toán</h4>
              <div className="flex gap-2">
                <Image src={appImages.visa} alt="visa" width={45} height={25} className="xl1440:!w-[40px] xl1440:!h-[27.1px]" />
                <Image src={appImages.masterCard} alt="mastercard" width={45} height={25} className="xl1440:!w-[40px] xl1440:!h-[27.1px]" />
                <Image src={appImages.cod} alt="COD" width={45} height={25} className="xl1440:!w-[40px] xl1440:!h-[27.1px]" />
              </div>
            </div>

            <div className='hidden lg:flex flex-col gap-2'>
              <h4 className="font-bold">Tải ứng dụng của Mebifarm tại</h4>
              <div className="flex gap-2">
                <Image
                  src={appImages.googlePlay}
                  alt="google-play"
                  width={195.5}
                  height={50.814815521240234}
                  className="w-full max-w-[95px] xl:max-w-[108px] xl1440:!max-w-[114.4px] 2xl:max-w-[127px] rounded-[8px]"
                />
                <Image
                  src={appImages.appleStore}
                  alt="app-store"
                  width={195.5}
                  height={50.814815521240234}
                  className="w-full max-w-[95px] xl:max-w-[108px] xl1440:!max-w-[114.4px] 2xl:max-w-[127px] rounded-[8px]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:hidden flex flex-col gap-2 w-full">
          <h4 className="font-semibold">Tải ứng dụng của Mebifarm tại</h4>
          <div className="flex gap-3">
            <Image
              src={appImages.googlePlay}
              alt="google-play"
              width={195.5}
              height={50.814815521240234}
              className="flex-1 w-0 min-w-0"
            />
            <Image
              src={appImages.appleStore}
              alt="app-store"
              width={195.5}
              height={50.814815521240234}
              className="flex-1 w-0 min-w-0"
            />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center text-sm ">
          <Image
            src={appImages.logoIndustry}
            alt="bo-cong-thuong"
            width={149}
            height={45.88}
            className="!py-2"
          />
          <p className='text-xs'>© 2025 Allrights reserved www.mebifarm.vn</p>
        </div>

      </div>
    </footer>
  )
}

export default Footer