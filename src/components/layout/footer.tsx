import { appImages } from '@/constants/appInfo'
import { RootState } from '@/redux/store/store'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { useSelector } from 'react-redux'

const Footer = () => {
  const auth = useSelector((state: RootState) => state.auth.user);
  console.log(auth)
  const isCollaborator = useSelector((state: RootState) => state.auth.affiliate.status);
  console.log({isCollaborator})
  return (
    <footer
      className="w-full 2xl:!h-[349.88px] bg-[#EB5E25] text-white"
    >
      <div className="w-full max-w-[1100px] mx-auto px-3 sm:px-0 h-full flex flex-col gap-3 lg:!gap-4 lg:!py-4 py-3 sm:py-3">
        <div className="flex justify-center items-center">
          <Image
            src={appImages.logoFooter}
            alt="logo-footer"
            width={64}
            height={64}
            priority
          />
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:justify-between lg:items-start w-full">
          <div className="w-full lg:max-w-[290px] space-y-1">
            <h4 className="text-white text-base font-bold">CÔNG TY CỔ PHẦN MEBI FARM</h4>
            <p className="font-normal text-sm text-white">Địa chỉ: Thôn Hiệp Hòa, Xã Sơn Mỹ, Tỉnh Lâm Đồng</p>
            <p className="font-normal text-sm text-white">Hotline: <a href="tel:1900588874">1900 588 874</a></p>
            <p className="font-normal text-sm text-white">Email: <a href="mailto:info@mebifarm.vn">info@mebifarm.vn</a></p>
            <p className="font-normal text-sm text-white">
              Website: <a href="https://mebifarm.vn" className="underline">www.mebifarm.vn</a>
            </p>
          </div>

          <div className="w-full lg:max-w-[200px] space-y-1">
            <h4 className="text-white text-base font-bold">CHÍNH SÁCH</h4>
            <p className="font-normal text-sm text-white">Mua hàng & Thanh toán</p>
            <p className="font-normal text-sm text-white">Đổi trả & Hoàn tiền</p>
            <p className="font-normal text-sm text-white">Bảo mật thông tin</p>
            <Link className="text-sm font-normal text-white" href="/privacy">
              Chính sách bảo mật
            </Link>
            <p className="!px-0 !m-0 !py-1">
              <Link
                className="text-sm font-normal text-white"
                href={!auth ? '/affiliate-program' : isCollaborator === 'Pending' ? '/affiliate-program/congratulations' : isCollaborator === 'Inactive' ? '/affiliate' : '/affiliate-program/register'}
              >
                Tiếp thị liên kết
              </Link>
            </p>
          </div>

          <div className="w-full lg:max-w-[200px] space-y-1">
            <h4 className="text-white text-base font-bold">TRUYỀN THÔNG</h4>
            <Link className="text-sm font-normal text-white inline-block" href="/media-news">
              Truyền thông báo chí
            </Link>
            <p className="font-normal text-sm text-white">Nhà phân phối</p>
            <p className="font-normal text-sm text-white">Tuyển dụng</p>
          </div>

          <div className="w-full lg:max-w-[260px] flex flex-col gap-6">
            <div className="flex flex-col">
              <h4 className="font-bold">Hỗ trợ thanh toán</h4>
              <div className="flex gap-2">
                <Image src={appImages.visa} alt="visa" width={45} height={25} />
                <Image src={appImages.masterCard} alt="mastercard" width={45} height={25} />
                <Image src={appImages.cod} alt="COD" width={45} height={25} />
              </div>
            </div>

            <div className="hidden lg:flex flex-col gap-2">
              <h4 className="font-bold">Tải ứng dụng của Mebifarm tại</h4>
              <div className="flex gap-2">
                <Image
                  src={appImages.googlePlay}
                  alt="google-play"
                  width={195.5}
                  height={50.8148}
                  className="w-full max-w-[108px] rounded-[8px]"
                />
                <Image
                  src={appImages.appleStore}
                  alt="app-store"
                  width={195.5}
                  height={50.8148}
                  className="w-full max-w-[108px] rounded-[8px]"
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