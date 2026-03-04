'use client';

import { appImages } from "@/constants/appInfo";
import { useIsMobile } from "@/hook/useIsMobile";
import Image from "next/image";
import Link from "next/link";
import { Bell, ShoppingCart } from "lucide-react";
import { useState } from "react";
import RegisterModal from "../auth/registerModal";
import { ConfirmDialog } from "../modal/confirmModal";
import { useRouter } from "next/navigation";

export default function Header() {
  const [openRegisterModal, setOpenRegisterModal] = useState(false)
  const isMobile = useIsMobile()

  {/*để thử modal confirm sign out*/ }
  const [openConfirmSignOutModal, setOpenConfirmSignOutModal] = useState(false)
  const router = useRouter()

  return (
    <header className="w-full border-b border-[#E5E5E5] overflow-x-hidden bg-white">
      {isMobile ? (
        <div className="w-full">
          <div className="w-full px-3 py-2 flex items-center justify-between gap-2 border-b border-[#E5E5E5]">
            <Image
              alt="logo"
              src={appImages.logoMebiFarm}
              width={64}
              height={64}
            />

            <div className="flex items-center gap-2 shrink-0">
              <button className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center">
                <Bell className="w-4 h-4 text-[#EB5E25]" />
              </button>
              <button className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center" onClick={() => setOpenConfirmSignOutModal(true)}>
                <ShoppingCart className="w-4 h-4 text-[#EB5E25]" />
              </button>
              <ConfirmDialog
                title="Đăng xuất tài khoản?"
                content="Bạn có chắc chắn muốn đăng xuất tài khoản này không?"
                open={openConfirmSignOutModal}
                onClose={() => setOpenConfirmSignOutModal(false)}
                onOk={() => {
                  try {
                    router.push('/')
                    console.log('Đăng xuất')
                    setOpenConfirmSignOutModal(false)
                  } catch (error) {
                    console.error(error)
                  }
                }}
                okText="Đồng ý"
                cancelText="Hủy"
                okButtonProps={{
                  variant: 'ghost',
                  className:
                    'h-10 px-4 rounded-lg text-sm font-medium ' +
                    'bg-[#EB5E25] text-white ' +
                    'hover:bg-[#FE7B2A] hover:text-white ' +
                    'focus-visible:ring-2 focus-visible:ring-[#FDDDC9] ' +
                    'focus-visible:ring-offset-2 focus-visible:ring-offset-white',
                }}
                cancelButtonProps={{
                  variant: 'ghost',
                  className:
                    'h-10 px-4 rounded-lg text-sm font-medium ' +
                    'bg-[#F5F5F5] text-[#171717] ' +
                    'hover:bg-[#E5E5E5] hover:text-[#171717] ' +
                    'focus-visible:ring-2 focus-visible:ring-[#FDDDC9] ' +
                    'focus-visible:ring-offset-2 focus-visible:ring-offset-white',
                }}
              />
              <button
                className="h-10 px-3 rounded-[8px] border border-[#EB5E25] bg-[#FFFFFF] text-[#EB5E25] hover:bg-[#FFF8F5] text-sm font-medium whitespace-nowrap"
                onClick={() => setOpenRegisterModal(true)}
              >
                Đăng nhập/Đăng ký
              </button>
            </div>
          </div>

          <div className="w-full px-3 py-2 border-b border-[#E5E5E5]">
            <div className="flex gap-1 px-1 items-center text-sm min-w-0">
              <div className="w-[16px] h-[16px] shrink-0">
                <Image src={appImages.iconMapPin} alt="icon-map-pin" />
              </div>
              <p className="text-[#0A0A0A] font-normal shrink-0">Giao đến:</p>
              <Link href="#" className="text-[#EB5E25] font-medium truncate">
                Thêm địa chỉ
              </Link>
            </div>
          </div>

          <div className="w-full px-3 py-2 border-b border-[#E5E5E5]">
            <div className="w-full h-[40px] rounded-[10px] border border-[#E5E5E5] px-3 flex items-center bg-white">
              <Image
                src={appImages.iconSearch}
                alt="search"
                className="w-4 h-4 opacity-60"
              />
              <input
                type="text"
                placeholder="Nhập sản phẩm bạn muốn tìm..."
                className="flex-1 min-w-0 ml-2 outline-none bg-transparent text-sm placeholder:text-gray-400"
              />
            </div>
          </div>

          <RegisterModal
            open={openRegisterModal}
            onClose={() => setOpenRegisterModal(false)}
          />
        </div>
      ) : (
        <div className="w-full flex flex-col">
          <div className="w-full border-b border-[#E5E5E5]">
            <div className="w-full max-w-[1280px] mx-auto px-3 sm:px-4 lg:px-0 py-2 sm:py-3 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between sm:items-center">
              <div className="w-full min-w-0 flex items-center justify-between gap-2 sm:w-[45%]">
                <Image
                  alt="logo"
                  src={appImages.logoMebiFarm}
                  width={64}
                  height={64}
                />
              </div>

              <div className="w-full sm:w-[55%] h-auto sm:h-[50px] flex gap-2 sm:gap-3 items-center min-w-0">
                <div className="flex-1 min-w-0 h-[40px] rounded-[8px] border border-[#E5E5E5] px-3 flex items-center bg-white">
                  <Image
                    src={appImages.iconSearch}
                    alt="search"
                    className="w-3 h-3 opacity-60"
                  />

                  <input
                    type="text"
                    placeholder="Nhập sản phẩm bạn muốn tìm..."
                    className="flex-1 min-w-0 ml-2 outline-none bg-transparent text-sm placeholder:text-gray-400"
                  />
                </div>

                <button className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center">
                  <Bell className="w-4 h-4 text-[#EB5E25]" />
                </button>
                <button className="w-10 h-10 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] flex items-center justify-center" onClick={() => setOpenConfirmSignOutModal(true)}>
                  <ShoppingCart className="w-4 h-4 text-[#EB5E25]" />
                </button>
                <ConfirmDialog
                  title="Đăng xuất tài khoản?"
                  content="Bạn có chắc chắn muốn đăng xuất tài khoản này không?"
                  open={openConfirmSignOutModal}
                  onClose={() => setOpenConfirmSignOutModal(false)}
                  onOk={() => {
                    try {
                      router.push('/')
                      console.log('Đăng xuất')
                      setOpenConfirmSignOutModal(false)
                    } catch (error) {
                      console.error(error)
                    }
                  }}
                  okText="Đồng ý"
                  cancelText="Hủy"
                  okButtonProps={{
                    variant: 'ghost',
                    className:
                      'h-10 px-4 rounded-lg text-sm font-medium ' +
                      'bg-[#EB5E25] text-white ' +
                      'hover:bg-[#FE7B2A] hover:text-white ' +
                      'focus-visible:ring-2 focus-visible:ring-[#FDDDC9] ' +
                      'focus-visible:ring-offset-2 focus-visible:ring-offset-white',
                  }}
                  cancelButtonProps={{
                    variant: 'ghost',
                    className:
                      'h-10 px-4 rounded-lg text-sm font-medium ' +
                      'bg-[#F5F5F5] text-[#171717] ' +
                      'hover:bg-[#E5E5E5] hover:text-[#171717] ' +
                      'focus-visible:ring-2 focus-visible:ring-[#FDDDC9] ' +
                      'focus-visible:ring-offset-2 focus-visible:ring-offset-white',
                  }}
                />
                <div className="w-50 h-10 rounded-[8px] border-2 border-[#EB5E25] bg-[#FFFFFF] hover:opacity-95">
                  <div className="w-full h-full flex items-center justify-center cursor-pointer">
                    <button
                      className="flex px-4 items-center text-[#EB5E25] text-sm font-medium hover:opacity-95"
                      onClick={() => setOpenRegisterModal(true)}
                    >
                      Đăng nhập/Đăng ký
                    </button>
                  </div>
                </div>

                <RegisterModal
                  open={openRegisterModal}
                  onClose={() => setOpenRegisterModal(false)}
                />
              </div>
            </div>
          </div>

          <div className="w-full max-w-[1280px] mx-auto px-3 sm:px-4 lg:px-0 py-2 sm:py-3">
            <div className="flex gap-1 items-center text-xs sm:text-sm flex-wrap min-w-0">
              <div className="w-[16px] h-[16px] shrink-0">
                <Image
                  src={appImages.iconMapPin}
                  alt="icon-map-pin"
                />
              </div>
              <p className="text-[#0A0A0A] font-normal shrink-0">Giao đến:</p>
              <h4 className="text-[#0A0A0A] font-bold break-words min-w-0">
                Ấp Bắc, Tân bình, phường Tân Bình, Tphcm.
              </h4>
              <Link
                href="#"
                className="text-[#EB5E25] font-medium hover:opacity-95 shrink-0"
              >
                Thay đổi
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
